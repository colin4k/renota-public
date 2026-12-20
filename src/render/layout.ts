// HTML 骨架：所有 SEO 相关标签集中在这里，页面内容只负责正文。

import { site } from "../site.js";
import { blogText } from "../blog/i18n.js";
import { blogListPath, isBlogLocale } from "../blog/paths.js";
import { content, htmlLang, ogLocale, type Content } from "../i18n/index.js";
import {
  defaultLocale,
  localeLabels,
  locales,
  pages,
  pagePath,
  pageUrl,
  type Locale,
  type PageKey,
} from "../i18n/locales.js";

/**
 * 功能页：没有导航项、不进 sitemap、不参与 hreflang。
 * checkout 和 welcome 属于这类 —— 它们由 Paddle 结算流程驱动，
 * 不是站点内容，搜索引擎也没有索引它们的理由。
 */
export type UtilityPageKey = "checkout" | "welcome";
export type AnyPageKey = PageKey | UtilityPageKey;

function isSitePage(page: AnyPageKey | null): page is PageKey {
  return page !== null && (pages as readonly string[]).includes(page);
}

/**
 * 样式表路径。构建时会改写为带内容哈希的文件名（styles.<hash>.css），
 * 这样 /assets/* 的 immutable 长缓存才名副其实 —— 改了样式文件名就变，
 * 浏览器必然重新下载，不会出现「HTML 更新了但 CSS 还是旧的」。
 */
export const DEFAULT_CSS_HREF = "/assets/styles.css";

/** 一个语言版本的链接；path 形如 "/blog/x/"，不含域名。 */
export interface AltLink {
  locale: Locale;
  path: string;
}

export interface PageMeta {
  locale: Locale;
  /** null = 不挂在站点页面枚举上的页面（博客）。 */
  page: AnyPageKey | null;
  /** 功能页的 canonical 路径（站点页面由 page + locale 推导，不用填） */
  canonicalPath?: string;
  /** <title>，不含站点名后缀（由这里统一拼） */
  title: string;
  description: string;
  /** <main> 内的 HTML */
  body: string;
  /** 结构化数据，会序列化进 <script type="application/ld+json"> */
  jsonLd?: unknown[];
  /** 是否让搜索引擎索引（隐私页之外的页面都为 true） */
  indexable?: boolean;
  /** 带内容哈希的样式表路径，由构建流程注入 */
  cssHref?: string;
  /** 该页真实存在的语言版本（含自身）；缺省 = 全部 locales（旧行为） */
  alternates?: AltLink[];
  /** 缺省 "website"（旧行为），文章的详情页传 "article" */
  ogType?: "website" | "article";
  /** 形如 "/og/blog-x-zh-CN.png"；缺省按页面枚举推导（旧行为） */
  ogImagePath?: string;
  /** 仅 article：og:article:published_time */
  publishedAt?: string;
  /** 仅 article：og:article:modified_time */
  updatedAt?: string;
  /** 仅 article：og:article:section */
  section?: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


function abs(path: string): string {
  return `${site.url}${path}`;
}

/**
 * 允许出现第三方统计脚本的页面。
 *
 * AGENTS.md 的硬性约束是「内容页不加客户端 JS」，所以这里刻意只列账号页与结账页 ——
 * 这两页本来就为 Paddle / 登录流程带了内联脚本，再挂一个 defer 的 tracker
 * 既不改变首屏渲染路径，也不破坏「内容页零 JS」的承诺。
 *
 * 后果是「首页 → 定价页」的曝光拿不到数，只能看到「进入账号页 → 进入结账页 → 付款」
 * 这一段。要补前面那段，得先改 AGENTS.md 那条约束。
 */
/**
 * 有独立漏斗意义的页面额外发一个页面级事件。
 * 用事件而不是 URL 路径，是因为路径带十种语言前缀（/zh-CN/account/ 等），
 * 而 Umami 的漏斗 path 步骤是精确匹配 —— 按路径建漏斗等于每种语言各建一条。
 */
const PAGE_EVENTS: Partial<Record<AnyPageKey, string>> = {
  account: "account_page",
  checkout: "checkout_page",
  welcome: "welcome_page",
};

/**
 * Umami tracker，全站页面都挂。两项配置缺一就不输出 ——
 * 本地构建产物里不会出现任何外部请求。
 * 脚本是 defer 的，不进首屏关键路径，也不阻塞渲染。
 */
function analyticsTag(page: AnyPageKey | null): string {
  if (!page) return "";
  const { src, websiteId } = site.umami;
  if (!src || !websiteId) return "";

  const parts = [
    `  <script defer src="${escapeHtml(src)}/script.js" data-website-id="${escapeHtml(websiteId)}"></script>`,
  ];

  const event = PAGE_EVENTS[page];
  if (event) {
    // 等 load 再发，确保 defer 的 tracker 已执行、window.umami 已就绪。
    parts.push(
      `  <script>window.addEventListener("load",function(){var u=window.umami;if(u)u.track("${event}")});</script>`,
    );
  }

  return parts.join("\n");
}


/**
 * 六个页面链接。渲染两次：一次给桌面导航，一次给移动端折叠菜单。
 * 两份是同一组 href，SSR 静态站里没有副作用，换来的是纯 CSS 的两态切换
 * （内容页不允许加客户端 JS）。
 */
interface NavItem {
  href: string;
  label: string;
  /**
   * 允许「详见某栏目下的页面」也点亮该入口（博客详情页 → /blog/）。
   * 只给博客开：首页的 /zh-CN/ 是其余所有 /zh-CN/* 的前缀，
   * 无条件前缀匹配会让中文首页的六个入口同时点亮。
   */
  prefix?: boolean;
}

function navLinks(locale: Locale, currentPath: string, c: Content): string {
  const items: NavItem[] = [
    { href: pagePath(locale, "chrome"), label: c.nav.chrome },
    { href: pagePath(locale, "zotero"), label: c.nav.zotero },
    { href: pagePath(locale, "android"), label: c.nav.android },
    { href: pagePath(locale, "pricing"), label: c.nav.pricing },
    { href: pagePath(locale, "privacy"), label: c.nav.privacy },
    // 博客只在中英出现：其余 8 语的 /ja/blog/ 等路由不存在，加进去就是死链。
    ...(isBlogLocale(locale)
      ? [{ href: blogListPath(locale), label: blogText(locale).navLabel, prefix: true }]
      : []),
    { href: pagePath(locale, "account"), label: c.nav.account },
  ];
  const links = items
    .map(({ href, label, prefix }) => {
      const active = currentPath === href || (prefix === true && currentPath.startsWith(href));
      return `<a href="${escapeHtml(href)}"${active ? ' aria-current="page"' : ""}>${escapeHtml(label)}</a>`;
    })
    .join("");
  return links;
}

function languageSwitcher(locale: Locale, links: AltLink[], c: Content): string {
  // 功能页不参与语言互跳：结算页的文案由 Paddle 自己的本地化负责（links 为空）。
  // 只列真实存在的版本：博客只有中英，列上 ja/de 就是 8 个 404。
  const others = links.filter((link) => link.locale !== locale);
  if (others.length === 0) return "";
  if (locales.length < 2) return "";
  // 语言名一律用它自己的写法（日本語、Français），不随界面语言变化 ——
  // 一个看不懂当前界面语言的用户，也能在这些原生名里找到自己那一行。
  const linksMarkup = others
    .map((link) => {
      const label = localeLabels[link.locale];
      return `<a href="${link.path}" hreflang="${link.locale}" lang="${link.locale}">${escapeHtml(label)}</a>`;
    })
    .join("");
  const currentLabel = localeLabels[locale];
  return `<details class="lang">
    <summary aria-label="${escapeHtml(c.nav.language)}">${escapeHtml(currentLabel)}</summary>
    <div class="lang-menu">${linksMarkup}</div>
  </details>`;
}

/** 站点页面的默认语言版本：全部 locales（旧行为，博客不适用）。 */
function defaultAlternates(page: PageKey): AltLink[] {
  return locales.map((locale) => ({ locale, path: pagePath(locale, page) }));
}

/**
 * hreflang 片段。入参是「含自身的全量版本」而不是「其他语言」——
 * 自指那一条必须留着，否则 Google 会忽略整组 hreflang。
 */
function alternates(links: AltLink[]): string {
  const tags = links.map(
    (link) => `  <link rel="alternate" hreflang="${link.locale}" href="${abs(link.path)}">`,
  );
  const xDefault = links.find((link) => link.locale === defaultLocale) ?? links[0];
  if (xDefault) {
    tags.push(`  <link rel="alternate" hreflang="x-default" href="${abs(xDefault.path)}">`);
  }
  return tags.join("\n");
}

/**
 * 拼接页面标题：产品页自带品牌名（「Renota for Zotero — …」），不再追加后缀，
 * 否则同一页标题里品牌出现两次，白占一段会被 Google 截断的长度。
 */
function fullTitle(meta: PageMeta): string {
  if (meta.page === "home") return meta.title;
  // 标题已经带了品牌（英文名或中文名）就不再追加后缀，
  // 否则「睿记 Zotero 插件 — … · Renota」白占一段会被截断的长度。
  const brands = [site.name, site.nameZh, site.nameZhHant];
  if (brands.some((brand) => meta.title.includes(brand))) return meta.title;
  return `${meta.title} · ${site.name}`;
}

/**
 * 首页页脚的第三方收录徽章（原样嵌入，深浅各按其给定）。
 *
 * 五家都是「服务商给一段固定 HTML / 一个图片地址，贴上去换收录 / 曝光」：
 *
 * - ShapelessAI 会校验：服务端 HTML 里能搜到真实文本 "Featured on ShapelessAI"、
 *   一条指向 shapelessai.com/ai-tools/renota 的普通外链、且没有 rel="nofollow"。
 *   所以 href、文案、内联样式都不要改写 —— 想换外观只能整体换成对方给的另一个版本
 *   （浅色卡 / 图片条 / 纯文字链，见 https://shapelessai.com/ai-tools/badge）。
 * - Zivvi 给的是实时 SVG（`/badge/renota?theme=dark`），图片里带当前 upvote 数，
 *   会随投票自己变，所以不要把它下载到本地自托管 —— 那样数字就冻住了。
 * - LaunchNest 校验：页面里能找到徽章图、图外面套着指向 `/p/renota` 的回链、回链上
 *   没有 `nofollow` / `sponsored` / `ugc`。免费档用 `variant=listed`（「Listed on」），
 *   付费 Featured 才用 `variant=featured`。
 * - KittyLaunch 给的是实时 SVG（`/api/public/badges/launch_badge.svg?style=pill&theme=light`），
 *   外链带 `data-kittylaunch-badge="1"` 供对方识别 —— 图片地址与这个属性都不要改写。
 * - PostYourStartup 同样是实时图（`/api/badge/renota?theme=light`），回链上的 `?ref=badge`
 *   是对方的来源标记 —— 与 Zivvi 一样不能下载自托管。
 *
 * 六者都只在首页输出：多放一页就多一次到第三方的请求，而六家看的都是首页。
 */
const SHAPELESS_BADGE = `<a class="footer-badge" href="https://shapelessai.com/ai-tools/renota?utm_source=werenota.com" target="_blank" rel="noopener noreferrer" title="Renota - Featured on ShapelessAI" style="display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 20px 0 14px;border-radius:14px;background:#14181e;border:1.5px solid rgba(100,160,248,.38);box-sizing:border-box;text-decoration:none;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif;line-height:1"><img src="https://shapelessai.com/brand/logo-mark.png" alt="" width="54" height="30" style="display:block;height:30px;width:auto;filter:brightness(2.1) saturate(.8)"><span style="display:flex;flex-direction:column;gap:4px"><span style="font-size:10px;font-weight:700;letter-spacing:.16em;color:#9aa0a8">FEATURED ON</span><span style="font-size:20px;font-weight:700;letter-spacing:-.02em;color:#f8f8f4">Shapeless<span style="color:#64a0f8">AI</span></span></span></a>`;

const ZIVVI_BADGE = `<a class="footer-badge" href="https://zivvi.app/apps/renota" target="_blank" rel="noopener"><img src="https://zivvi.app/badge/renota?theme=dark" alt="Renota on Zivvi" width="220" height="54" /></a>`;

const LAUNCHNEST_BADGE = `<a class="footer-badge" href="https://launchnest.io/p/renota" target="_blank" rel="noopener"><img src="https://launchnest.io/badge/renota.svg?variant=listed" alt="Renota on LaunchNest" width="220" height="56" /></a>`;

const KITTYLAUNCH_BADGE = `<a class="footer-badge" href="https://kittylaunch.com/p/renota?utm_source=badge" target="_blank" rel="noopener"><img src="https://kittylaunch.com/api/public/badges/launch_badge.svg?style=pill&theme=light" width="296" height="76" alt="Renota, Verified by KittyLaunch" data-kittylaunch-badge="1" /></a>`;

const POSTYOURSTARTUP_BADGE = `<a class="footer-badge" href="https://postyourstartup.com/startup/renota?ref=badge" target="_blank" rel="noopener"><img src="https://postyourstartup.com/api/badge/renota?theme=light" alt="Featured on PostYourStartup" width="212" height="55" /></a>`;

const SAASCITY_BADGE = `<a class="footer-badge" href="https://saascity.io" target="_blank" rel="noopener"><img src="https://saascity.io/badges/featured-dark.svg" alt="Featured on SaaSCity" width="150" height="54" /></a>`;


export function renderPage(meta: PageMeta): string {
  const c = content(meta.locale);
  const title = fullTitle(meta);
  const sitePage = isSitePage(meta.page) ? meta.page : null;
  // 导航高亮按 URL 判定：站点页面走 pagePath，其余（博客）走自己的 canonical 路径。
  const navCurrent = sitePage ? pagePath(meta.locale, sitePage) : (meta.canonicalPath ?? "");
  const canonical = sitePage
    ? pageUrl(meta.locale, sitePage)
    : `${site.url}${meta.canonicalPath ?? "/"}`;
  const alts = meta.alternates ?? (sitePage ? defaultAlternates(sitePage) : []);
  // 功能页没有预渲染的社媒预览图，也不该出现在分享卡片里。
  const ogImage = meta.ogImagePath
    ? `${site.url}${meta.ogImagePath}`
    : sitePage
      ? `${site.url}/og/${sitePage}-${meta.locale}.png`
      : null;
  const indexable = meta.indexable !== false;
  // 收录徽章只挂首页页脚：两边看的都是首页，别让每页都向第三方要一次图。
  const featuredBadges =
    meta.page === "home"
      ? `
      <div class="footer-badges">
        ${SHAPELESS_BADGE}
        ${LAUNCHNEST_BADGE}
        ${POSTYOURSTARTUP_BADGE}
        ${ZIVVI_BADGE}
        ${KITTYLAUNCH_BADGE}
        ${SAASCITY_BADGE}
      </div>`
      : "";

  const hreflangTags = alts.length > 0 ? alternates(alts) : "";
  // 文章专属的三条 og:article:*，只有显式声明 ogType:"article" 时才输出。
  const articleTags =
    meta.ogType === "article" && meta.publishedAt
      ? `
  <meta property="article:published_time" content="${meta.publishedAt}T00:00:00+08:00">
  <meta property="article:modified_time" content="${meta.updatedAt ?? meta.publishedAt}T00:00:00+08:00">
  <meta property="article:section" content="${escapeHtml(meta.section ?? "")}">`
      : "";
  const ogImageTags = ogImage
    ? `  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(title)}">
  <meta name="twitter:card" content="summary_large_image">`
    : `  <meta name="twitter:card" content="summary">`;
  const twitterImageTag = ogImage ? `  <meta name="twitter:image" content="${ogImage}">` : "";

  const jsonLd = (meta.jsonLd ?? [])
    .map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`)
    .join("\n  ");

  // 收了 hreflang 就收 og:locale:alternate；没给 alternates 的旧页面仍列全部语言（逐字节不变）。
  const alternateLocaleCodes = meta.alternates
    ? meta.alternates.map((link) => link.locale)
    : locales;
  const alternateLocales = alternateLocaleCodes
    .filter((l) => l !== meta.locale)
    .map((l) => `<meta property="og:locale:alternate" content="${ogLocale(l)}">`)
    .join("\n  ");

  return `<!doctype html>
<html lang="${htmlLang(meta.locale)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${meta.page === "home" && meta.locale === "en" ? `  <meta name="bizalt-site-verification" content="2e76bd7c2dae7b09941259e7fca3900d">\n` : ""}  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  <link rel="canonical" href="${canonical}">
${hreflangTags}
  <meta name="robots" content="${indexable ? "index, follow" : "noindex, follow"}">
  <meta name="theme-color" content="#0b0c0f">
  <meta property="og:type" content="${meta.ogType ?? "website"}">${articleTags}
  <meta property="og:site_name" content="${escapeHtml(c.siteName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${ogLocale(meta.locale)}">
  ${alternateLocales}
${ogImageTags}
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(meta.description)}">
${twitterImageTag}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${escapeHtml(meta.cssHref ?? DEFAULT_CSS_HREF)}" as="style">
  <link rel="stylesheet" href="${escapeHtml(meta.cssHref ?? DEFAULT_CSS_HREF)}">
  ${jsonLd}
${analyticsTag(meta.page)}
</head>
<body>
  <a class="skip" href="#main">${escapeHtml(c.common.skipToContent)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${pagePath(meta.locale, "home")}">
        <span class="brand-mark" aria-hidden="true">R</span>
        <span class="brand-name">${escapeHtml(c.siteName)}</span>
      </a>
      <nav class="site-nav" aria-label="${escapeHtml(c.common.productsNav)}">
        ${navLinks(meta.locale, navCurrent, c)}
      </nav>
      <div class="header-actions">
        <details class="nav-menu">
          <summary aria-label="${escapeHtml(c.nav.menu)}"><span class="nav-menu-icon" aria-hidden="true"></span></summary>
          <div class="nav-menu-panel">${navLinks(meta.locale, navCurrent, c)}</div>
        </details>
        ${languageSwitcher(meta.locale, alts, c)}
      </div>
    </div>
  </header>

  <main id="main">
${meta.body}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <span class="brand-mark" aria-hidden="true">R</span>
        <p>${escapeHtml(c.footer.tagline)}</p>
        <p class="muted small">${escapeHtml(c.footer.madeFor)}</p>
      </div>
      <div>
        <h2 class="footer-title">${escapeHtml(c.footer.products)}</h2>
        <ul>
          <li><a href="${pagePath(meta.locale, "chrome")}">${escapeHtml(c.nav.chrome)}</a></li>
          <li><a href="${pagePath(meta.locale, "zotero")}">${escapeHtml(c.nav.zotero)}</a></li>
          <li><a href="${pagePath(meta.locale, "android")}">${escapeHtml(c.nav.android)}</a></li>
          <li><a href="${pagePath(meta.locale, "pricing")}">${escapeHtml(c.nav.pricing)}</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-title">${escapeHtml(c.footer.resources)}</h2>
        <ul>
          <li><a href="${pagePath(meta.locale, "faq")}">${escapeHtml(c.nav.faq)}</a></li>
          <li><a href="mailto:${site.email}">${escapeHtml(c.footer.mail)}</a></li>
          <li><a href="${site.discord}" rel="noopener">${escapeHtml(c.footer.discord)}</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-title">${escapeHtml(c.footer.legal)}</h2>
        <ul>
          <li><a href="${pagePath(meta.locale, "privacy")}">${escapeHtml(c.footer.privacy)}</a></li>
          <li><a href="${pagePath(meta.locale, "terms")}">${escapeHtml(c.footer.terms)}</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <span>© ${new Date().getFullYear()} ${escapeHtml(c.footer.copyright)}</span>${featuredBadges}
    </div>
  </footer>
</body>
</html>
`;
}
