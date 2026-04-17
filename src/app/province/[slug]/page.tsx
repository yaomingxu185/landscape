import { notFound } from "next/navigation";

import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SiteHeader } from "@/components/shared/site-header";
import { ProvinceExplorer } from "@/components/province/province-explorer";
import {
  getAllMountains,
  getAllProvinces,
  getMountainsByProvince,
  getProvinceBySlug,
} from "@/lib/mountains";

type ProvincePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProvinces().map((province) => ({ slug: province.slug }));
}

export default async function ProvincePage({ params }: ProvincePageProps) {
  const { slug } = await params;
  const province = getProvinceBySlug(slug);

  if (!province) {
    notFound();
  }

  const mountains = getMountainsByProvince(slug);
  const allMountains = getAllMountains();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop accent={`${province.mist}33`} />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-24 pt-10 lg:px-10">
        <section className="glass-panel space-y-4 p-6 md:p-8">
          <p className="section-kicker">Province Focus</p>
          <h1 className="font-display text-5xl leading-tight text-white md:text-6xl">
            {province.name}
          </h1>
          <p className="max-w-3xl text-base leading-8 text-white/62">
            {province.summary} 这一层聚焦“省份放大视图”，强调局部高亮、筛选与列表排布，而不是重复全国页的信息。
          </p>
        </section>

        <ProvinceExplorer
          province={province}
          mountains={mountains}
          allMountains={allMountains}
        />
      </main>
    </div>
  );
}
