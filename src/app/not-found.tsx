import Link from "next/link";

import { AmbientBackdrop } from "@/components/shared/ambient-backdrop";
import { SiteHeader } from "@/components/shared/site-header";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackdrop />
      <SiteHeader />

      <main className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-7xl items-center px-6 py-20 lg:px-10">
        <div className="glass-panel max-w-2xl space-y-6 p-8">
          <p className="section-kicker">404</p>
          <h1 className="font-display text-5xl text-white">这片山域暂未收录</h1>
          <p className="text-base leading-8 text-white/62">
            你访问的省份或名山当前不在《山川志》的静态数据集中。可以先返回全国视图继续浏览。
          </p>
          <Link href="/explore" className="primary-button">
            回到全国探索
          </Link>
        </div>
      </main>
    </div>
  );
}
