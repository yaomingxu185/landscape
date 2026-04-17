import { MountainLibrary } from "@/components/mountains/mountain-library";
import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SiteHeader } from "@/components/shared/site-header";
import { getAllMountains } from "@/lib/mountains";

export default function MountainsPage() {
  const mountains = getAllMountains();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop accent="rgba(122, 255, 218, 0.16)" />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-24 pt-10 lg:px-10">
        <section className="glass-panel space-y-4 p-6 md:p-8">
          <p className="section-kicker">Mountain Introductions</p>
          <h1 className="font-display text-5xl leading-tight text-white md:text-6xl">
            名山介绍
          </h1>
          <p className="max-w-3xl text-base leading-8 text-white/62">
            这里汇总《山川志》收录的 50 座名山。可以按省份、难度或关键词快速检索，再进入单山介绍页查看更完整的路线、推荐季节和本地打卡状态。
          </p>
        </section>

        <MountainLibrary mountains={mountains} />
      </main>
    </div>
  );
}
