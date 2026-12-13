// 博客正文的 markdown 管线：与全站 mb 实例分开，避免博客规则污染 10 份法律全文。
//
// 三条博客专属规则：
//   1. 源文只写 ###，渲染时提升为 ##（H1 由模板给，正文里不该再有 H1）；
//   2. 站外链接自动加 target/rel，站内链接不动；
//   3. 「图片段 + 空行 + 斜体图注」整段转成 <figure>，alt/width/height 一律取注册表。
//
// 第 3 条是这里最容易出错的地方：markdown 里的 ![图 3](…) 是零信息 alt，
// 不能直接渲染。所以先把它换成占位标记，渲染完再把整块换成 <figure> ——
// 这样图片不会先被渲染成一个无 alt 的 <img>，也不需要在 renderer 里做段落级反向匹配。

import MarkdownIt from "markdown-it";

import { site } from "../site.js";
import { escapeHtml } from "../render/layout.js";
import type { PostImage } from "./posts.js";

export interface RenderedBody {
  html: string;
  /** 正文里出现的图片 basename，按出现顺序（用于与注册表交叉校验）。 */
  images: readonly string[];
  /** 渲染出的分段线数量（源文用 --- 切分章节）。 */
  rules: number;
}

/**
 * 图片段 + 空行 + 斜体图注。源文实测图与图注之间就是一个空行。
 * 结尾不吞换行（`$` 只落在图注行末）：吞掉的话占位符会和下一段并成同一个
 * 段落（`breaks: true` 下变成 `<br>`），后面那段文字就被并进 <figure> 了。
 */
const FIGURE_RE = /^!\[[^\]]*\]\(images\/([^)\s]+)\)\n\n\*([^\n]+)\*$/gm;

/** 站内域名视为同站链接，不加 target/rel（跳新窗口对读者是意外）。 */
function isInternal(href: string): boolean {
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    return host === new URL(site.url).hostname.replace(/^www\./, "");
  } catch {
    return false;
  }
}

/** 每个正文渲染用自己的实例：规则是实例级的，共享会让状态跨文章泄漏。 */
function createBlogMarkdown(): MarkdownIt {
  const md = new MarkdownIt({
    html: false, // 与全站一致：不信任正文里的 raw HTML
    linkify: true,
    typographer: false, // 关掉，否则中文标点会被替换成 ASCII 引号
    breaks: true, // 与源文章排版一致（作者按单换行断行）
  });

  // ### → ##：只改标签，不动文字，所以「一、我以为我在积累…」原样成为 <h2>。
  md.core.ruler.push("blog_promote_heading", (state) => {
    for (const token of state.tokens) {
      if (token.type !== "heading_open" && token.type !== "heading_close") continue;
      if (token.tag === "h3") token.tag = "h2";
    }
  });

  // 站外链接加固。首篇正文当前没有外链，但这是有意的默认值：
  // 将来加引用链接时不必再想起这件事。
  md.renderer.rules.link_open = (tokens, idx, options, _env, self) => {
    const token = tokens[idx];
    const href = token?.attrGet("href") ?? "";
    if (/^https?:\/\//i.test(href) && !isInternal(href)) {
      token?.attrSet("target", "_blank");
      token?.attrSet("rel", "noopener noreferrer");
    }
    return self.renderToken(tokens, idx, options);
  };

  return md;
}

function figureHtml(slug: string, image: PostImage, caption: string): string {
  // 原图窄于 620px 的（App 截图 484px）居中并限宽，否则会被拉到 68ch 后发虚。
  const className = image.width < 620 ? "post-figure is-narrow" : "post-figure";
  return `<figure class="${className}">
  <img src="/media/blog/${slug}/${image.file}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">
  <figcaption>${escapeHtml(caption)}</figcaption>
</figure>`;
}

/**
 * 渲染一篇正文。alt/width/height 只认注册表，图注文字原样保留（含「图 3｜」前缀）。
 * 任何图在注册表里找不到、或占位没被替换，都直接抛错 —— 缺 alt 的图不该上线。
 */
export function renderPostBody(
  body: string,
  options: { slug: string; images: readonly PostImage[] },
): RenderedBody {
  const byFile = new Map(options.images.map((image) => [image.file, image]));
  const figures: Array<{ key: string; file: string; caption: string }> = [];

  const prepared = body.replace(FIGURE_RE, (_match, file: string, caption: string) => {
    const key = `@@BLOG_FIGURE_${figures.length}@@`;
    figures.push({ key, file, caption });
    return key;
  });

  const md = createBlogMarkdown();
  let html = md.render(prepared);

  for (const figure of figures) {
    const image = byFile.get(figure.file);
    if (!image) {
      throw new Error(`博客正文引用了未登记的图片：${options.slug}/images/${figure.file}`);
    }
    const marker = `<p>${figure.key}</p>`;
    if (!html.includes(marker)) {
      throw new Error(`博客正文的图片段没有被渲染成独立段落（占位未命中）：${figure.file}`);
    }
    html = html.replace(marker, figureHtml(options.slug, image, figure.caption));
  }

  if (html.includes("@@BLOG_FIGURE_")) {
    throw new Error(`博客正文仍有未替换的图片占位符：${options.slug}`);
  }
  if (/<h1[\s>]/i.test(html)) {
    throw new Error(`博客正文里出现了 <h1>：${options.slug}（标题只由模板输出）`);
  }

  return {
    html,
    images: figures.map((figure) => figure.file),
    rules: (html.match(/<hr\b/g) ?? []).length,
  };
}

/** 列表页摘要用纯文本：不走 markdown，避免把标签塞进 meta description。 */
export function plainText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
