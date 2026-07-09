// Fake iOS status bar rendered inside PhoneFrame — 11:22, full signal, 100%
// battery. Not interactive; sole purpose is realism on a Zoom screenshare
// (DESIGN §3 custom component #9). If it's ever missing on a screen, the phone
// frame looks like a plain web page in a rounded div.
export function IOSStatusBar() {
  return (
    <div className="relative h-11 bg-brand text-white flex items-center justify-between px-6 text-sm font-semibold">
      <span>11:22</span>
      {/* Dynamic-island stand-in — a black pill floats above the status bar
          content and covers the notch cutout region. iPhone 15 style. */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-1.5 w-24 h-6 bg-black rounded-full"
      />
      <span className="flex items-center gap-1.5" aria-hidden="true">
        {/* Signal bars, wifi, battery — pure decoration, so SVG inline is
            cheaper than pulling more Heroicons. */}
        <svg width="18" height="10" viewBox="0 0 18 10" fill="currentColor">
          <rect x="0" y="7" width="3" height="3" rx="0.5" />
          <rect x="5" y="5" width="3" height="5" rx="0.5" />
          <rect x="10" y="2" width="3" height="8" rx="0.5" />
          <rect x="15" y="0" width="3" height="10" rx="0.5" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 11.5a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4zM3.4 7.6l1.6 1.6a4 4 0 016 0l1.6-1.6a6.4 6.4 0 00-9.2 0zM.6 4.8L2.2 6.4a8.2 8.2 0 0111.6 0l1.6-1.6a10.4 10.4 0 00-14.8 0z" />
        </svg>
        <span className="relative inline-block ml-1">
          <span className="block w-6 h-3 border border-white rounded-sm relative">
            <span className="absolute left-0.5 top-0.5 bottom-0.5 right-0.5 bg-white rounded-[1px]" />
          </span>
          <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1.5 bg-white rounded-r-sm" />
        </span>
      </span>
    </div>
  );
}
