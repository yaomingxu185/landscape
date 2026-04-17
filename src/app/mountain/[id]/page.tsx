import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MountainCard } from "@/components/mountains/mountain-card";
import { StatusPanel } from "@/components/mountains/status-panel";
import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SectionFrame } from "@/components/shared/section-frame";
import { SiteHeader } from "@/components/shared/site-header";
import { getMountainDetailContent } from "@/lib/mountain-detail";
import {
  difficultyMeta,
  formatElevation,
  getAllMountains,
  getMountainById,
  getRelatedMountains,
} from "@/lib/mountains";
import {
  getMountainBestMonths,
  getMountainLocation,
} from "@/lib/mountain-profile";

type MountainPageProps = {
  params: Promise<{ id: string }>;
};

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function generateStaticParams() {
  return getAllMountains().map((mountain) => ({ id: mountain.id }));
}

export default async function MountainPage({ params }: MountainPageProps) {
  const { id } = await params;
  const mountain = getMountainById(id);

  if (!mountain) {
    notFound();
  }

  const detail = getMountainDetailContent(mountain);
  const relatedMountains = getRelatedMountains(mountain, 3);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop accent={`${mountain.palette[1]}55`} />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-24 pt-10 lg:px-10">
        <section className="overflow-hidden rounded-[2.6rem] border border-white/10 bg-[rgba(7,18,27,0.72)] p-4 shadow-[0_32px_120px_rgba(0,0,0,0.28)] md:p-5">
          <div className="grid gap-5 xl:grid-cols-[1.18fr_0.82fr]">
            <div className="relative min-h-[420px] overflow-hidden rounded-[2.1rem] border border-white/10 bg-black/20">
              <Image
                src={detail.heroImage}
                alt={`${mountain.name}实景图`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 62vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,14,0.12),rgba(4,10,14,0.28)_34%,rgba(4,10,14,0.88)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgba(255,255,255,0.18),transparent_26%),radial-gradient(circle_at_85%_20%,rgba(244,196,126,0.2),transparent_24%)]" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                <div className="max-w-3xl space-y-4">
                  <p className="section-kicker">Mountain Hero</p>
                  <h1 className="font-display text-5xl text-white md:text-6xl">
                    {mountain.name}
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-white/78">
                    {mountain.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mountain.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/16 bg-black/28 px-3 py-1 text-xs text-white/82"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  海拔
                </p>
                <p className="mt-3 font-display text-3xl text-white">
                  {formatElevation(mountain.elevationM)}
                </p>
              </div>

              <Link
                href={`/province/${mountain.provinceSlug}`}
                className="block rounded-[1.8rem] border border-white/10 bg-black/18 p-5 transition hover:border-white/18 hover:bg-white/[0.06]"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  所在地区
                </p>
                <p className="mt-3 text-2xl leading-tight text-white md:text-[2rem]">
                  {getMountainLocation(mountain)}
                </p>
              </Link>

              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  推荐季节
                </p>
                <p className="mt-3 text-base leading-8 text-white/84">
                  {mountain.bestSeasons.join(" / ")} · {getMountainBestMonths(mountain)}
                </p>
              </div>

              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  门票参考
                </p>
                <p className="mt-3 text-base leading-8 text-white/84">
                  {detail.ticketPrice}
                </p>
              </div>

              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5 md:col-span-2">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  详细地址
                </p>
                <p className="mt-3 text-base leading-8 text-white/84">
                  {detail.address}
                </p>
              </div>

              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5 md:col-span-2">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  名山体系
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {detail.systems.map((system) => (
                    <span
                      key={system}
                      className="rounded-full border border-white/14 bg-white/6 px-3 py-1 text-sm text-white/78"
                    >
                      {system}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-white/10 bg-black/18 p-5 md:col-span-2">
                <p className="text-xs uppercase tracking-[0.22em] text-white/46">
                  简介
                </p>
                <h2 className="mt-3 font-display text-2xl text-white">山峰简介</h2>
                <p className="mt-4 text-sm leading-8 text-white/68">
                  {detail.intro}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className="glass-panel space-y-8 p-6 md:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-3">
                <p className="section-kicker">Introduction</p>
                <h2 className="font-display text-3xl leading-tight text-white md:text-4xl">
                  {mountain.name}简介
                </h2>
                <p className="max-w-2xl text-sm leading-7 text-white/62 md:text-base">
                  这里把地理位置、景观焦点、路线逻辑和出行准备放在同一页里，方便先建立完整印象，再决定怎么去看这座山。
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/62">
                热度 {mountain.heat} / 难度 {difficultyMeta[mountain.difficulty].label}
              </div>
            </div>

            <div className="space-y-5">
              {detail.sections.map((section, index) => (
                <article
                  key={section.id}
                  className="rounded-[1.9rem] border border-white/10 bg-black/14 p-5 md:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-white/38">
                        0{index + 1}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-white">
                        {section.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-8 text-white/68 md:text-[15px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <StatusPanel mountain={mountain} />

            <section className="glass-panel space-y-5 p-6">
              <div className="space-y-2">
                <p className="section-kicker">Reference</p>
                <h3 className="font-display text-2xl text-white">资料来源</h3>
                <p className="text-sm leading-7 text-white/60">
                  当前简介与路线整理自已收集的名山研究数据和公开资料，方便继续补充更完整的景区信息。
                </p>
              </div>

              <div className="space-y-3">
                {detail.references.map((source) => (
                  <a
                    key={`${source.label}-${source.url}`}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-[1.4rem] border border-white/10 bg-white/5 p-4 transition hover:border-white/18 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-white/12 bg-black/18 px-3 py-1 text-xs text-white/72">
                        {source.label}
                      </span>
                      <span className="text-xs text-white/36">
                        {getHostname(source.url)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/78">
                      {source.title}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <SectionFrame
          eyebrow="相关推荐"
          title="从这座山继续往下看"
          description="如果你对这座山感兴趣，可以继续浏览同省名山或风格更接近的山峰。"
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {relatedMountains.map((item) => (
              <MountainCard key={item.id} mountain={item} variant="compact" />
            ))}
          </div>
        </SectionFrame>
      </main>
    </div>
  );
}
