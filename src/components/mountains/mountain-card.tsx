import Image from "next/image";
import Link from "next/link";

import { difficultyMeta, formatElevation } from "@/lib/mountains";
import { MountainRecord } from "@/lib/types";

type MountainCardProps = {
  mountain: MountainRecord;
  variant?: "default" | "compact";
};

export function MountainCard({
  mountain,
  variant = "default",
}: MountainCardProps) {
  const compact = variant === "compact";

  return (
    <Link
      href={`/mountain/${mountain.id}`}
      className="group block rounded-[2rem] border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/18 hover:bg-white/[0.07]"
    >
      <div
        className={`relative overflow-hidden rounded-[1.5rem] border border-white/8 ${
          compact ? "h-36" : "h-48"
        }`}
      >
        <Image
          src={mountain.coverImage}
          alt={`${mountain.name}实景`}
          fill
          sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 100vw, 40vw"}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,15,0.12),rgba(4,10,14,0.2)_45%,rgba(4,10,14,0.84)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.16),transparent_30%),radial-gradient(circle_at_85%_18%,rgba(244,196,126,0.18),transparent_26%)]" />

        <div className="absolute left-4 top-4 rounded-full border border-white/16 bg-black/28 px-3 py-1 text-xs tracking-[0.24em] text-white/78">
          {mountain.provinceName}
        </div>

        <div className="absolute bottom-4 left-4 right-4 space-y-1">
          <p className="text-xs uppercase tracking-[0.22em] text-white/62">
            {formatElevation(mountain.elevationM)}
          </p>
          <h3 className="font-display text-2xl text-white">{mountain.name}</h3>
        </div>
      </div>

      <div className="space-y-4 px-1 pb-1 pt-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/58">
          <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
            {mountain.city}
          </span>
          <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
            难度 {difficultyMeta[mountain.difficulty].label}
          </span>
          <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
            热度 {mountain.heat}
          </span>
        </div>

        <p className="text-sm leading-7 text-white/66">{mountain.summary}</p>

        <div className="flex flex-wrap gap-2">
          {mountain.tags.slice(0, compact ? 2 : 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#7ef1db]/18 bg-[#7ef1db]/8 px-3 py-1 text-xs text-[#aef9ed]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
