"use client";

import { useMountainStatuses } from "@/hooks/use-mountain-status";
import { statusLabels } from "@/lib/status";
import { MountainRecord, MountainStatusKey } from "@/lib/types";

type StatusPanelProps = {
  mountain: MountainRecord;
};

const statusOrder: MountainStatusKey[] = [
  "wantToGo",
  "visited",
  "summited",
  "favorite",
];

export function StatusPanel({ mountain }: StatusPanelProps) {
  const { hydrated, getStatus, updateStatus } = useMountainStatuses();
  const status = getStatus(mountain.id);

  return (
    <section className="glass-panel space-y-5 p-6">
      <div className="space-y-2">
        <p className="section-kicker">轻状态交互</p>
        <h3 className="font-display text-2xl text-white">山行记录</h3>
        <p className="text-sm leading-7 text-white/60">
          状态保存在当前浏览器，不需要登录。你可以用它记录想去、去过、已登顶和收藏。
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {statusOrder.map((key) => {
          const active = hydrated && status[key];

          return (
            <button
              key={key}
              type="button"
              onClick={() => updateStatus(mountain.id, key)}
              className={`rounded-[1.35rem] border px-4 py-4 text-left transition ${
                active
                  ? "border-[#78ffe0]/32 bg-[#78ffe0]/14 text-white"
                  : "border-white/10 bg-white/5 text-white/66 hover:border-white/18 hover:bg-white/8"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                {active ? "Active" : "Local"}
              </p>
              <p className="mt-2 font-display text-xl">{statusLabels[key]}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
