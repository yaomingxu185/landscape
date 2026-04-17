"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState } from "react";

import { MountainCard } from "@/components/mountains/mountain-card";
import { useMountainStatuses } from "@/hooks/use-mountain-status";
import { difficultyMeta, formatElevation } from "@/lib/mountains";
import { MountainRecord, ProvinceRecord } from "@/lib/types";

const ChinaMapCanvas = dynamic(
  () =>
    import("@/components/map/china-map-canvas").then(
      (module) => module.ChinaMapCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel flex aspect-[1.18/1] items-center justify-center text-sm text-white/40">
        正在加载省份地图…
      </div>
    ),
  },
);

type ProvinceExplorerProps = {
  province: ProvinceRecord;
  mountains: MountainRecord[];
  allMountains: MountainRecord[];
};

type SortMode = "heat" | "elevation" | "difficulty";
type ElevationMode = "all" | "0-1500" | "1500-3000" | "3000+";
type DifficultyMode = "all" | "1" | "2" | "3" | "4" | "5";

export function ProvinceExplorer({
  province,
  mountains,
  allMountains,
}: ProvinceExplorerProps) {
  const router = useRouter();
  const [sortMode, setSortMode] = useState<SortMode>("heat");
  const [elevationMode, setElevationMode] = useState<ElevationMode>("all");
  const [difficultyMode, setDifficultyMode] = useState<DifficultyMode>("all");
  const [onlyVisited, setOnlyVisited] = useState(false);
  const deferredFilters = useDeferredValue({
    sortMode,
    elevationMode,
    difficultyMode,
    onlyVisited,
  });
  const { getStatus } = useMountainStatuses();

  const highestMountain = [...mountains].sort(
    (left, right) => right.elevationM - left.elevationM,
  )[0];
  const hottestMountain = [...mountains].sort(
    (left, right) => right.heat - left.heat,
  )[0];
  const toughestMountain = [...mountains].sort(
    (left, right) => right.difficulty - left.difficulty,
  )[0];

  const filteredMountains = mountains
    .filter((mountain) => {
      if (
        deferredFilters.elevationMode === "0-1500" &&
        mountain.elevationM >= 1500
      ) {
        return false;
      }

      if (
        deferredFilters.elevationMode === "1500-3000" &&
        (mountain.elevationM < 1500 || mountain.elevationM >= 3000)
      ) {
        return false;
      }

      if (
        deferredFilters.elevationMode === "3000+" &&
        mountain.elevationM < 3000
      ) {
        return false;
      }

      if (
        deferredFilters.difficultyMode !== "all" &&
        String(mountain.difficulty) !== deferredFilters.difficultyMode
      ) {
        return false;
      }

      if (deferredFilters.onlyVisited) {
        const status = getStatus(mountain.id);
        return status.visited || status.summited;
      }

      return true;
    })
    .sort((left, right) => {
      if (deferredFilters.sortMode === "elevation") {
        return right.elevationM - left.elevationM;
      }

      if (deferredFilters.sortMode === "difficulty") {
        return right.difficulty - left.difficulty;
      }

      return right.heat - left.heat;
    });

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="glass-panel overflow-hidden p-4 md:p-6">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Province Map</p>
              <h2 className="mt-3 font-display text-3xl text-white md:text-4xl">
                {province.name} 山地分布
              </h2>
            </div>
            <Link href="/explore" className="secondary-button">
              返回全国探索
            </Link>
          </div>

          <div className="aspect-[1.18/1]">
            <ChinaMapCanvas
              mountains={allMountains}
              selectedProvinceSlug={province.slug}
              className="h-full w-full"
              onMountainSelect={(mountainId) => router.push(`/mountain/${mountainId}`)}
              subdued
            />
          </div>
        </div>

        <div className="glass-panel space-y-4 p-6">
          <div className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
            <p className="section-kicker">Province Intro</p>
            <p className="mt-3 text-sm leading-8 text-white/64">
              {province.summary}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-[1.4rem] border border-white/10 bg-black/12 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/44">
                收录名山
              </p>
              <p className="mt-3 font-display text-3xl text-white">
                {mountains.length}
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-black/12 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/44">
                最高点
              </p>
              <p className="mt-3 font-display text-2xl text-white">
                {highestMountain?.name ?? "待补充"}
              </p>
              <p className="mt-1 text-sm text-white/56">
                {highestMountain ? formatElevation(highestMountain.elevationM) : ""}
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-black/12 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/44">
                热度最高
              </p>
              <p className="mt-3 font-display text-2xl text-white">
                {hottestMountain?.name ?? "待补充"}
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-black/12 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/44">
                难度上限
              </p>
              <p className="mt-3 font-display text-2xl text-white">
                {toughestMountain
                  ? difficultyMeta[toughestMountain.difficulty].label
                  : "待补充"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-panel space-y-6 p-6 md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="section-kicker">Province Filter</p>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              {province.name} 名山介绍
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-white/62 md:text-base">
              按海拔、难度和是否已打卡快速筛选当前省份的名山。卡片点击后进入单山详情页。
            </p>
          </div>
        </div>

        <div className="grid gap-3 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <select
            value={sortMode}
            onChange={(event) => setSortMode(event.target.value as SortMode)}
            className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/76 outline-none"
          >
            <option value="heat">按热度排序</option>
            <option value="elevation">按海拔排序</option>
            <option value="difficulty">按难度排序</option>
          </select>

          <select
            value={elevationMode}
            onChange={(event) =>
              setElevationMode(event.target.value as ElevationMode)
            }
            className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/76 outline-none"
          >
            <option value="all">全部海拔</option>
            <option value="0-1500">1500m 以下</option>
            <option value="1500-3000">1500m - 3000m</option>
            <option value="3000+">3000m 以上</option>
          </select>

          <select
            value={difficultyMode}
            onChange={(event) =>
              setDifficultyMode(event.target.value as DifficultyMode)
            }
            className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/76 outline-none"
          >
            <option value="all">全部难度</option>
            <option value="1">轻松</option>
            <option value="2">轻徒步</option>
            <option value="3">进阶</option>
            <option value="4">挑战</option>
            <option value="5">硬核</option>
          </select>

          <button
            type="button"
            onClick={() => setOnlyVisited((current) => !current)}
            className={`rounded-2xl border px-4 py-3 text-sm transition ${
              onlyVisited
                ? "border-[#7ef1db]/26 bg-[#7ef1db]/12 text-white"
                : "border-white/10 bg-black/16 text-white/70 hover:border-white/18 hover:text-white"
            }`}
          >
            只看已打卡
          </button>

          <div className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/58">
            结果 {filteredMountains.length} / {mountains.length}
          </div>
        </div>

        {filteredMountains.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {filteredMountains.map((mountain) => (
              <MountainCard key={mountain.id} mountain={mountain} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.75rem] border border-dashed border-white/12 bg-black/12 px-6 py-16 text-center text-white/52">
            当前筛选条件下没有匹配结果。
          </div>
        )}
      </div>
    </div>
  );
}
