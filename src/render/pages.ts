// 页面组装：把字典内容拼成各页的 <main>，并给出标题、描述与结构化数据。

import { site, type ProductKey } from "../site.js";
import { content, type Content } from "../i18n/index.js";
import { pagePath, pageUrl, type Locale } from "../i18n/locales.js";
import { isBlogLocale, blogPostPath } from "../blog/paths.js";
import { blogText } from "../blog/i18n.js";
import { escapeHtml, type PageMeta } from "./layout.js";
import {
  breadcrumbs,
  checklist,
  ctaRow,
  faqList,
  featureGrid,
  readingPreview,
  section,
  stats,
  steps,
} from "./ui.js";

export type { PageMeta };

function blogLead(parts: { before: string; link: string; after: string }, href: string): string {
  return `<p class="body-text">${escapeHtml(parts.before)}<a href="${href}">${escapeHtml(parts.link)}</a>${escapeHtml(parts.after)}</p>`;
}

function faqJsonLd(items: Array<{ q: string; a: string }>): unknown {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function breadcrumbJsonLd(locale: Locale, page: ProductKey | "privacy" | "terms" | "pricing" | "faq", label: string): unknown {
  const home = content(locale).nav.home;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: home, item: pageUrl(locale, "home") },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl(locale, page) },
    ],
  };
}

function softwareJsonLd(
  locale: Locale,
  page: ProductKey,
  name: string,
  description: string,
  category: string,
  os: string,
  /** 没有可点下载入口时不给 downloadUrl，免得结构化数据与页面说法不一致。 */
  downloadUrl?: string,
): unknown {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: os,
    url: pageUrl(locale, page),
    ...(downloadUrl ? { downloadUrl } : {}),
    inLanguage: locale,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
}

export function renderHome(locale: Locale): PageMeta {
  const c = content(locale);
  const d = c.home;
  const productPath = (key: ProductKey) => pagePath(locale, key);

  const cards = (["chrome", "zotero", "android"] as ProductKey[])
    .map((key) => {
      const card = d.products[key];
      /** 卡片上的状态跟着 site.released 走：上架写「可用」，未上架仍写「即将推出」。 */
      const statusLabel = site.released[key] ? c.common.available : c.common.comingSoon;
      const points = card.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("\n            ");
      return `<a class="product-card" href="${productPath(key)}">
        <span class="kicker">${escapeHtml(card.kicker)} · ${escapeHtml(statusLabel)}</span>
        <h3>${escapeHtml(card.name)}</h3>
        <p class="product-tagline">${escapeHtml(card.tagline)}</p>
        <ul class="mini-list">
            ${points}
        </ul>
        <span class="product-link">${escapeHtml(card.cta)}</span>
      </a>`;
    })
    .join("\n      ");

  const body = `
    <section class="hero home">
      <div class="wrap hero-split">
        <div class="hero-copy">
          <p class="badge">${escapeHtml(d.hero.badge)}</p>
          <h1>${escapeHtml(d.hero.title)}</h1>
          <p class="lede">${escapeHtml(d.hero.subtitle)}</p>
          ${ctaRow(
            { label: d.hero.primary, href: "#products" },
            { label: d.hero.secondary, href: pagePath(locale, "privacy") },
          )}
          ${stats(d.hero.stats)}
        </div>
        <div class="hero-visual">${readingPreview("home", d.hero.preview)}</div>
      </div>
    </section>

    ${section(
      d.products.title,
      `<div class="grid products">
      ${cards}
      </div>${isBlogLocale(locale) ? blogLead(blogText(locale).homeGuide, blogPostPath(locale, "ai-era-knowledge-trap")) : ""}`,
      { id: "products", lede: d.products.intro },
    )}

    ${section(d.why.title, featureGrid(d.why.items), { alt: true, lede: d.why.intro })}

    ${section(d.how.title, steps(d.how.steps))}

    ${section(d.sync.title, `<p class="body-text">${escapeHtml(d.sync.body)}</p>${checklist(d.sync.points)}`, {
      alt: true,
    })}

    ${section(
      d.mcp.title,
      `<p class="body-text">${escapeHtml(d.mcp.body)}</p>
      ${checklist(d.mcp.points)}
      <div class="mcp-endpoint">
        <span class="mcp-endpoint-label">${escapeHtml(d.mcp.endpointLabel)}</span>
        <code>${escapeHtml(`${site.apiBase}/mcp`)}</code>
      </div>
      <p class="mcp-link"><a href="${pagePath(locale, "account")}">${escapeHtml(d.mcp.cta)}</a></p>`,
      { id: "mcp", lede: d.mcp.lede },
    )}

    ${section(
      d.webSession.title,
      `<p class="body-text">${escapeHtml(d.webSession.body)}</p>
       <p class="muted small">${escapeHtml(d.webSession.note)}</p>`,
      { id: "web-session", alt: true },
    )}

    ${section(d.faq.title, faqList(d.faq.items))}

    <section class="cta-band">
      <div class="wrap">
        <h2>${escapeHtml(d.cta.title)}</h2>
        <p>${escapeHtml(d.cta.body)}</p>
        ${ctaRow(
          { label: c.nav.chrome, href: productPath("chrome") },
          { label: c.nav.zotero, href: productPath("zotero") },
        )}
      </div>
    </section>`;

  return {
    locale,
    page: "home",
    title: c.seo.home.title,
    description: c.seo.home.description,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: c.siteName,
        alternateName: locale === "zh-TW" ? "睿記 Renota" : "睿记 Renota",
        url: pageUrl(locale, "home"),
        inLanguage: locale,
        description: c.seo.home.description,
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        // 中文页用中文名，同时挂上英文名做别名：搜索「Renota」与「睿记」时都能对上同一个实体。
        name: c.siteName,
        ...(c.siteName === site.name ? {} : { alternateName: site.name }),
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/apple-touch-icon.png`,
          width: 180,
          height: 180,
        },
        email: site.email,
        // 商店详情页是目前唯一一个由第三方维护、可验证的品牌实体页面。
        sameAs: [site.links.chromeStore],
      },
      faqJsonLd(d.faq.items),
    ],
  };
}

/**
 * 每个产品的对外入口。`download` 是上架后要挂的地址：
 * Chrome 指向商店（真正的安装入口），Zotero / Android 指向各自的下载。
 */
const PRODUCT_META: Record<ProductKey, { category: string; os: string; download: string }> = {
  chrome: { category: "BrowserApplication", os: "Chrome", download: site.links.chromeStore },
  zotero: { category: "ReferenceApplication", os: "Zotero", download: site.links.zoteroXpi },
  android: { category: "ReferenceApplication", os: "Android", download: site.links.androidApk },
};

/**
 * 「获取方式」浮层：已上架的 Chrome 扩展给两条真实入口 —— 商店与自托管 .crx。
 *
 * 为什么是一层浮层而不是两个按钮：安装区的主按钮只能有一个（DESIGN.md 的动作元素），
 * 而商店与离线包是并列的两个入口，塞进一行反而让主行动变得含糊。
 *
 * 内容页零 JS，所以打开与关闭都靠 `:target`：
 * 主按钮指向 `#chrome-get`，遮罩与关闭链接指回安装区的 `#install`。
 */
function getInstallDialog(d: Content["product"]["chrome"]["install"]): string {
  const t = d.dialog;
  return `<div class="get-dialog" id="chrome-get" role="dialog" aria-modal="true" aria-labelledby="chrome-get-title">
      <a class="get-dialog-scrim" href="#install" aria-label="${escapeHtml(t.close)}" tabindex="-1"></a>
      <div class="get-dialog-panel">
        <h3 id="chrome-get-title">${escapeHtml(t.title)}</h3>
        <a class="get-option" href="${escapeHtml(site.links.chromeStore)}" rel="noopener">
          <span class="get-option-label">${escapeHtml(t.store.label)}</span>
          <span class="get-option-note">${escapeHtml(t.store.note)}</span>
        </a>
        <a class="get-option" href="${escapeHtml(site.links.chromeCrx)}" download>
          <span class="get-option-label">${escapeHtml(t.crx.label)}</span>
          <span class="get-option-note">${escapeHtml(t.crx.note)}</span>
        </a>
        <a class="get-dialog-close" href="#install">${escapeHtml(t.close)}</a>
      </div>
    </div>`;
}

export function renderProduct(locale: Locale, page: ProductKey): PageMeta {
  const c = content(locale);
  const p = c.product[page];
  const seo = c.seo[page];
  const meta = PRODUCT_META[page];
  const released = site.released[page];
  /**
   * 已上架才挂真实入口：Chrome 的主按钮打开浮层（商店 / .crx 两条链接），
   * 其余产品上架后直接指向下载地址；未上架仍是不可点的占位按钮。
   */
  const installHref = released ? (page === "chrome" ? "#chrome-get" : meta.download || undefined) : undefined;
  const primaryLabel = p.install.primary.label;
  const primaryNote = p.install.primary.note;
  /** 顶部的状态行：上架后写「可用」，未上架仍写「即将推出」。 */
  const statusLabel = released ? c.common.available : c.common.comingSoon;
  /**
   * 结构化数据里的下载地址必须是绝对 URL：站内路径补上站点域名，
   * 外部入口（商店、发行页）原样保留。
   */
  const absoluteDownload = (href: string | undefined) =>
    href ? (href.startsWith("http") ? href : `${site.url}${href}`) : undefined;
  const downloadUrl = released
    ? page === "chrome"
      ? `${site.url}${site.links.chromeCrx}`
      : absoluteDownload(meta.download)
    : undefined;

  const body = `
    ${breadcrumbs(pagePath(locale, "home"), c.nav.home, p.name)}

    <section class="hero product">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="kicker">${escapeHtml(p.kicker)}</p>
          <h1>${escapeHtml(p.name)}</h1>
          <p class="lede">${escapeHtml(p.tagline)}</p>
          <p class="badge">${escapeHtml(statusLabel)}</p>
          <p class="body-text">${escapeHtml(p.intro)}</p>
          ${ctaRow(
            { label: primaryLabel, href: installHref },
            { label: c.common.learnMore, href: "#features" },
          )}
        </div>
        <div class="hero-art">${readingPreview(page, c.home.hero.preview)}</div>
      </div>
    </section>

    ${section(c.common.highlights, featureGrid(p.highlights), { alt: true })}

    ${section(
      p.features.title,
      `${featureGrid(p.features.items)}${
        isBlogLocale(locale) && (page === "chrome" || page === "zotero")
          ? blogLead(
              page === "chrome" ? blogText(locale).productGuide.chrome : blogText(locale).productGuide.zotero,
              blogPostPath(locale, "ai-era-knowledge-trap"),
            )
          : ""
      }`,
      { id: "features" },
    )}

    ${section(p.steps.title, steps(p.steps.items))}

    ${
      page === "zotero"
        ? section(
            c.product.zotero.webSession.title,
            `<p class="body-text">${escapeHtml(c.product.zotero.webSession.body)}</p>
       ${steps(c.product.zotero.webSession.steps)}
       <p class="muted small">${escapeHtml(c.product.zotero.webSession.note)}</p>`,
            { id: "web-session" },
          )
        : ""
    }

    ${
      page === "zotero"
        ? section(
            c.zoteroGuide.title,
            `<p class="body-text">${escapeHtml(c.zoteroGuide.intro)}</p>${featureGrid(c.zoteroGuide.items)}`,
          )
        : ""
    }

    ${section(p.privacy.title, `<p class="body-text">${escapeHtml(p.privacy.body)}</p>${checklist(p.privacy.points)}`, {
      alt: true,
    })}

    ${section(
      p.install.title,
      `<p class="body-text">${escapeHtml(p.install.body)}</p>
      <div class="card install-card">
        <h3>${escapeHtml(p.install.title)}</h3>
        <p class="muted">${escapeHtml(primaryNote)}</p>
        ${
          installHref
            ? `<a class="btn primary" href="${escapeHtml(installHref)}"${installHref.startsWith("http") ? ' rel="noopener"' : ""}>${escapeHtml(primaryLabel)}</a>`
            : `<span class="btn primary btn-static" aria-disabled="true">${escapeHtml(primaryLabel)}</span>`
        }
      </div>
      <p class="muted small"><strong>${escapeHtml(c.common.requirements)}:</strong> ${escapeHtml(p.install.requirements)}</p>`,
      { id: "install" },
    )}

    ${section(p.faq.title, faqList(p.faq.items))}

    ${page === "chrome" && released ? getInstallDialog(c.product.chrome.install) : ""}`;

  return {
    locale,
    page,
    title: seo.title,
    description: seo.description,
    body,
    jsonLd: [
      softwareJsonLd(locale, page, p.name, seo.description, meta.category, meta.os, downloadUrl),
      breadcrumbJsonLd(locale, page, p.name),
      faqJsonLd(p.faq.items),
    ],
  };
}

/**
 * 隐私政策与服务条款的版面完全一致，只有文案与全文字典不同。
 * 抽成一个生成器，避免两页各写一遍结构后逐渐走样。
 */
function renderLegalPage(
  locale: Locale,
  page: "privacy" | "terms",
  d: {
    title: string;
    intro: string;
    summaryTitle: string;
    summary: string[];
    fullPolicy: string;
    englishNote: string;
  },
  seo: { title: string; description: string },
  policyHtml: string,
): PageMeta {
  const c = content(locale);
  const body = `
    ${breadcrumbs(pagePath(locale, "home"), c.nav.home, d.title)}

    <section class="hero plain">
      <div class="wrap">
        <h1>${escapeHtml(d.title)}</h1>
        <p class="lede">${escapeHtml(d.intro)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>${escapeHtml(d.summaryTitle)}</h2>
        ${checklist(d.summary)}
        <p class="muted small">${escapeHtml(d.englishNote)}</p>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <h2>${escapeHtml(d.fullPolicy)}</h2>
        <div class="prose">${policyHtml}</div>
      </div>
    </section>`;

  return {
    locale,
    page,
    title: seo.title,
    description: seo.description,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: d.title,
        url: pageUrl(locale, page),
        inLanguage: locale,
        description: seo.description,
      },
      breadcrumbJsonLd(locale, page, d.title),
    ],
  };
}

export function renderTerms(locale: Locale, policyHtml: string): PageMeta {
  const c = content(locale);
  return renderLegalPage(locale, "terms", c.terms, c.seo.terms, policyHtml);
}

export function renderPrivacy(locale: Locale, policyHtml: string): PageMeta {
  const c = content(locale);
  const d = c.privacy;
  const summary = checklist(d.summary);

  const body = `
    ${breadcrumbs(pagePath(locale, "home"), c.nav.home, d.title)}

    <section class="hero plain">
      <div class="wrap">
        <h1>${escapeHtml(d.title)}</h1>
        <p class="lede">${escapeHtml(d.intro)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>${escapeHtml(d.summaryTitle)}</h2>
        ${summary}
        <p class="muted small">${escapeHtml(d.englishNote)}</p>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <h2>${escapeHtml(d.fullPolicy)}</h2>
        <div class="prose">${policyHtml}</div>
      </div>
    </section>`;

  return {
    locale,
    page: "privacy",
    title: c.seo.privacy.title,
    description: c.seo.privacy.description,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: d.title,
        url: pageUrl(locale, "privacy"),
        inLanguage: locale,
        description: c.seo.privacy.description,
      },
      breadcrumbJsonLd(locale, "privacy", d.title),
    ],
  };
}

/**
 * 定价页。
 *
 * 刻意保持纯静态：结账按钮只把用户带到账号页（`?subscribe=1`），
 * Paddle.js 只在账号页加载 —— 这样定价页仍然可被搜索引擎无 JS 抓取。
 */
export function renderPricing(locale: Locale): PageMeta {
  const c = content(locale);
  const d = c.pricing;

  function planCard(plan: typeof d.free, options: { featured?: boolean; href: string }): string {
    return `<div class="card plan${options.featured ? " featured" : ""}">
        <h3>${escapeHtml(plan.name)}</h3>
        <p class="plan-price"><strong>${escapeHtml(plan.price)}</strong> <span>${escapeHtml(plan.period)}</span></p>
        <p class="plan-summary">${escapeHtml(plan.summary)}</p>
        ${checklist(plan.features, "plan-features")}
        <a class="btn${options.featured ? " primary" : ""}" href="${options.href}">${escapeHtml(plan.cta)}</a>
      </div>`;
  }

  const accountHref = `${pagePath(locale, "account")}?subscribe=1`;

  const body = `
    ${breadcrumbs(pagePath(locale, "home"), c.nav.home, d.title)}

    <section class="hero plain">
      <div class="wrap">
        <span class="badge">${escapeHtml(d.badge)}</span>
        <h1>${escapeHtml(d.title)}</h1>
        <p class="lede">${escapeHtml(d.intro)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>${escapeHtml(d.plansTitle)}</h2>
        <div class="grid plans">
          ${planCard(d.free, { href: pagePath(locale, "home") })}
          ${planCard(d.pro, { featured: true, href: accountHref })}
        </div>
        <p class="muted small plan-note">${escapeHtml(d.note)}</p>
        <p class="muted small plan-note">${escapeHtml(d.webSessionNote)}</p>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <h2>${escapeHtml(d.faqTitle)}</h2>
        ${faqList(d.faq)}
      </div>
    </section>

    <section class="section">
      <div class="wrap center">
        <h2>${escapeHtml(d.ctaTitle)}</h2>
        <p class="lede">${escapeHtml(d.ctaBody)}</p>
        <div class="cta-row"><a class="btn primary" href="${accountHref}">${escapeHtml(d.pro.cta)}</a></div>
      </div>
    </section>`;

  return {
    locale,
    page: "pricing",
    title: c.seo.pricing.title,
    description: c.seo.pricing.description,
    body,
    jsonLd: [faqJsonLd(d.faq), breadcrumbJsonLd(locale, "pricing", d.title)],
  };
}

/**
 * 常见问题页。
 *
 * 买家在决定之前会先搜「best AI reading assistant」「best Zotero plugin」这类词，
 * 所以这一页直接按问题组织，并带 FAQPage 结构化数据 —— 搜索引擎与 AI 客户端
 * 都能整段引用，比零散的功能页更容易被选中。
 */
export function renderFaq(locale: Locale): PageMeta {
  const c = content(locale);
  const d = c.faq;

  const body = `
    ${breadcrumbs(pagePath(locale, "home"), c.nav.home, d.title)}

    <section class="hero plain">
      <div class="wrap">
        <h1>${escapeHtml(d.title)}</h1>
        <p class="lede">${escapeHtml(d.lede)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        ${faqList(d.items)}
      </div>
    </section>

    <section class="section alt">
      <div class="wrap center">
        <h2>${escapeHtml(c.home.products.title)}</h2>
        <p class="lede">${escapeHtml(c.home.products.intro)}</p>
        <div class="cta-row">
          <a class="btn primary" href="${pagePath(locale, "pricing")}">${escapeHtml(c.nav.pricing)}</a>
          <a class="btn" href="${pagePath(locale, "chrome")}">${escapeHtml(c.nav.chrome)}</a>
          <a class="btn" href="${pagePath(locale, "zotero")}">${escapeHtml(c.nav.zotero)}</a>
        </div>
      </div>
    </section>`;

  return {
    locale,
    page: "faq",
    title: c.seo.faq.title,
    description: c.seo.faq.description,
    body,
    jsonLd: [faqJsonLd(d.items), breadcrumbJsonLd(locale, "faq", d.title)],
  };
}
