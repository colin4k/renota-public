// 博客页面渲染：列表页 + 详情页，产出「可直接交给 renderPage 的 PageMeta」和 sitemap 条目。
//
// 这里不碰 HTML 骨架（layout.ts 负责 head / 导航 / 页脚），只管 <main> 里放什么。
// 一个页面 = 一条 BlogRoute：path 决定写到哪里，meta 决定 head，sitemap 决定站点地图。

import { readFile } from "node:fs/promises";
import path from "node:path";

import { content } from "../i18n/index.js";
import { pagePath } from "../i18n/locales.js";
import { site } from "../site.js";
import type { PageMeta } from "../render/layout.js";
import { escapeHtml } from "../render/layout.js";
import { breadcrumbsTrail } from "../render/ui.js";
import type { SitemapEntry } from "../build.js";

import { blogText } from "./i18n.js";
import { renderPostBody } from "./markdown.js";
import {
  BLOG_BODIES_DIR,
  postLastmod,
  publishedPosts,
  type BlogPost,
  type PostEdition,
} from "./posts.js";
import {
  blogAlternates,
  blogListPath,
  blogOgImagePath,
  blogPostPath,
  type BlogLocale,
} from "./paths.js";

export interface BlogRoute {
  path: string;
  meta: PageMeta;
  sitemap: SitemapEntry;
}

function abs(p: string): string {
  return `${site.url}${p}`;
}

/** 日期/标签那一行，列表页与详情页共用。 */
function metaLine(date: string, tags: readonly string[]): string {
  const tagSpans = tags.map((tag) => `<span class="post-tag">${escapeHtml(tag)}</span>`).join("");
  return `<p class="post-meta"><time datetime="${date}">${date}</time><span aria-hidden="true">·</span><span class="post-tags">${tagSpans}</span></p>`;
}

async function readBody(edition: PostEdition): Promise<string> {
  return readFile(path.join(BLOG_BODIES_DIR, edition.body), "utf8");
}

function listJsonLd(locale: BlogLocale): unknown[] {
  const ui = blogText(locale);
  const posts = publishedPosts().filter((post) => post.locales[locale]);
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: ui.listTitle,
      inLanguage: locale,
      url: abs(blogListPath(locale)),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: abs(blogPostPath(locale, post.slug)),
          name: post.locales[locale]?.title ?? post.slug,
        })),
      },
    },
  ];
}

function articleJsonLd(locale: BlogLocale, post: BlogPost, edition: PostEdition): unknown[] {
  const ui = blogText(locale);
  const url = abs(blogPostPath(locale, post.slug));
  const block: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: edition.title,
    description: edition.description,
    inLanguage: locale,
    datePublished: post.date,
    dateModified: postLastmod(post),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: abs(blogOgImagePath(locale, post.slug)),
    author: { "@type": "Organization", name: `${site.nameZh} ${site.name}`, url: site.url },
    publisher: { "@type": "Organization", name: `${site.nameZh} ${site.name}`, url: site.url },
    articleSection: ui.section,
    keywords: ui.keywords.join(", "),
    isAccessibleForFree: true,
  };
  // 中文是原文，英文才是译文：translationOfWork 只挂在译文那一侧，
  // 让原文声明「我是某篇的译文」在语义上是错的（也拿不到任何富媒体收益）。
  if (locale === "en" && post.locales["zh-CN"]) {
    block.translationOfWork = {
      "@type": "Article",
      inLanguage: "zh-CN",
      url: abs(blogPostPath("zh-CN", post.slug)),
    };
  }
  return [block];
}

async function listRoute(locale: BlogLocale): Promise<BlogRoute> {
  const ui = blogText(locale);
  const listPath = blogListPath(locale);
  const latest = publishedPosts()[0];

  const items = publishedPosts()
    .filter((post) => post.locales[locale])
    .map((post) => {
      const edition = post.locales[locale];
      if (!edition) return "";
      const href = blogPostPath(locale, post.slug);
      return `          <li class="post-item">
            ${metaLine(post.date, edition.tags)}
            <h2 class="post-title"><a href="${href}">${escapeHtml(edition.title)}</a></h2>
            <p class="post-excerpt">${escapeHtml(edition.description)}</p>
            <p class="post-more"><a href="${href}">${escapeHtml(ui.readMore)} →</a></p>
          </li>`;
    })
    .join("\n");

  const body = `
    <section class="hero plain">
      <div class="wrap">
        <p class="kicker">${escapeHtml(ui.navLabel)}</p>
        <h1>${escapeHtml(ui.listTitle)}</h1>
        <p class="lede">${escapeHtml(ui.listLede)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <ul class="post-list">
${items}
        </ul>
      </div>
    </section>`;

  // H1 与 <title> 刻意不同：H1 给人读，<title> 吃关键词。
  const title = locale === "zh-CN" ? `Blog：${ui.listSeoTitle}` : `Blog: ${ui.listSeoTitle}`;

  return {
    path: listPath,
    meta: {
      locale,
      page: null,
      canonicalPath: listPath,
      title,
      description: ui.listDescription,
      body,
      jsonLd: listJsonLd(locale),
      alternates: blogAlternates(null),
      ogImagePath: blogOgImagePath(locale, null),
    },
    sitemap: {
      locale,
      path: listPath,
      defaultPath: blogListPath("en"),
      lastmod: latest ? postLastmod(latest) : new Date().toISOString().slice(0, 10),
      changefreq: "monthly",
      priority: "0.7",
      group: "blog:index",
    },
  };
}

async function postRoute(locale: BlogLocale, post: BlogPost, edition: PostEdition): Promise<BlogRoute> {
  const ui = blogText(locale);
  const c = content(locale);
  const postPath = blogPostPath(locale, post.slug);
  const rendered = await renderPostBody(await readBody(edition), {
    slug: post.slug,
    images: edition.images,
  });

  const body = `
    ${breadcrumbsTrail(pagePath(locale, "home"), c.nav.home, [
      { label: ui.navLabel, href: blogListPath(locale) },
      { label: edition.title },
    ])}

    <section class="hero plain">
      <div class="wrap">
        <h1>${escapeHtml(edition.title)}</h1>
        ${metaLine(post.date, edition.tags)}
        <p class="lede">${escapeHtml(edition.lede)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <article class="post">
          <div class="prose post-body">${rendered.html}</div>
        </article>
      </div>
    </section>`;

  return {
    path: postPath,
    meta: {
      locale,
      page: null,
      canonicalPath: postPath,
      title: edition.title,
      description: edition.description,
      body,
      jsonLd: articleJsonLd(locale, post, edition),
      alternates: blogAlternates(post.slug),
      ogType: "article",
      ogImagePath: blogOgImagePath(locale, post.slug),
      publishedAt: post.date,
      updatedAt: postLastmod(post),
      section: ui.section,
    },
    sitemap: {
      locale,
      path: postPath,
      defaultPath: blogPostPath("en", post.slug),
      lastmod: postLastmod(post),
      changefreq: "monthly",
      priority: "0.7",
      group: `blog:${post.slug}`,
    },
  };
}

/**
 * 全部博客页面：publishedPosts() × 有正文的语言 ×（列表页各语言一条）。
 * 没有「首篇」硬编码 —— 多一篇就自动多一组页面。
 */
export async function blogRoutes(): Promise<BlogRoute[]> {
  const routes: BlogRoute[] = [];

  for (const locale of ["en", "zh-CN"] as const) {
    routes.push(await listRoute(locale));
  }

  for (const post of publishedPosts()) {
    for (const locale of ["en", "zh-CN"] as const) {
      const edition = post.locales[locale];
      if (!edition) continue;
      routes.push(await postRoute(locale, post, edition));
    }
  }

  return routes;
}
