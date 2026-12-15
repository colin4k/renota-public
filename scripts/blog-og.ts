// 生成博客社交预览图到 public/og/：每个语言 1 张列表 OG + 每篇已发布文章 × 每语 1 张。
// 产物提交进仓库（CI 镜像可能缺中文字体），文案改动后手动重跑 npm run og:blog。

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { Resvg } from "@resvg/resvg-js";

import { BLOG_LOCALES } from "../src/blog/paths.js";
import { blogText } from "../src/blog/i18n.js";
import { publishedPosts } from "../src/blog/posts.js";
import { content } from "../src/i18n/index.js";
import { renderOgSvg } from "../src/og.js";

const root = path.resolve(import.meta.dirname, "..");
const ogDir = path.join(root, "public/og");

async function main(): Promise<void> {
  await mkdir(ogDir, { recursive: true });
  const written: string[] = [];

  async function emit(file: string, title: string, subtitle: string, locale: (typeof BLOG_LOCALES)[number]): Promise<void> {
    const svg = renderOgSvg({ title, subtitle, brand: content(locale).siteName, locale });
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
    await writeFile(path.join(ogDir, file), png);
    written.push(file);
  }

  for (const locale of BLOG_LOCALES) {
    const ui = blogText(locale);
    await emit(`blog-${locale}.png`, ui.listTitle, ui.listDescription, locale);
  }

  for (const post of publishedPosts()) {
    for (const locale of BLOG_LOCALES) {
      const edition = post.locales[locale];
      if (!edition) continue;
      await emit(`blog-${post.slug}-${locale}.png`, edition.title, edition.description, locale);
    }
  }

  console.log(`已生成 ${written.length} 张博客 OG 图：`);
  for (const file of written) console.log(`  public/og/${file}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
