import Link from "next/link";

import { ChinaMapExplorerLazy } from "@/components/map/china-map-explorer-lazy";
import { MountainCard } from "@/components/mountains/mountain-card";
import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SiteHeader } from "@/components/shared/site-header";
import { StatsStrip } from "@/components/shared/stats-strip";
import {
  getAllMountains,
  getFeaturedMountains,
  getProvinceCoverageCount,
} from "@/lib/mountains";

export default function HomePage() {
  const mountains = getAllMountains();
  const featured = getFeaturedMountains(6);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-24 pt-10 lg:px-10">
        <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
          <div className="space-y-6 enter-rise">
            <p className="section-kicker">Chinese Mountain Atlas</p>
            <div className="space-y-5">
              <h1 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                山川志
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/68 md:text-lg">
                收录中国前 50 座值得探索与讲述的名山。从全国地图进入省份，再从省份进入单山介绍，把山脉分布、景观气质和路线信息放进同一套浏览体验里。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/explore" className="primary-button">
                打开全国探索
              </Link>
              <Link href="/mountains" className="secondary-button">
                查看名山介绍
              </Link>
            </div>
          </div>

          <div className="hero-panel enter-rise rounded-[2.25rem] p-6 md:p-8">
            <p className="section-kicker">网站介绍</p>
            <div className="mt-4 space-y-4 text-sm leading-8 text-white/70 md:text-base">
              <p>
                这不是传统资讯站，也不是偏专业的 GIS 系统。它更像一张可以被点击、被浏览、被记录的中国名山地图，让地理认知、旅行灵感和山峰故事落在同一界面里。
              </p>
              <p>
                你可以先看全国分布，再按省份切换，最后进入某一座山的详细介绍页，查看推荐季节、常见路线，以及自己保存在浏览器里的打卡状态。
              </p>
            </div>
          </div>
        </section>

        <StatsStrip
          totalMountains={mountains.length}
          coverageProvinces={getProvinceCoverageCount()}
        />

        <ChinaMapExplorerLazy
          mountains={mountains}
          compact
          title="全国名山总览"
          description="首页先给出一张易于理解的中国地图预览。进入全国探索后，地图会切换到更完整的整屏交互视图。"
        />

        <section className="glass-panel space-y-5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-kicker">精选名山排名</p>
              <h2 className="mt-3 font-display text-3xl text-white">
                值得先看的热门名山
              </h2>
            </div>
            <Link href="/mountains" className="secondary-button">
              查看全部
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {featured.map((mountain) => (
              <MountainCard
                key={mountain.id}
                mountain={mountain}
                variant="compact"
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
