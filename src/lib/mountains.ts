import { mountainRecords } from "@/data/mountains";
import { provinceMap, provinceRecords } from "@/data/provinces";
import { getMountainCoverImage } from "@/lib/mountain-research";
import { MountainRecord } from "@/lib/types";

export const allMountains = mountainRecords
  .map((mountain) => ({
    ...mountain,
    coverImage: getMountainCoverImage(mountain.id),
  }))
  .sort((a, b) => b.heat - a.heat);
export const allProvinces = [...provinceRecords];

export const difficultyMeta = {
  1: { label: "轻松", copy: "适合初次山行与景区游览" },
  2: { label: "轻徒步", copy: "有一定步行量，但整体门槛较低" },
  3: { label: "进阶", copy: "需要体能准备，适合周末深度山行" },
  4: { label: "挑战", copy: "路线更长或海拔更高，需要充分准备" },
  5: { label: "硬核", copy: "高海拔或技术要求明显，偏远征型" },
} as const;

export function getAllMountains() {
  return allMountains;
}

export function getAllProvinces() {
  return allProvinces;
}

export function getMountainById(id: string) {
  return allMountains.find((mountain) => mountain.id === id);
}

export function getProvinceBySlug(slug: string) {
  return provinceMap.get(slug);
}

export function getMountainsByProvince(slug: string) {
  return allMountains.filter((mountain) => mountain.provinceSlug === slug);
}

export function getFeaturedMountains(limit = 6) {
  return allMountains.slice(0, limit);
}

export function getProvinceCoverageCount() {
  return new Set(allMountains.map((mountain) => mountain.provinceSlug)).size;
}

export function getTopProvinceMountains(limit = 5) {
  return allProvinces
    .map((province) => ({
      province,
      count: getMountainsByProvince(province.slug).length,
    }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getRelatedMountains(target: MountainRecord, limit = 3) {
  return allMountains
    .filter((mountain) => mountain.id !== target.id)
    .map((mountain) => {
      const sameProvince = mountain.provinceSlug === target.provinceSlug ? 2 : 0;
      const sharedSystems = mountain.systems.filter((system) =>
        target.systems.includes(system),
      ).length;
      const sharedTags = mountain.tags.filter((tag) =>
        target.tags.includes(tag),
      ).length;

      return {
        mountain,
        score: sameProvince + sharedSystems * 2 + sharedTags,
      };
    })
    .sort((a, b) => b.score - a.score || b.mountain.heat - a.mountain.heat)
    .slice(0, limit)
    .map((entry) => entry.mountain);
}

export function formatElevation(elevationM: number) {
  return `${elevationM.toLocaleString("zh-CN")} m`;
}

export function formatDifficulty(level: MountainRecord["difficulty"]) {
  return difficultyMeta[level].label;
}
