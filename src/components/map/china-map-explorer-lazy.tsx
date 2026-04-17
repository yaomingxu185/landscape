"use client";

import dynamic from "next/dynamic";

import { MountainRecord } from "@/lib/types";

type ChinaMapExplorerLazyProps = {
  mountains: MountainRecord[];
  title?: string;
  description?: string;
  compact?: boolean;
};

const ChinaMapExplorer = dynamic(
  () =>
    import("@/components/map/china-map-explorer").then(
      (module) => module.ChinaMapExplorer,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel min-h-[34rem] animate-pulse p-6 text-white/40">
        正在加载中国地图…
      </div>
    ),
  },
);

export function ChinaMapExplorerLazy(props: ChinaMapExplorerLazyProps) {
  return <ChinaMapExplorer {...props} />;
}
