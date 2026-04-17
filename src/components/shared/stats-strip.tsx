"use client";

import { useMountainStatuses } from "@/hooks/use-mountain-status";
import { getStatusCount, getVisitedCount } from "@/lib/status";

type StatsStripProps = {
  totalMountains: number;
  coverageProvinces: number;
};

export function StatsStrip({
  totalMountains,
  coverageProvinces,
}: StatsStripProps) {
  const { store, hydrated } = useMountainStatuses();

  const stats = [
    { label: "收录名山", value: totalMountains, suffix: "座" },
    { label: "覆盖省域", value: coverageProvinces, suffix: "个" },
    {
      label: "已打卡",
      value: hydrated ? getVisitedCount(store) : 0,
      suffix: "座",
    },
    {
      label: "收藏中",
      value: hydrated ? getStatusCount(store, "favorite") : 0,
      suffix: "座",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="stat-card rounded-[1.75rem] px-5 py-5 text-white"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-white/48">
            {stat.label}
          </p>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-display text-4xl leading-none">
              {stat.value}
            </span>
            <span className="pb-1 text-sm text-white/56">{stat.suffix}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
