import mountainResearchData from "@/data/mountain-research.json";

export type ResearchSource = {
  title: string;
  url?: string;
  snippet?: string;
};

export type ImageSource = {
  title: string;
  pageUrl?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
};

export type MountainResearchRecord = {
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
  overviewSource?: ResearchSource;
  routeSource?: ResearchSource;
  imageSource?: ImageSource;
  imagePath?: string;
  overviewCandidates?: ResearchSource[];
  routeCandidates?: ResearchSource[];
};

export type MountainReferenceLink = {
  label: string;
  title: string;
  url: string;
  snippet?: string;
};

const researchRecords = mountainResearchData as MountainResearchRecord[];

const researchMap = new Map(
  researchRecords.map((record) => [record.id, record] as const),
);

function normalizePublicImagePath(imagePath?: string) {
  const fileName = imagePath?.split(/[\\/]/).pop();

  if (!fileName) {
    return "/images/mountain-placeholder.svg";
  }

  return `/images/mountains/${fileName}`;
}

export function getMountainResearchById(id: string) {
  return researchMap.get(id);
}

export function getMountainCoverImage(id: string) {
  return normalizePublicImagePath(researchMap.get(id)?.imagePath);
}

export function getMountainReferenceLinks(id: string): MountainReferenceLink[] {
  const record = researchMap.get(id);

  if (!record) {
    return [];
  }

  const links: MountainReferenceLink[] = [];
  const seen = new Set<string>();

  const pushLink = (
    label: string,
    title: string | undefined,
    url: string | undefined,
    snippet?: string,
  ) => {
    if (!title || !url || seen.has(url)) {
      return;
    }

    seen.add(url);
    links.push({ label, title, url, snippet });
  };

  pushLink(
    "概况资料",
    record.overviewSource?.title,
    record.overviewSource?.url,
    record.overviewSource?.snippet,
  );
  pushLink(
    "路线资料",
    record.routeSource?.title,
    record.routeSource?.url,
    record.routeSource?.snippet,
  );
  pushLink(
    "图片线索",
    record.imageSource?.title,
    record.imageSource?.pageUrl ?? record.imageSource?.imageUrl,
    record.imageSource?.imageUrl,
  );

  for (const item of record.overviewCandidates ?? []) {
    pushLink("延伸阅读", item.title, item.url, item.snippet);
  }

  for (const item of record.routeCandidates ?? []) {
    pushLink("路线延伸", item.title, item.url, item.snippet);
  }

  return links.slice(0, 6);
}
