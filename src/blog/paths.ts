// 博客的 URL 规则：唯一拼博客路径的地方。
//
// 沿用站点既有 i18n 约定（locales.ts:pagePath）—— 英文在根、其余语言带 /<locale>/ 前缀。
// 博客只有中英两语，所以这里不遍历全站 locales，只认 BLOG_LOCALES：
// 多出一门语言必须同时多出正文与翻译，不能靠「本站支持十语」自动长出来。

import type { Locale } from "../i18n/locales.js";
import type { AltLink } from "../render/layout.js";

/** 博客支持的语言，顺序即 hreflang 与语言切换器的顺序（首项是 x-default）。 */
export const BLOG_LOCALES = ["en", "zh-CN"] as const;
export type BlogLocale = (typeof BLOG_LOCALES)[number];

const BLOG_LOCALE_SET: ReadonlySet<string> = new Set(BLOG_LOCALES);

/**
 * 判断一门语言有没有博客。
 * 签名收 Locale 而不是 string：调用方通常手里已经有 Locale，
 * 传错语言在类型层面就该被拦住，而不是悄悄出一批 404 链接。
 */
export function isBlogLocale(locale: Locale | string): locale is BlogLocale {
  return BLOG_LOCALE_SET.has(locale);
}

/** 列表页路径：/blog/ 或 /zh-CN/blog/。 */
export function blogListPath(locale: BlogLocale): string {
  return locale === "en" ? "/blog/" : `/${locale}/blog/`;
}

/** 详情页路径：/blog/<slug>/ 或 /zh-CN/blog/<slug>/。 */
export function blogPostPath(locale: BlogLocale, slug: string): string {
  return `${blogListPath(locale).slice(0, -1)}/${slug}/`;
}

/**
 * 某个列表页 / 详情页真实存在的语言版本，含自身。
 * slug 为 null 表示列表页。顺序固定 [en, zh-CN]，因此 x-default 恒为英文。
 */
export function blogAlternates(slug: string | null): AltLink[] {
  return BLOG_LOCALES.map((locale) => ({
    locale,
    path: slug === null ? blogListPath(locale) : blogPostPath(locale, slug),
  }));
}

/** 社交预览图：/og/blog-en.png（列表）或 /og/blog-<slug>-<locale>.png（详情）。 */
export function blogOgImagePath(locale: BlogLocale, slug: string | null): string {
  return slug === null ? `/og/blog-${locale}.png` : `/og/blog-${slug}-${locale}.png`;
}
