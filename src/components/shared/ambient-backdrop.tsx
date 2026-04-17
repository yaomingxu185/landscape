type AmbientBackdropProps = {
  accent?: string;
};

export function AmbientBackdrop({
  accent = "rgba(102, 225, 255, 0.22)",
}: AmbientBackdropProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(97,208,255,0.18),_transparent_34%),radial-gradient(circle_at_72%_22%,_rgba(255,205,132,0.14),_transparent_24%),linear-gradient(180deg,_rgba(7,17,25,0.25)_0%,_rgba(3,10,16,0.92)_68%,_rgba(3,10,16,1)_100%)]" />
      <div
        className="absolute left-[10%] top-[-10%] h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: accent }}
      />
      <div className="absolute right-[-8%] top-[8%] h-[22rem] w-[22rem] rounded-full bg-[rgba(123,255,223,0.16)] blur-3xl" />
      <div className="absolute bottom-[-18%] left-[18%] h-[24rem] w-[34rem] rounded-full bg-[rgba(14,53,73,0.7)] blur-3xl" />
      <div className="topography absolute inset-x-0 bottom-0 h-[54vh] opacity-40" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(255,255,255,0.03)_0,_transparent_20%,_transparent_80%,_rgba(255,255,255,0.03)_100%)] opacity-60" />
    </div>
  );
}
