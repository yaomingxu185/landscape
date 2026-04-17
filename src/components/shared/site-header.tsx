import Link from "next/link";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/explore", label: "全国探索" },
  { href: "/mountains", label: "名山介绍" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[rgba(2,10,16,0.68)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/6 text-sm tracking-[0.35em] text-white/85">
              志
            </span>
            <div>
              <p className="font-display text-lg tracking-[0.22em] text-white">
                山川志
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-white/42">
                Mountain Atlas of China
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-white/72 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
