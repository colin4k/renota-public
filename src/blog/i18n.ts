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
  /** 列表页 <title> 的冒号后半段（不含站名）。与 H1 刻意不同：<title> 要吃关键词。 */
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
}

export const blogUi: Record<BlogLocale, BlogUi> = {
  en: {
    navLabel: "Blog",
    listTitle: "Notes on knowledge management",
    listSeoTitle: "notes on knowledge bases and knowledge management",
    listDescription:
      "Essays on knowledge base and knowledge management: how to keep, question and delete what you save in the AI era. Chinese original with an English edition.",
    listLede:
      "Long reads on knowledge bases, knowledge management and second brains. Saving is the easy part — being able to ask is the point.",
    readMore: "Read the article",
    crumbBlog: "Blog",
    keywords: ["knowledge base", "knowledge management", "personal knowledge management", "second brain"],
    section: "Knowledge management",
  },
  "zh-CN": {
    navLabel: "博客",
    listTitle: "知识管理笔记",
    listSeoTitle: "知识库与知识管理笔记",
    listDescription: "Renota 的知识库与知识管理专栏：AI 时代怎么存、怎么问、怎么删。中文原创，附英文版。",
    listLede: "关于知识库、知识管理与第二大脑的长文。存下来只是开始，能问出来才算数。",
    readMore: "阅读全文",
    crumbBlog: "博客",
    keywords: ["知识库", "知识管理", "第二大脑", "个人信息管理"],
    section: "知识管理",
  },
};

/** 按语言取博客文案。 */
export function blogText(locale: BlogLocale): BlogUi {
  return blogUi[locale];
}
