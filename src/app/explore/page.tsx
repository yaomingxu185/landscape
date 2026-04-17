import { ChinaMapExplorerLazy } from "@/components/map/china-map-explorer-lazy";
import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SiteHeader } from "@/components/shared/site-header";
import { getAllMountains } from "@/lib/mountains";

export default function ExplorePage() {
  const mountains = getAllMountains();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop accent="rgba(143, 205, 255, 0.18)" />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex h-[calc(100vh-4.6rem)] w-full max-w-none flex-col gap-4 px-3 pb-3 pt-3 md:px-4 md:pb-4 md:pt-4">
        <ChinaMapExplorerLazy
          mountains={mountains}
          title="中国名山探索地图"
          description="打开页面就是完整的中国地图。点击省份，右侧切到该省名山卡片；点击山峰点位，右侧切到单山简介并可直接进入详情页。"
        />
      </main>
    </div>
  );
}
