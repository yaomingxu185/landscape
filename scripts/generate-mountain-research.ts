import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import * as cheerio from "cheerio";
import {
  Document,
  ExternalHyperlink,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  TextRun,
} from "docx";

import { mountainRecords } from "../src/data/mountains";

type SearchResult = {
  title: string;
  url: string;
  snippet: string;
};

type ImageResult = {
  title: string;
  pageUrl: string;
  imageUrl: string;
  thumbnailUrl?: string;
};

type ResearchEntry = {
  id: string;
  name: string;
  provinceName: string;
  city: string;
  elevationM: number;
  difficulty: number;
  bestSeasons: string[];
  tags: string[];
  systems: string[];
  summary: string;
  description: string;
  route: string;
  overviewSource?: SearchResult;
  routeSource?: SearchResult;
  imageSource?: ImageResult;
  imagePath?: string;
  overviewCandidates: SearchResult[];
  routeCandidates: SearchResult[];
};

const OUTPUT_DIR = path.resolve("docs", "research");
const IMAGE_DIR = path.join(OUTPUT_DIR, "images");
const JSON_PATH = path.join(OUTPUT_DIR, "mountain-research.json");
const MARKDOWN_PATH = path.join(OUTPUT_DIR, "山川志-中国50名山资料册.md");
const DOCX_PATH = path.join(OUTPUT_DIR, "山川志-中国50名山资料册.docx");

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const OVERVIEW_PATTERNS = [
  /gov\.cn/i,
  /景区/i,
  /风景名胜区/i,
  /官方网站/i,
  /管理委员会/i,
  /文旅/i,
  /百科/i,
  /trip\.com|携程|马蜂窝|去哪儿/i,
  /知乎/i,
];

const ROUTE_PATTERNS = [
  /路线/i,
  /攻略/i,
  /徒步/i,
  /一日游/i,
  /两日/i,
  /登山/i,
  /游玩/i,
  /怎么安排/i,
];

const GUIDE_QUERY_OVERRIDES: Record<string, string> = {
  everest: "珠穆朗玛峰 大本营 路线 攻略",
  namjagbarwa: "南迦巴瓦峰 观景 路线 攻略",
  "muztagh-ata": "慕士塔格峰 观景 路线 攻略",
  "tomur-peak": "托木尔峰 观景 徒步 攻略",
  gangrenboqi: "冈仁波齐 转山 路线 攻略",
};

const OVERVIEW_QUERY_OVERRIDES: Record<string, string> = {
  everest: "珠穆朗玛峰 景点 介绍",
  namjagbarwa: "南迦巴瓦峰 介绍 景点",
  gangrenboqi: "冈仁波齐 介绍 神山",
  shishapangma: "希夏邦马峰 介绍",
  "muztagh-ata": "慕士塔格峰 介绍 观景",
  "tomur-peak": "托木尔峰 介绍 天山",
};

const NEGATIVE_PATTERNS = [
  /白花蛇草水/i,
  /股吧|股票|基金/i,
  /招聘|求职/i,
  /学校|医院|公司/i,
  /小说|电影|电视剧/i,
  /视频素材|免抠|壁纸|头像/i,
  /法治政府|工作年度|年报|报表|报告/i,
  /公告|通知|公示|政策|免门票|优惠政策/i,
];

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, timeoutMs = 20000, retries = 2) {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        headers: {
          "user-agent": USER_AGENT,
          "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
        },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      return response;
    } catch (error) {
      clearTimeout(timeout);
      lastError = error;
      await sleep(600 * (attempt + 1));
    }
  }

  throw lastError;
}

function cleanText(value: string) {
  return value.replace(/\s+/g, " ").replace(/[·•]+/g, " · ").trim();
}

function buildNameTerms(name: string) {
  const terms = new Set<string>([name]);
  const withoutYue = name.replace(/^(东岳|西岳|南岳|北岳|中岳)/, "");
  if (withoutYue !== name) {
    terms.add(withoutYue);
  }
  if (name.endsWith("山") || name.endsWith("峰")) {
    terms.add(name.slice(0, -1));
  }
  return [...terms].filter((term) => term.length >= 2);
}

function decodeBingUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname !== "www.bing.com") {
      return url;
    }

    const wrapped = parsed.searchParams.get("u");

    if (!wrapped) {
      return url;
    }

    if (wrapped.startsWith("http")) {
      return wrapped;
    }

    if (wrapped.startsWith("a1")) {
      const base64 = wrapped.slice(2);
      const normalized = base64.padEnd(
        base64.length + ((4 - (base64.length % 4)) % 4),
        "=",
      );

      return Buffer.from(normalized, "base64").toString("utf-8");
    }

    return url;
  } catch {
    return url;
  }
}

function dedupeResults(results: SearchResult[]) {
  const seen = new Set<string>();
  return results.filter((result) => {
    if (seen.has(result.url)) {
      return false;
    }
    seen.add(result.url);
    return true;
  });
}

function dedupeImages(results: ImageResult[]) {
  const seen = new Set<string>();
  return results.filter((result) => {
    if (seen.has(result.imageUrl)) {
      return false;
    }
    seen.add(result.imageUrl);
    return true;
  });
}

async function searchBing(query: string) {
  const url = new URL("https://www.bing.com/search");
  url.search = new URLSearchParams({
    q: query,
    setlang: "zh-Hans",
  }).toString();

  const response = await fetchWithRetry(url.toString());

  if (!response.ok) {
    return [] as SearchResult[];
  }

  const html = await response.text();
  const $ = cheerio.load(html);
  const results: SearchResult[] = [];

  $("li.b_algo").each((_, element) => {
    const anchor = $(element).find("h2 a").first();
    const href = anchor.attr("href");
    const title = cleanText(anchor.text());
    const snippet = cleanText($(element).find(".b_caption p").first().text());

    if (!href || !title) {
      return;
    }

    results.push({
      title,
      url: decodeBingUrl(href),
      snippet,
    });
  });

  return dedupeResults(results);
}

async function searchBingImages(query: string) {
  const url = new URL("https://www.bing.com/images/search");
  url.search = new URLSearchParams({
    q: query,
    setlang: "zh-Hans",
  }).toString();

  const response = await fetchWithRetry(url.toString());

  if (!response.ok) {
    return [] as ImageResult[];
  }

  const html = await response.text();
  const $ = cheerio.load(html);
  const results: ImageResult[] = [];

  $("a.iusc").each((_, element) => {
    const raw = $(element).attr("m");
    const title = cleanText($(element).attr("aria-label") ?? "");

    if (!raw) {
      return;
    }

    try {
      const payload = JSON.parse(raw) as {
        murl?: string;
        turl?: string;
        purl?: string;
      };

      if (!payload.murl || !payload.purl) {
        return;
      }

      results.push({
        title,
        pageUrl: payload.purl,
        imageUrl: payload.murl,
        thumbnailUrl: payload.turl,
      });
    } catch {
      return;
    }
  });

  return dedupeImages(results);
}

function scoreResult(
  result: SearchResult,
  patterns: RegExp[],
  mountainName: string,
) {
  const text = `${result.title} ${result.url} ${result.snippet}`;
  let score = 0;
  const nameTerms = buildNameTerms(mountainName);

  for (const pattern of patterns) {
    if (pattern.test(text)) {
      score += 4;
    }
  }

  for (const term of nameTerms) {
    if (text.includes(term)) {
      score += 4;
    }
  }

  if (/风景区|景区|景点|名胜|国家公园|自然保护区|旅游区/i.test(text)) {
    score += 3;
  }

  for (const pattern of NEGATIVE_PATTERNS) {
    if (pattern.test(text)) {
      score -= 8;
    }
  }

  if (/zhihu\.com/i.test(result.url)) score += 1;
  if (/trip\.com|ctrip\.com|mafengwo|qunar/i.test(result.url)) score += 2;
  if (/baike|百科/i.test(text)) score += 2;
  if (result.snippet.length > 24) score += 1;

  return score;
}

function rankResults(
  results: SearchResult[],
  patterns: RegExp[],
  mountainName: string,
) {
  return [...results]
    .map((result) => ({
      result,
      score: scoreResult(result, patterns, mountainName),
    }))
    .sort((left, right) => right.score - left.score)
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.result);
}

function pickBestResult(
  results: SearchResult[],
  patterns: RegExp[],
  mountainName: string,
) {
  return rankResults(results, patterns, mountainName)[0];
}

function pickBestImage(results: ImageResult[]) {
  const preferred = results.find((result) =>
    /(gov\.cn|景区|风景|文旅|trip\.com|携程|摄影)/i.test(
      `${result.title} ${result.pageUrl} ${result.imageUrl}`,
    ),
  );

  return preferred ?? results[0];
}

function getImageExtension(imageUrl: string) {
  try {
    const pathname = new URL(imageUrl).pathname.toLowerCase();

    if (pathname.endsWith(".png")) return ".png";
    if (pathname.endsWith(".webp")) return ".webp";
    if (pathname.endsWith(".jpeg")) return ".jpeg";
    if (pathname.endsWith(".jpg")) return ".jpg";
  } catch {
    return ".jpg";
  }

  return ".jpg";
}

async function downloadImage(result: ImageResult, targetBaseName: string) {
  const candidates = [result.imageUrl, result.thumbnailUrl].filter(Boolean) as string[];

  for (const candidate of candidates) {
    try {
      const response = await fetchWithRetry(candidate, 20000, 1);

      if (!response.ok) {
        continue;
      }

      const extension = getImageExtension(candidate);
      const targetPath = path.join(IMAGE_DIR, `${targetBaseName}${extension}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      await writeFile(targetPath, buffer);
      return targetPath;
    } catch {
      continue;
    }
  }

  return undefined;
}

function buildMarkdown(entries: ResearchEntry[]) {
  const lines = [
    "# 山川志：中国 50 名山资料册",
    "",
    `生成时间：${new Date().toLocaleString("zh-CN")}`,
    "",
    "说明：本资料册基于站内静态数据与联网检索结果整理，重点补充景点概览、常见游览路线和图片素材。图片与网页链接仅作内部研究和选题参考，正式对外使用前仍需逐一核验版权与信息时效。",
    "",
  ];

  for (const entry of entries) {
    const topOverviewResults = rankResults(
      entry.overviewCandidates,
      OVERVIEW_PATTERNS,
      entry.name,
    ).slice(0, 2);
    const topRouteResults = rankResults(
      entry.routeCandidates,
      ROUTE_PATTERNS,
      entry.name,
    ).slice(0, 2);

    lines.push(`## ${entry.name}`);
    lines.push("");
    lines.push(
      `- 基础信息：${entry.provinceName} · ${entry.city} · 海拔 ${entry.elevationM}m · 难度 ${entry.difficulty}`,
    );
    lines.push(`- 推荐季节：${entry.bestSeasons.join(" / ")}`);
    lines.push(`- 标签：${entry.tags.join(" / ")}`);
    lines.push(`- 名山体系：${entry.systems.join(" / ")}`);
    lines.push(`- 站内概览：${entry.summary}`);
    lines.push(`- 深入介绍：${entry.description}`);
    lines.push(`- 常见路线：${entry.route}`);

    if (entry.overviewSource?.snippet) {
      lines.push(`- 在线概览摘录：${entry.overviewSource.snippet}`);
    }

    if (entry.routeSource?.snippet) {
      lines.push(`- 在线路线摘录：${entry.routeSource.snippet}`);
    }

    if (entry.imagePath) {
      lines.push(`- 图片文件：${path.relative(OUTPUT_DIR, entry.imagePath)}`);
    }

    lines.push("- 参考链接：");

    for (const result of topOverviewResults) {
      lines.push(`  - 概览：${result.title} - ${result.url}`);
    }

    for (const result of topRouteResults) {
      lines.push(`  - 路线：${result.title} - ${result.url}`);
    }

    if (entry.imageSource?.pageUrl) {
      lines.push(`  - 图片来源页：${entry.imageSource.pageUrl}`);
    }

    lines.push("");
  }

  return lines.join("\n");
}

async function generateDocx(entries: ResearchEntry[]) {
  const children: Paragraph[] = [
    new Paragraph({
      text: "山川志：中国 50 名山资料册",
      heading: HeadingLevel.TITLE,
    }),
    new Paragraph({
      children: [new TextRun(`生成时间：${new Date().toLocaleString("zh-CN")}`)],
      spacing: { after: 180 },
    }),
    new Paragraph({
      children: [
        new TextRun(
          "说明：本资料册整合了站内基础数据与联网检索结果，重点补充景点概览、常见游览路线和图片素材。所有外部链接仅作研究参考，正式发布前需手动复核。",
        ),
      ],
      spacing: { after: 300 },
    }),
  ];

  for (const [index, entry] of entries.entries()) {
    const topOverviewResults = rankResults(
      entry.overviewCandidates,
      OVERVIEW_PATTERNS,
      entry.name,
    ).slice(0, 2);
    const topRouteResults = rankResults(
      entry.routeCandidates,
      ROUTE_PATTERNS,
      entry.name,
    ).slice(0, 2);

    children.push(
      new Paragraph({
        text: entry.name,
        heading: HeadingLevel.HEADING_1,
        pageBreakBefore: index > 0,
      }),
    );

    if (entry.imagePath) {
      const data = await readFile(entry.imagePath);
      children.push(
        new Paragraph({
          children: [
            new ImageRun({
              data,
              transformation: { width: 520, height: 320 },
            }),
          ],
          spacing: { after: 220 },
        }),
      );
    }

    const detailLines = [
      `基础信息：${entry.provinceName} · ${entry.city} · 海拔 ${entry.elevationM}m · 难度 ${entry.difficulty}`,
      `推荐季节：${entry.bestSeasons.join(" / ")}`,
      `标签：${entry.tags.join(" / ")}`,
      `名山体系：${entry.systems.join(" / ")}`,
      `站内概览：${entry.summary}`,
      `深入介绍：${entry.description}`,
      `常见路线：${entry.route}`,
    ];

    if (entry.overviewSource?.snippet) {
      detailLines.push(`在线概览摘录：${entry.overviewSource.snippet}`);
    }

    if (entry.routeSource?.snippet) {
      detailLines.push(`在线路线摘录：${entry.routeSource.snippet}`);
    }

    for (const line of detailLines) {
      children.push(
        new Paragraph({
          children: [new TextRun(line)],
          spacing: { after: 120 },
        }),
      );
    }

    children.push(
      new Paragraph({
        text: "参考链接",
        heading: HeadingLevel.HEADING_2,
      }),
    );

    for (const result of [...topOverviewResults, ...topRouteResults]) {
      children.push(
        new Paragraph({
          children: [
            new ExternalHyperlink({
              children: [
                new TextRun({
                  text: `${result.title}：${result.url}`,
                  style: "Hyperlink",
                }),
              ],
              link: result.url,
            }),
          ],
        }),
      );
    }

    if (entry.imageSource?.pageUrl) {
      children.push(
        new Paragraph({
          children: [
            new ExternalHyperlink({
              children: [
                new TextRun({
                  text: `图片来源页：${entry.imageSource.pageUrl}`,
                  style: "Hyperlink",
                }),
              ],
              link: entry.imageSource.pageUrl,
            }),
          ],
        }),
      );
    }
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const buffer = await Packer.toBuffer(doc);
  await writeFile(DOCX_PATH, buffer);
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await mkdir(IMAGE_DIR, { recursive: true });

  const entries: ResearchEntry[] = [];

  for (const mountain of mountainRecords) {
    const overviewQuery =
      OVERVIEW_QUERY_OVERRIDES[mountain.id] ??
      `${mountain.name} 风景区 介绍 景点`;
    const routeQuery =
      GUIDE_QUERY_OVERRIDES[mountain.id] ??
      `${mountain.name} 风景区 游览路线 攻略 徒步`;
    const imageQuery = `${mountain.name} 风景`;

    let overviewCandidates: SearchResult[] = [];
    let routeCandidates: SearchResult[] = [];
    let imageCandidates: ImageResult[] = [];

    try {
      overviewCandidates = await searchBing(overviewQuery);
    } catch {
      overviewCandidates = [];
    }

    await sleep(250);

    try {
      routeCandidates = await searchBing(routeQuery);
    } catch {
      routeCandidates = [];
    }

    await sleep(250);

    try {
      imageCandidates = await searchBingImages(imageQuery);
    } catch {
      imageCandidates = [];
    }

    const overviewSource = pickBestResult(
      overviewCandidates,
      OVERVIEW_PATTERNS,
      mountain.name,
    );
    const routeSource = pickBestResult(
      routeCandidates,
      ROUTE_PATTERNS,
      mountain.name,
    );
    const imageSource = pickBestImage(imageCandidates);
    const imagePath = imageSource
      ? await downloadImage(imageSource, mountain.id)
      : undefined;

    entries.push({
      id: mountain.id,
      name: mountain.name,
      provinceName: mountain.provinceName,
      city: mountain.city,
      elevationM: mountain.elevationM,
      difficulty: mountain.difficulty,
      bestSeasons: mountain.bestSeasons,
      tags: mountain.tags,
      systems: mountain.systems,
      summary: mountain.summary,
      description: mountain.description,
      route: mountain.route,
      overviewSource,
      routeSource,
      imageSource,
      imagePath,
      overviewCandidates,
      routeCandidates,
    });

    console.log(`researched: ${mountain.name}`);
    await sleep(300);
  }

  await writeFile(JSON_PATH, JSON.stringify(entries, null, 2), "utf-8");
  await writeFile(MARKDOWN_PATH, buildMarkdown(entries), "utf-8");
  await generateDocx(entries);

  console.log(`saved json: ${JSON_PATH}`);
  console.log(`saved md: ${MARKDOWN_PATH}`);
  console.log(`saved docx: ${DOCX_PATH}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
