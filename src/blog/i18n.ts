// 博客自己的界面文案：只有中英两语，放在这里而不是往 10 份 Content 字典里塞。
//
// 为什么不进 src/i18n/*.ts：`Content` 是全站十语言的闭合结构，一加字段就得在 10 个文件里
// 同时补齐（AGENTS.md「文案必须十语言同步」）。博客只有中英，塞进去会逼着 8 门语言伪造译文，
// 也会长出 80 个无正文的空页面。所以博客的文案是博客自己的，边界就在这个文件。

import type { BlogLocale } from "./paths.js";

export interface BlogUi {
  /** 导航项文字，也用作详情页面包屑的一节。 */
  navLabel: string;
  /** 列表页 H1。 */
  listTitle: string;
  /** 列表页 <title> 主体；不含站名时由 layout 补 ` · Renota`。与 H1 刻意不同：<title> 要吃关键词。 */
  listSeoTitle: string;
  /** 列表页 meta description / og:description。 */
  listDescription: string;
  /** 列表页副标题。 */
  listLede: string;
  /** 列表条目末尾的行动文字，后面由模板补一个 → 箭头。 */
  readMore: string;
  /** 详情页面包屑末节的兜底文字（正常情况用文章标题）。 */
  crumbBlog: string;
  /** 列表页 JSON-LD 与 <meta keywords> 的关键词落点。 */
  keywords: readonly string[];
  /** 详情页 JSON-LD 的 articleSection。 */
  section: string;
  /** 首页产品卡下方的导语，把首页读者引到首篇长文（href 由 pages.ts 按 locale 计算）。 */
  homeGuide: { before: string; link: string; after: string };
  /** /chrome/ 与 /zotero/ 页正文的内链导语（link 落点为 /blog/ai-era-knowledge-trap/）。 */
  productGuide: {
    chrome: { before: string; link: string; after: string };
    zotero: { before: string; link: string; after: string };
  };
}

export const blogUi: Record<BlogLocale, BlogUi> = {
  en: {
    navLabel: "Blog",
    listTitle: "Notes on knowledge management",
    listSeoTitle: "Personal Knowledge Management Blog",
    listDescription:
      "Essays on personal knowledge management and building a personal knowledge base: how to keep, question and delete what you save in the AI era.",
    listLede:
      "Long reads on knowledge bases, knowledge management and second brains. Saving is the easy part — being able to ask is the point.",
    readMore: "Read the article",
    crumbBlog: "Blog",
    keywords: ["knowledge base", "knowledge management", "personal knowledge management", "second brain"],
    section: "Knowledge management",
    homeGuide: {
      before: "Not sure what to do with everything you save? Read ",
      link: "building a personal knowledge base",
      after: " — a long read on why a knowledge base should be something you can ask.",
    },
    productGuide: {
      chrome: {
        before: "For the longer argument, read ",
        link: "building a personal knowledge base",
        after: ".",
      },
      zotero: {
        before: "See how ",
        link: "turning highlights into a knowledge base",
        after: " works in practice.",
      },
    },
  },
  "zh-CN": {
    navLabel: "博客",
    listTitle: "知识管理笔记",
    listSeoTitle: "个人知识管理与知识库笔记 · 睿记 Renota 博客",
    listDescription: "Renota 的知识库与知识管理专栏：AI 时代怎么存、怎么问、怎么删。中文原创，附英文版。",
    listLede: "关于知识库、知识管理与第二大脑的长文。存下来只是开始，能问出来才算数。",
    readMore: "阅读全文",
    crumbBlog: "博客",
    keywords: ["知识库", "知识管理", "第二大脑", "个人信息管理"],
    section: "知识管理",
    homeGuide: {
      before: "存了很多却用不起来？读一读",
      link: "搭建个人知识库",
      after: "——一篇关于为什么知识库应该能问出来的长文。",
    },
    productGuide: {
      chrome: {
        before: "更完整的来龙去脉见",
        link: "搭建个人知识库",
        after: "。",
      },
      zotero: {
        before: "再看看",
        link: "把高亮变成知识库",
        after: "是怎么做到的。",
      },
    },
  },
};

/** 按语言取博客文案。 */
export function blogText(locale: BlogLocale): BlogUi {
  return blogUi[locale];
}
