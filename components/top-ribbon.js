export default function TopRibbon() {
  const message =
    "Independent concept designed by PanTech - Not the official website of Trill";

  return (
    <div className="sticky top-0 z-50 overflow-hidden border-b border-white/8 bg-black/85 backdrop-blur-md">
      <div className="marquee-track py-2 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-violet-200/85">
        <span className="marquee-item">{message}</span>
        <span className="marquee-item">{message}</span>
        <span className="marquee-item">{message}</span>
        <span className="marquee-item">{message}</span>
      </div>
    </div>
  );
}
