"use client";

import { useDeferredValue, useState } from "react";

import { MountainCard } from "@/components/mountains/mountain-card";
import { MountainRecord } from "@/lib/types";

type MountainLibraryProps = {
  mountains: MountainRecord[];
};

export function MountainLibrary({ mountains }: MountainLibraryProps) {
  const [province, setProvince] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [query, setQuery] = useState("");
  const filters = useDeferredValue({ province, difficulty, query });

  const provinces = Array.from(
    new Set(mountains.map((mountain) => mountain.provinceName)),
  ).sort((left, right) => left.localeCompare(right, "zh-CN"));

  const filtered = mountains.filter((mountain) => {
    if (filters.province !== "all" && mountain.provinceName !== filters.province) {
      return false;
    }

    if (
      filters.difficulty !== "all" &&
      String(mountain.difficulty) !== filters.difficulty
    ) {
      return false;
    }

    if (
      filters.query &&
      !`${mountain.name}${mountain.city}${mountain.tags.join("")}`
        .toLowerCase()
        .includes(filters.query.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  return (
    <div className="glass-panel space-y-6 p-6 md:p-8">
      <div className="grid gap-3 xl:grid-cols-[1.5fr_1fr_1fr_auto]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索山名、城市或标签"
          className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/78 outline-none placeholder:text-white/32"
        />

        <select
          value={province}
          onChange={(event) => setProvince(event.target.value)}
          className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/78 outline-none"
        >
          <option value="all">全部省份</option>
          {provinces.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
          className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/78 outline-none"
        >
          <option value="all">全部难度</option>
          <option value="1">轻松</option>
          <option value="2">轻徒步</option>
          <option value="3">进阶</option>
          <option value="4">挑战</option>
          <option value="5">硬核</option>
        </select>

        <div className="rounded-2xl border border-white/10 bg-black/16 px-4 py-3 text-sm text-white/58">
          {filtered.length} / {mountains.length}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {filtered.map((mountain) => (
          <MountainCard key={mountain.id} mountain={mountain} />
        ))}
      </div>
    </div>
  );
}
