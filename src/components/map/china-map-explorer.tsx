"use client";

import Link from "next/link";
import { startTransition, useState } from "react";

import { ChinaMapCanvas } from "@/components/map/china-map-canvas";
import { formatElevation, getProvinceBySlug } from "@/lib/mountains";
import { MountainRecord } from "@/lib/types";

type ChinaMapExplorerProps = {
  mountains: MountainRecord[];
  title?: string;
  description?: string;
  compact?: boolean;
};

export function ChinaMapExplorer({
  mountains,
  title = "全国探索",
  description = "打开页面先看到完整中国地图。点击省份或山峰，右侧面板切换到对应的名山信息与详情入口。",
  compact = false,
}: ChinaMapExplorerProps) {
  const [selectedProvinceSlug, setSelectedProvinceSlug] = useState<string | null>(
    null,
  );
  const [selectedMountainId, setSelectedMountainId] = useState<string | null>(null);
  const [hoveredProvinceSlug, setHoveredProvinceSlug] = useState<string | null>(
    null,
  );
  const [hoveredMountainId, setHoveredMountainId] = useState<string | null>(null);

  const selectedMountain = mountains.find(
    (mountain) => mountain.id === selectedMountainId,
  );
  const activeProvinceSlug =
    selectedMountain?.provinceSlug ??
    selectedProvinceSlug ??
    hoveredProvinceSlug;
  const activeProvince = activeProvinceSlug
    ? getProvinceBySlug(activeProvinceSlug)
    : undefined;
  const provinceMountains = activeProvinceSlug
    ? mountains.filter((mountain) => mountain.provinceSlug === activeProvinceSlug)
    : [];
  const provinceHighestPeak = [...provinceMountains].sort(
    (left, right) => right.elevationM - left.elevationM,
  )[0];
  const rankedMountains = mountains.slice(0, compact ? 4 : 6);

  const panelKey = selectedMountain
    ? `mountain-${selectedMountain.id}`
    : activeProvince
      ? `province-${activeProvince.slug}`
      : "default";

  function handleProvinceSelect(provinceSlug: string | null) {
    startTransition(() => {
      setSelectedMountainId(null);
      setSelectedProvinceSlug((current) =>
        current === provinceSlug ? null : provinceSlug,
      );
    });
  }

  function handleMountainSelect(mountainId: string) {
    const mountain = mountains.find((item) => item.id === mountainId);

    startTransition(() => {
      setSelectedMountainId(mountainId);
      setSelectedProvinceSlug(mountain?.provinceSlug ?? null);
    });
  }

  return (
    <div
      className={`grid gap-6 ${
        compact
          ? "xl:grid-cols-[1.1fr_0.9fr]"
          : "h-full xl:grid-cols-[minmax(0,1fr)_25rem]"
      }`}
    >
      <section className="glass-panel relative h-full overflow-hidden p-4 md:p-6">
        <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top_left,_rgba(122,226,255,0.12),_transparent_42%)]" />

        <div className="relative z-10 mb-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="section-kicker">China Map</p>
            <h2 className="font-display text-3xl text-white md:text-4xl">
              {title}
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-white/62 md:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-white/54">
            <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
              真实省级轮廓
            </span>
            <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
              含台湾
            </span>
            <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
              山峰点位可点击
            </span>
          </div>
        </div>

        <div className={compact ? "aspect-[1.26/1]" : "h-[calc(100%-6rem)] min-h-[68vh]"}>
          <div className="atlas-board h-full overflow-hidden rounded-[2rem] border border-[#dcc595]/28 bg-[#f5ecd4] p-3 shadow-[0_26px_70px_rgba(0,0,0,0.16)]">
            <ChinaMapCanvas
              mountains={mountains}
              selectedProvinceSlug={selectedProvinceSlug}
              selectedMountainId={selectedMountainId}
              hoveredProvinceSlug={hoveredProvinceSlug}
              hoveredMountainId={hoveredMountainId}
              onProvinceSelect={handleProvinceSelect}
              onMountainSelect={handleMountainSelect}
              onProvinceHover={setHoveredProvinceSlug}
              onMountainHover={setHoveredMountainId}
              className="h-full w-full rounded-[1.5rem]"
              subdued={compact}
            />
          </div>
        </div>
      </section>

      <aside className="glass-panel flex h-full flex-col gap-4 overflow-auto p-4 md:p-5">
        <div key={panelKey} className="map-panel-stage space-y-4">
          {selectedMountain ? (
            <>
              <div
                className="overflow-hidden rounded-[1.75rem] border border-white/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
                style={{
                  background: `linear-gradient(135deg, ${selectedMountain.palette[0]} 0%, ${selectedMountain.palette[1]} 55%, ${selectedMountain.palette[2]} 100%)`,
                }}
              >
                <p className="text-xs uppercase tracking-[0.22em] text-white/62">
                  选中名山
                </p>
                <h3 className="mt-3 font-display text-3xl text-white">
                  {selectedMountain.name}
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/74">
                  {selectedMountain.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/14 bg-black/16 px-3 py-1 text-xs text-white/78">
                    {selectedMountain.provinceName} · {selectedMountain.city}
                  </span>
                  <span className="rounded-full border border-white/14 bg-black/16 px-3 py-1 text-xs text-white/78">
                    {formatElevation(selectedMountain.elevationM)}
                  </span>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 p-4">
                <p className="text-sm leading-7 text-white/64">
                  {selectedMountain.description}
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/mountain/${selectedMountain.id}`}
                  className="primary-button w-full"
                >
                  进入名山介绍页
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    startTransition(() => {
                      setSelectedMountainId(null);
                      setSelectedProvinceSlug(selectedMountain.provinceSlug);
                    });
                  }}
                  className="secondary-button w-full"
                >
                  查看同省名山
                </button>
              </div>
            </>
          ) : activeProvince ? (
            <>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                  {selectedProvinceSlug ? "选中省份" : "地图预览"}
                </p>
                <h3 className="mt-3 font-display text-3xl text-white">
                  {activeProvince.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {activeProvince.summary}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-[1.35rem] border border-white/10 bg-black/12 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/44">
                    收录名山
                  </p>
                  <p className="mt-3 font-display text-3xl text-white">
                    {provinceMountains.length}
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-black/12 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/44">
                    最高峰
                  </p>
                  <p className="mt-3 font-display text-2xl text-white">
                    {provinceHighestPeak?.name ?? "待补充"}
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                {provinceMountains.length > 0 ? (
                  provinceMountains.slice(0, compact ? 3 : 5).map((mountain) => (
                    <Link
                      key={mountain.id}
                      href={`/mountain/${mountain.id}`}
                      className="group block w-full rounded-[1.5rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02)),rgba(8,18,28,0.88)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03)),rgba(10,21,32,0.92)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-display text-[1.7rem] leading-none text-white transition group-hover:text-[#f7fbff]">
                            {mountain.name}
                          </p>
                          <p className="mt-2 text-sm text-white/56">
                            {mountain.provinceName} · {mountain.city}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-sm text-white/66">
                          {mountain.elevationM}m
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {mountain.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/58"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="rounded-[1.35rem] border border-dashed border-white/12 bg-black/12 px-4 py-8 text-sm leading-7 text-white/52">
                    这个省份当前还没有纳入前 50 名山数据，但地图仍然完整保留，方便先形成全国地理认知。
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                  右侧信息面板
                </p>
                <h3 className="mt-3 font-display text-3xl text-white">
                  先看地图，再选名山
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  先看完整中国轮廓和山峰分布，再点击省份或山峰。右侧会切到该省名山卡片，或直接切到单山介绍入口。
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="section-kicker">精选名山排名</p>
                  <Link
                    href="/mountains"
                    className="text-sm text-white/64 hover:text-white"
                  >
                    查看全部
                  </Link>
                </div>
                {rankedMountains.map((mountain, index) => (
                  <button
                    key={mountain.id}
                    type="button"
                    onClick={() => handleMountainSelect(mountain.id)}
                    className="group flex w-full items-center justify-between rounded-[1.35rem] border border-white/10 bg-black/12 px-4 py-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/6"
                  >
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                        No.{index + 1}
                      </p>
                      <p className="mt-2 truncate font-display text-xl text-white transition group-hover:text-[#f3fbff]">
                        {mountain.name}
                      </p>
                      <p className="text-sm text-white/54">{mountain.provinceName}</p>
                    </div>
                    <span className="text-sm text-white/58">{mountain.heat}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
