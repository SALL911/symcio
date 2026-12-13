import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildWebArticle } from "./narrative.mjs";

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(moduleDir, "..", "..", "..");
const outputFile = path.join(repoRoot, "src", "brandos", "generated-news.json");

export async function syncWebArticle(issue) {
  const article = buildWebArticle(issue);
  let entries = [];
  try {
    entries = JSON.parse(await readFile(outputFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const existing = entries.findIndex((entry) => entry.slug === article.slug);
  if (existing >= 0) entries[existing] = article;
  else entries.push(article);
  entries.sort((a, b) => a.publishedAt < b.publishedAt ? 1 : -1);
  await writeFile(outputFile, `${JSON.stringify(entries, null, 2)}\n`);

  return { article, outputFile, existing: existing >= 0 };
}

export function publishGeneratedArticle({ push = false } = {}) {
  if (!push) return { pushed: false };
  execFileSync("git", ["add", "src/brandos/generated-news.json"], { cwd: repoRoot, stdio: "inherit" });
  try {
    execFileSync("git", ["diff", "--cached", "--quiet"], { cwd: repoRoot, stdio: "ignore" });
  } catch {
    execFileSync("git", ["-c", "user.name=Symcio Automation", "-c", "user.email=automation@symcio.tw",
      "commit", "-m", "feat(news): publish generated Symcio insight"], { cwd: repoRoot, stdio: "inherit" });
    execFileSync("git", ["push", "origin", "HEAD:main"], { cwd: repoRoot, stdio: "inherit" });
  }
  return { pushed: true };
}

async function main() {
  const file = process.argv[2];
  if (!file) throw new Error("請指定期數檔，例如 issues/2026-12-15.json");
  const issue = JSON.parse(await readFile(file, "utf8"));
  if (issue.status !== "ready") throw new Error("期數檔 status 必須為 ready 才能發布到網站");
  const result = await syncWebArticle(issue);
  const pushed = publishGeneratedArticle({ push: String(process.env.PUSH_TO_GITHUB).toLowerCase() === "true" });
  console.log(`網站文章已生成：/news/${result.article.slug}${pushed.pushed ? "（已提交；等待推送與部署）" : ""}`);
}

if (process.argv[1]?.endsWith("sync-web.mjs")) {
  main().catch((error) => {
    console.error(error.message || error);
    process.exit(1);
  });
}
