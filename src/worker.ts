// 极薄的 Worker 入口：只做四件事 —— 裸域归一到 www、/en/blog/* 归一到无前缀的
// /blog/*、旧 WordPress 地址归一到首页、把访客国家写进结算页。
//
// 其余请求一律直接交给静态资源，不经过这里处理逻辑，
// 所以静态站的性能和缓存行为保持不变。
//
// Cloudflare 在边缘把访客国家放进 `cf-ipcountry`（等价于 Vercel 的
// `x-vercel-ip-country`）。拿不到、或拿到的是 Cloudflare 的占位值时，
// 保持 data-country 为空 —— 客户端会省略 address，让 Paddle 按 IP 自行判断。

interface Env {
  ASSETS: {
    fetch(input: Request): Promise<Response>;
  };
}

/**
 * 两个主机名都绑在同一个 Worker 上（见 cloudflare.config.ts）。
 * 站点只认 www 这一个主机名：canonical / hreflang / sitemap 全部指向它，
 * 裸域必须 301 过去，否则同一套页面在 Google 眼里是两份，裸域那份会被
 * 判成「备用网页（有适当的规范标记）」，稀释掉本该集中的信号。
 */
const APEX_HOST = "werenota.com";
const CANONICAL_HOST = "www.werenota.com";

/**
 * Cloudflare 用它表示「未知」和「Tor 出口」，都不能当国家码发给 Paddle。
 */
const NON_COUNTRY_VALUES = new Set(["XX", "T1", ""]);

/**
 * 旧 WordPress 站的遗留地址，全部 301 回对应语言的首页。
 *
 * 2025 年 10–11 月这个域名还是 WordPress，之后整站重建成现在的静态站，
 * 旧地址没做跳转。Search Console 的验证清单里，失败的 4 个正是德语和中文的
 * 日期归档（/Jahr、/Monat、/年、/月），待定的 43 个里还有站级 feed（/feed）。
 * 这些地址在新站没有对应页面，也没有需要迁移的内容 —— 让它们停在 404 只会
 * 让 Google 把抓取预算反复花在死链上，301 回首页才能把残留信号并进来。
 *
 * 键是去掉语言前缀、尾斜杠并统一小写之后的路径段。
 */
const LEGACY_PATH_SEGMENTS = new Set(["jahr", "monat", "年", "月", "feed"]);

/**
 * 语言前缀的 URL 形状。和下面的结算页一致，只按形状匹配，不维护语言清单：
 * 旧站可能生成过 /de/Jahr 这样的地址，多一种语言不需要回来改这里。
 */
const LOCALE_PREFIX = /^[A-Za-z]{2,3}(?:-[A-Za-z]{2,4})?$/;

/**
 * 结算页在根路径和每一种语言的 /<locale>/checkout/ 下各有一份
 * （见 build.ts 的功能页生成）。这里只按 URL 形状匹配，不维护语言清单：
 * 多一种语言不需要回来改这个 Worker。
 */
const CHECKOUT_PATH = /^\/(?:[A-Za-z]{2,3}(?:-[A-Za-z]{2,4})?\/)?checkout\/?$/;

function isCheckoutPath(pathname: string): boolean {
  return CHECKOUT_PATH.test(pathname);
}

function isRealCountryOf(value: string | null): value is string {
  if (!value) return false;
  const normalized = value.trim().toUpperCase();
  if (NON_COUNTRY_VALUES.has(normalized)) return false;
  return /^[A-Z]{2}$/.test(normalized);
}

/**
 * 永久跳转。301 本身就是可缓存的；显式给一年，省掉每个访客一次边缘跳转。
 */
function permanentRedirect(location: string): Response {
  return new Response(null, {
    status: 301,
    headers: {
      location,
      "cache-control": "public, max-age=31536000",
    },
  });
}

/** 裸域 → www 的永久重定向；已经在 www 上、或本地/沙箱域名时返回 null。 */
function apexRedirect(url: URL): Response | null {
  if (url.hostname !== APEX_HOST) return null;
  const target = new URL(`${url.pathname}${url.search}`, `https://${CANONICAL_HOST}`);
  return permanentRedirect(target.toString());
}

/**
 * 英文站没有语言前缀（/pricing/、/blog/ 就是英文页），有人在别处看到
 * `/en/blog/` 这种形状的地址时不该吃 404：301 到无前缀的同一页。
 *
 * 只收 /en/blog 这一支，不做通用的 /en/* 剥离 —— 站点从没有过 /en/ 前缀，
 * 别的路径剥掉前缀反而会造出假的规范地址。
 */
function enBlogRedirect(url: URL): Response | null {
  if (!/^\/en\/blog(\/.*)?$/.test(url.pathname)) return null;
  // /en/blog 没有尾斜杠，剥完前缀是 /blog，要补成目录形状的 /blog/。
  const path = url.pathname.slice(3);
  const target = path === "/blog" ? "/blog/" : path;
  return permanentRedirect(new URL(`${target}${url.search}`, url.origin).toString());
}

/**
 * 旧 WordPress 地址 → 首页（带语言前缀的归到该语言首页）。
 *
 * 匹配时容忍三件事，因为它们都是同一批旧地址在真实抓取里的变体：
 * 尾斜杠（/feed 与 /feed/）、大小写（/Jahr 与 /jahr）、percent-encoding
 * （/年 在线上永远是 /%E5%B9%B4，解码后才能和表里的字面量比较）。
 */
function legacyRedirect(url: URL): Response | null {
  const pathname = decodePathname(url.pathname);
  if (pathname === null) return null;

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0 || segments.length > 2) return null;

  const [first, second] = segments;
  const last = second ?? first;
  if (!last || !LEGACY_PATH_SEGMENTS.has(last.toLowerCase())) return null;

  // 只有两段时才可能是「语言前缀 + 归档段」；一段就是顶层旧地址。
  let locale = "";
  if (second !== undefined) {
    if (!first || !LOCALE_PREFIX.test(first)) return null;
    locale = `/${canonicalLocaleSegment(first)}`;
  }

  // 用请求本身的主机名，而不是写死 www：sandbox 部署不能跳到生产站。
  return permanentRedirect(new URL(`${locale}/`, url.origin).toString());
}

/** 解码失败（畸形 percent 序列）时返回 null，交给静态资源层去 400/404。 */
function decodePathname(pathname: string): string | null {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return null;
  }
}

/**
 * 语言段的大小写规范：语种小写、两字母地区大写（zh-CN、zh-TW），其余保持原样。
 * 不能整体 toLowerCase —— /zh-CN/ 会变成 /zh-cn/，而站点目录区分大小写，
 * 那样跳过去是 404。
 */
function canonicalLocaleSegment(segment: string): string {
  const [language = "", ...rest] = segment.split("-");
  if (rest.length === 0) return language.toLowerCase();
  const region = rest.join("-");
  return `${language.toLowerCase()}-${region.length === 2 ? region.toUpperCase() : region}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const redirect = apexRedirect(url) ?? enBlogRedirect(url) ?? legacyRedirect(url);
    if (redirect) return redirect;

    const isCheckoutPage = isCheckoutPath(url.pathname);

    const response = await env.ASSETS.fetch(request);

    if (!isCheckoutPage) return response;

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html")) return response;

    const countryHeader = request.headers.get("cf-ipcountry");
    const country = isRealCountryOf(countryHeader) ? countryHeader.toUpperCase() : "";

    // 没有可信国家时原样返回，省掉一次字符串复制。
    if (!country) return response;

    const html = await response.text();
    const injected = html.replace('data-country=""', `data-country="${country}"`);

    const headers = new Headers(response.headers);
    // 长度变了，交给运行时重算，否则会被截断。
    headers.delete("content-length");

    return new Response(injected, { status: response.status, headers });
  },
};
