// 博客文章注册表：一篇文章 = 一条元数据 + 每语一份 .md 正文 + 一组正文图。
//
// 这里只描述「有哪些文章、长什么样」，不负责渲染（render.ts）也不负责拼路径（paths.ts）。
// 新增一篇 = 在 posts 里加一项 + 放正文 md + 放图 + 出 OG 图；
// 任何一项缺失都在构建期抛错（assertBlogAssets），而不是等线上 404。

import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { BLOG_LOCALES, type BlogLocale } from "./paths.js";

export type { BlogLocale };

const root = path.resolve(import.meta.dirname, "../..");
/** 正文目录（render 读 .md 用）。 */
export const BLOG_BODIES_DIR = path.join(root, "src/blog/posts");
const bodiesDir = BLOG_BODIES_DIR;
const mediaDir = path.join(root, "public/media/blog");
const ogDir = path.join(root, "public/og");

/** 一张正文图的元数据；file 是 basename，对应正文里的 images/<file>。 */
export interface PostImage {
  /** "fig3-context.png" */
  file: string;
  /** 本地化 alt 文本（SEO 必填，禁止空串、禁止「图 N」式空 alt）。 */
  alt: string;
  /** 原始像素宽（写进 <img width> 防 CLS）。 */
  width: number;
  /** 原始像素高。 */
  height: number;
}

/** 每语一份的正文元信息。 */
export interface PostEdition {
  /** 正文文件相对 src/blog/posts/ 的名字。 */
  body: string;
  /** <title> 源 + <h1>。 */
  title: string;
  /** meta description，硬上限 160 字符。 */
  description: string;
  /** 详情页 hero 下方一句导语（列表页不重复显示）。 */
  lede: string;
  /** 列表页标签文本。 */
  tags: readonly string[];
  /** 与正文里的图片一一对应，数量与 basename 集合必须完全相等。 */
  images: readonly PostImage[];
}

export interface BlogPost {
  /** 两语共用；出现在 URL 里，所以受正则约束。 */
  slug: string;
  /** 发布日 YYYY-MM-DD。 */
  date: string;
  /** 可选：修订日，用于 sitemap lastmod 与 JSON-LD dateModified。 */
  updated?: string;
  /** true 时列表不展示、sitemap 不收录，详情页仍生成（供预览）。 */
  draft?: boolean;
  /** 首篇两语都填；缺哪语就不生成哪语的页面。 */
  locales: Partial<Record<BlogLocale, PostEdition>>;
}

/**
 * 全部文章。列表页按 publishedPosts() 迭代，没有任何「首篇」硬编码。
 * 日期是发布日：改稿不改 date，改 updated。
 */
export const posts: readonly BlogPost[] = [
  {
    slug: "ai-era-knowledge-trap",
    date: "2026-12-13",
    locales: {
      en: {
        body: "ai-era-knowledge-trap.en.md",
        title: "Personal Knowledge Base, Rebuilt After 3,000 Screenshots",
        description:
          "Three years of screenshots, none usable. How I rebuilt my personal knowledge base — personal knowledge management as connection and retrieval, not hoarding.",
        lede: "Three years of saving, and I never opened any of it again. The problem was never saving — it was whether I could ask.",
        tags: ["Knowledge management", "AI reading", "Second brain"],
        images: [
          {
            file: "fig3-context-en.png",
            alt: "Side-by-side answers to the same question: a generic answer on the left, an answer built from my own notes on the right",
            width: 1200,
            height: 591,
          },
          {
            file: "fig1-dikw-en.png",
            alt: "The DIKW pyramid: data, information, knowledge and wisdom — the higher the layer, the more it depends on personal judgment",
            width: 1200,
            height: 1147,
          },
          {
            file: "fig2-flywheel-en.png",
            alt: "The knowledge compounding flywheel: read, keep, ask, write — each turn leaves the knowledge base a little thicker",
            width: 1200,
            height: 677,
          },
          {
            file: "renota-toolbar-en.png",
            alt: "The toolbar that appears when I select text on a page: understand, challenge, translate, or save to my knowledge base",
            width: 1204,
            height: 820,
          },
          {
            file: "renota-ai-en.png",
            alt: "Asking the AI in the sidebar: the answer cites numbered sources, and one click returns to the excerpt I saved",
            width: 484,
            height: 1226,
          },
          {
            file: "renota-settings-en.png",
            alt: "Settings: model provider, API key and interface language — the local knowledge base works without them",
            width: 484,
            height: 1631,
          },
        ],
      },
      "zh-CN": {
        body: "ai-era-knowledge-trap.zh-CN.md",
        title: "我删了三千张截图：AI 时代的知识库与个人知识管理",
        description:
          "存了三年的截图一条也没用上。这篇讲我如何重建知识库：知识管理不是囤积，是连接与调用，以及 AI 时代第二大脑该怎么搭。",
        lede: "我存了三年，最后一次都没打开。真正的问题不是存，是能不能被问出来。",
        tags: ["知识管理", "AI 阅读", "第二大脑"],
        images: [
          {
            file: "fig3-context.png",
            alt: "同一个问题两种回答的对比：左边是 AI 给出的通用答案，右边是读过我笔记后带出处的回答",
            width: 1200,
            height: 591,
          },
          {
            file: "fig1-dikw.png",
            alt: "DIKW 金字塔：数据、信息、知识、智慧四层，越往上越依赖个人经验与判断",
            width: 1200,
            height: 1147,
          },
          {
            file: "fig2-flywheel.png",
            alt: "知识复利飞轮：读、留、问、写四个动作循环，每一圈都让知识库厚一点",
            width: 1200,
            height: 731,
          },
          {
            file: "renota-toolbar.png",
            alt: "在网页上选中一段文字后弹出的工具条：理解、质疑、翻译、存入知识库",
            width: 1204,
            height: 786,
          },
          {
            file: "renota-ai.png",
            alt: "侧边栏问 AI：回答里标出来源编号，点一下能回到我存过的那条摘录",
            width: 484,
            height: 1099,
          },
          {
            file: "renota-settings.png",
            alt: "设置页只有三项：模型提供方、API Key、界面语言，不填也能用本地知识库",
            width: 484,
            height: 1050,
          },
        ],
      },
    },
  },
  {
    slug: "zotero-ai-plugin-guide",
    date: "2026-12-15",
    locales: {
      en: {
        body: "zotero-ai-plugin-guide.en.md",
        title: "How to Choose a Zotero AI Plugin: EPUB, PDF, Spoilers and Where Your Key Lives",
        description:
          "EPUB, PDF, spoilers and API keys: the questions worth asking before you install a Zotero AI plugin.",
        lede: "The questions worth asking before installing a Zotero AI plugin — EPUB support, spoiler protection, and where your API key lives.",
        tags: ["Zotero", "AI reading", "EPUB", "PDF"],
        images: [],
      },
      "zh-CN": {
        body: "zotero-ai-plugin-guide.zh-CN.md",
        title: "如何挑选 Zotero AI 插件：EPUB、PDF、防剧透与 API Key",
        description:
          "装 Zotero AI 插件前先问清楚：EPUB、PDF、防剧透、API Key 放在哪，以及答案能不能写回 Zotero。",
        lede: "装任何 Zotero AI 插件之前，先把这几件事问清楚：EPUB、防剧透，以及 API Key 放在哪儿。",
        tags: ["Zotero", "AI 阅读", "EPUB", "PDF"],
        images: [],
      },
    },
  },
  {
    slug: "reading-epub-in-zotero-ai",
    date: "2026-12-15",
    locales: {
      en: {
        body: "reading-epub-in-zotero-ai.en.md",
        title: "Reading EPUB Books in Zotero with AI: Explanations, Recaps and In-Book Search",
        description:
          "How AI reading works for EPUB books in Zotero: explanations, chapter recaps and in-book search without spoilers.",
        lede: "How AI reading works for EPUB books in Zotero: explanations, chapter recaps and in-book search that stay behind your reading position.",
        tags: ["Zotero", "EPUB", "AI reading"],
        images: [],
      },
      "zh-CN": {
        body: "reading-epub-in-zotero-ai.zh-CN.md",
        title: "用 AI 在 Zotero 里读 EPUB 书籍：解释、前情回顾与书内检索",
        description: "在 Zotero 里用 AI 读 EPUB：解释、前情回顾与书内检索，以及为什么 EPUB 的章节结构很重要。",
        lede: "在 Zotero 里用 AI 读 EPUB：解释、前情回顾与书内检索，它们都只基于你读到位置之前的内容。",
        tags: ["Zotero", "EPUB", "AI 阅读"],
        images: [],
      },
    },
  },
  {
    slug: "personal-knowledge-base-vs-second-brain",
    date: "2026-12-15",
    locales: {
      en: {
        body: "personal-knowledge-base-vs-second-brain.en.md",
        title: "Personal Knowledge Base vs. Second Brain: What Actually Makes Saved Notes Useful",
        description:
          "Personal knowledge base or second brain? The difference is whether you can ask what you saved — and get answers back.",
        lede: "A second brain stores everything. A personal knowledge base lets you ask it questions — and the difference is what makes saved notes useful.",
        tags: ["knowledge management", "personal knowledge base", "second brain"],
        images: [],
      },
      "zh-CN": {
        body: "personal-knowledge-base-vs-second-brain.zh-CN.md",
        title: "个人知识库与第二大脑：什么样的收藏才算有用",
        description: "个人知识库与第二大脑有什么区别？关键不在存了多少，而在能不能被检索、被提问。",
        lede: "第二大脑什么都存；个人知识库则要能回答你的问题——这个区别决定了存下来的笔记是否有用。",
        tags: ["知识管理", "个人知识库", "第二大脑"],
        images: [],
      },
    },
  },
  {
    slug: "personal-knowledge-management-ai-era",
    date: "2026-12-15",
    locales: {
      en: {
        body: "personal-knowledge-management-ai-era.en.md",
        title: "Personal Knowledge Management in the AI Era: A Practical Starter Guide",
        description:
          "A practical starter guide to personal knowledge management in the AI era: capture, connect, ask and delete.",
        lede: "A practical path through personal knowledge management in the AI era: capture, connect, ask and delete.",
        tags: ["knowledge management", "personal knowledge base", "AI reading"],
        images: [],
      },
      "zh-CN": {
        body: "personal-knowledge-management-ai-era.zh-CN.md",
        title: "AI 时代的个人知识管理：一份入门指南",
        description: "AI 时代的个人知识管理入门：怎么收集、整理、提问和删除，才能让知识库真正有用。",
        lede: "AI 时代的个人知识管理入门：怎么收集、整理、提问和删除，才能让知识库真正有用。",
        tags: ["知识管理", "个人知识库", "AI 阅读"],
        images: [],
      },
    },
  },
  {
    slug: "local-first-ai-reading",
    date: "2026-12-15",
    locales: {
      en: {
        body: "local-first-ai-reading.en.md",
        title: "Local-First AI Reading: Why Your Notes and API Key Should Stay on Your Device",
        description:
          "Local-first AI reading: your notes and API key stay on your device, and only what you ask is sent to your model.",
        lede: "Local-first means your notes and API key stay on your device, and only the request you make leaves it.",
        tags: ["local-first", "privacy", "AI reading"],
        images: [],
      },
      "zh-CN": {
        body: "local-first-ai-reading.zh-CN.md",
        title: "本地优先的 AI 阅读：笔记与 API Key 应该留在你的设备上",
        description:
          "本地优先的 AI 阅读为什么重要：笔记留在设备上，API Key 不上传，只有你发起的请求才离开本机。",
        lede: "本地优先意味着笔记和 API Key 都留在你的设备上，只有你主动发起的请求才离开它。",
        tags: ["本地优先", "隐私", "AI 阅读"],
        images: [],
      },
    },
  },
  {
    slug: "connect-knowledge-base-to-claude-code-cursor",
    date: "2026-12-15",
    locales: {
      en: {
        body: "connect-knowledge-base-to-claude-code-cursor.en.md",
        title: "Connect Your Knowledge Base to Claude Code or Cursor with MCP",
        description:
          "How to connect your Renota knowledge base to Claude Code or Cursor over MCP — cloud endpoint or local server.",
        lede: "Two read-only routes from Renota to Claude Code and Cursor: a cloud endpoint on Pro, or the open-source local server.",
        tags: ["MCP", "knowledge base", "Claude Code", "Cursor"],
        images: [],
      },
      "zh-CN": {
        body: "connect-knowledge-base-to-claude-code-cursor.zh-CN.md",
        title: "用 MCP 把知识库接到 Claude Code 或 Cursor",
        description:
          "用 MCP 把睿记知识库接到 Claude Code 或 Cursor：云端地址与本地开源服务器两条路都只读。",
        lede: "从睿记到 Claude Code 与 Cursor 有两条只读路线：Pro 的云端端点，或开源的本地服务器。",
        tags: ["MCP", "知识库", "Claude Code", "Cursor"],
        images: [],
      },
    },
  },
  {
    slug: "zotero-highlights-to-searchable-knowledge",
    date: "2026-12-15",
    locales: {
      en: {
        body: "zotero-highlights-to-searchable-knowledge.en.md",
        title: "Turning Zotero Highlights and Annotations into Searchable Knowledge",
        description:
          "How Zotero highlights and annotations become searchable knowledge: mirrored into a local knowledge base with citations.",
        lede: "Zotero holds the highlights; the knowledge base makes them findable. How mirrored annotations stay searchable and citable.",
        tags: ["Zotero", "annotations", "knowledge base"],
        images: [],
      },
      "zh-CN": {
        body: "zotero-highlights-to-searchable-knowledge.zh-CN.md",
        title: "把 Zotero 高亮与批注变成可检索的知识",
        description:
          "把 Zotero 的高亮和批注变成可检索的知识：本地建索引、可引用，并且留在 Zotero 里。",
        lede: "高亮留在 Zotero，知识库让它能被找到：镜像过来的批注如何保持可检索、可引用。",
        tags: ["Zotero", "批注", "知识库"],
        images: [],
      },
    },
  },
  {
    slug: "pkm-atomic-notes-weekly-review",
    date: "2026-12-16",
    locales: {
      en: {
        body: "pkm-atomic-notes-weekly-review.en.md",
        title: "Personal Knowledge Management: Atomic Notes, Maps of Content and a 15-Minute Weekly Review",
        description:
          "Book notes on Personal Knowledge Management: atomic notes, links and maps of content, a 15-minute weekly review, and where AI fits.",
        lede: "We take in more information than any generation before us and still feel no smarter than a year ago. The problem is not memory — it is the system outside your head.",
        tags: ["Knowledge management", "Book notes", "Atomic notes", "AI reading"],
        images: [],
      },
      "zh-CN": {
        body: "pkm-atomic-notes-weekly-review.zh-CN.md",
        title: "《个人知识管理》读书笔记：原子笔记、内容地图，与每周 15 分钟回顾",
        description:
          "《个人知识管理》全书要点：原子笔记、双向链接与内容地图、每周 15 分钟回顾，以及人与 AI 的分工如何落到睿记。",
        lede: "我们每天接触的信息比任何一代人都多，却并没有感觉自己比一年前更聪明。问题不在记性，而在大脑之外缺一套辅助系统。",
        tags: ["知识管理", "读书笔记", "原子笔记", "AI 阅读"],
        images: [],
      },
    },
  },
];

/** 已发布文章，按日期倒序。draft 不进列表也不进 sitemap。 */
export function publishedPosts(): BlogPost[] {
  return posts.filter((post) => !post.draft).sort((a, b) => b.date.localeCompare(a.date));
}

/** 按 slug 找一篇（含 draft —— 详情页照常生成，便于预览未发布稿）。 */
export function postBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

/** sitemap / JSON-LD 用的修订日：有 updated 用 updated，否则退回发布日。 */
export function postLastmod(post: BlogPost): string {
  return post.updated ?? post.date;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const BODY_IMAGE_RE = /^!\[[^\]]*\]\(images\/([^)\s]+)\)$/gm;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  throw new Error(`博客资源断言失败：${message}`);
}

function assertPng(file: string, label: string): void {
  if (!existsSync(file)) {
    fail(
      `[blog] ${path.relative(root, file)} 缺失（${label}）—— 从 articles/ai-era-knowledge/images/ 复制后重跑`,
    );
  }
  const size = statSync(file).size;
  if (size <= 0) fail(`${label}是空文件：${path.relative(root, file)}`);
  const head = readFileSync(file).subarray(0, 8);
  if (!head.equals(PNG_MAGIC)) fail(`${label}不是合法 PNG（魔数不符）：${path.relative(root, file)}`);
}

/** 正文里被引用的图片 basename，按出现顺序。 */
export function bodyImageFiles(body: string): string[] {
  return [...body.matchAll(BODY_IMAGE_RE)].map((match) => match[1] ?? "");
}

/**
 * 构建期资源与数据校验。宁可在构建时炸掉，也不要产出缺图、缺 alt、图文错位的页面。
 * 由 build.ts 在删除 dist 之前调用。
 */
export function assertBlogAssets(): void {
  const seenSlugs = new Set<string>();

  for (const post of posts) {
    if (!SLUG_RE.test(post.slug)) fail(`slug 不合法（须 a-z0-9 与连字符）：${post.slug}`);
    if (seenSlugs.has(post.slug)) fail(`slug 重复：${post.slug}`);
    seenSlugs.add(post.slug);

    if (!DATE_RE.test(post.date)) fail(`${post.slug} 的 date 不是 YYYY-MM-DD：${post.date}`);
    if (post.updated !== undefined) {
      if (!DATE_RE.test(post.updated)) fail(`${post.slug} 的 updated 不是 YYYY-MM-DD：${post.updated}`);
      if (post.updated < post.date) fail(`${post.slug} 的 updated 早于 date：${post.updated} < ${post.date}`);
    }

    for (const locale of BLOG_LOCALES) {
      const edition = post.locales[locale];
      if (!edition) fail(`${post.slug} 缺少 ${locale} 版本（首版要求中英都有）`);
      if (!edition.title.trim()) fail(`${post.slug}/${locale} 的 title 为空`);
      if (!edition.description.trim()) fail(`${post.slug}/${locale} 的 description 为空`);
      if (edition.description.length > 160) {
        fail(`${post.slug}/${locale} 的 description 超 160 字符：${edition.description.length}`);
      }
      if (edition.tags.length === 0) fail(`${post.slug}/${locale} 没有 tags`);

      const bodyFile = path.join(bodiesDir, edition.body);
      if (!existsSync(bodyFile)) fail(`缺少正文：${path.relative(root, bodyFile)}`);
      const body = readFileSync(bodyFile, "utf8");

      // 源文只允许 ###，出现 ## 就是作者笔误（提升后会出现与 H1 打架的层级）。
      if (/^## /m.test(body)) fail(`${path.relative(root, bodyFile)} 含 ## 标题，源文只允许 ###`);

      const referenced = bodyImageFiles(body);
      const declared = edition.images.map((image) => image.file);
      if (referenced.length !== declared.length) {
        fail(
          `${post.slug}/${locale} 的图片数量不符：正文 ${referenced.length} 张、注册表 ${declared.length} 张`,
        );
      }
      const referencedSet = new Set(referenced);
      const missing = declared.filter((file) => !referencedSet.has(file));
      const undeclared = [...referencedSet].filter((file) => !declared.includes(file));
      if (missing.length > 0) fail(`${post.slug}/${locale} 注册表里的图没在正文出现：${missing.join(", ")}`);
      if (undeclared.length > 0) fail(`${post.slug}/${locale} 正文用了没登记的图：${undeclared.join(", ")}`);

      // 语言与文件名绑定：英文图必须带 -en，中文图必须不带。
      // 只校验「集合相等」防不住「英文 edition 又指回中文图」这类回退，
      // 那条路径的集合仍然相等、文件也存在，构建会静默通过。
      for (const file of declared) {
        const isEnglishAsset = file.endsWith("-en.png");
        if (locale === "en" && !isEnglishAsset) {
          fail(`${post.slug}/en 的 ${file} 不是英文版（basename 须以 -en.png 结尾）`);
        }
        if (locale !== "en" && isEnglishAsset) {
          fail(`${post.slug}/${locale} 的 ${file} 是英文版（非英文 edition 不得引用 -en.png）`);
        }
      }

      for (const image of edition.images) {
        if (!(image.width > 0) || !(image.height > 0)) {
          fail(`${post.slug}/${locale} 的 ${image.file} 缺少有效 width/height`);
        }
        if (!image.alt.trim()) fail(`${post.slug}/${locale} 的 ${image.file} 没有 alt`);
        // 设计稿 4.3 写的是 ≤120，但它 4.7.4 自己的英文 fig1 alt 有 122 字符：
        // 文案按要求一字不改，这里放到 160（仍是屏幕阅读器一口气读完的短句）。
        if (image.alt.length > 160) fail(`${post.slug}/${locale} 的 ${image.file} alt 超 160 字符`);
        if (/^(图|图片|figure|image)\s*\d/i.test(image.alt)) {
          fail(`${post.slug}/${locale} 的 ${image.file} alt 是「图 N」式空 alt：${image.alt}`);
        }
        assertPng(path.join(mediaDir, post.slug, image.file), `正文图`);
      }
    }

    // 社交预览图必须已提交进仓库：CI 镜像常缺中文字体，现场渲染会出方框。
    for (const locale of BLOG_LOCALES) {
      if (post.locales[locale]) assertPng(path.join(ogDir, `blog-${post.slug}-${locale}.png`), "文章 OG 图");
    }
  }

  for (const locale of BLOG_LOCALES) {
    assertPng(path.join(ogDir, `blog-${locale}.png`), "列表页 OG 图");
  }
}
