import { mountainSupplementMap } from "@/data/mountain-supplement";
import { MountainRecord } from "@/lib/types";

const seasonMonthMap: Record<string, string> = {
  春: "4-5月",
  夏: "6-8月",
  秋: "9-11月",
  冬: "12-2月",
};

function joinSeasonMonths(seasons: string[]) {
  return seasons
    .map((season) => seasonMonthMap[season])
    .filter(Boolean)
    .join("、");
}

function buildDefaultAddress(mountain: MountainRecord) {
  return `${mountain.provinceName}${mountain.city}${mountain.name}景区`;
}

function buildDefaultIntro(mountain: MountainRecord) {
  const systems = getMountainSystemsDisplay(mountain).join("、");
  const tags = mountain.tags.slice(0, 3).join("、");
  const address = getMountainAddress(mountain);

  return `${mountain.name}位于${address}，海拔约${mountain.elevationM.toLocaleString(
    "zh-CN",
  )}米，是${systems || "中国名山体系"}里辨识度很高的一座名山，以${tags}等景观意象最容易让人记住。${mountain.summary}${mountain.description}`;
}

export function getMountainLocation(mountain: MountainRecord) {
  return mountainSupplementMap[mountain.id]?.location ?? `${mountain.provinceName} · ${mountain.city}`;
}

export function getMountainAddress(mountain: MountainRecord) {
  return mountainSupplementMap[mountain.id]?.address ?? buildDefaultAddress(mountain);
}

export function getMountainTicketPrice(mountain: MountainRecord) {
  return (
    mountainSupplementMap[mountain.id]?.ticketPrice ??
    "以景区实时公示为准"
  );
}

export function getMountainSystemsDisplay(mountain: MountainRecord) {
  return mountainSupplementMap[mountain.id]?.systems ?? mountain.systems.slice(0, 2);
}

export function getMountainBestMonths(mountain: MountainRecord) {
  return joinSeasonMonths(mountain.bestSeasons);
}

export function getMountainIntro(mountain: MountainRecord) {
  return mountainSupplementMap[mountain.id]?.intro ?? buildDefaultIntro(mountain);
}
