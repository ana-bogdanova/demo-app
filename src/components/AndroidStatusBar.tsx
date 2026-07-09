// Pixel-flavoured status bar — same signal/wifi/battery vocabulary as
// IOSStatusBar but left-aligned time, no dynamic island, punch-hole camera
// rendered by PhoneFrame not here. DESIGN §3 custom component #9.
export function AndroidStatusBar() {
  return (
    <div className="h-8 bg-brand text-white flex items-center justify-between px-4 text-xs font-medium">
      <span className="ml-2">11:22</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
          <path d="M0 4h2v6H0zM4 2h2v8H4zM8 0h2v10H8zM12 -1h2v11H12z" />
        </svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
          <path d="M7 9.5a1 1 0 100-2 1 1 0 000 2zm-4-3.4l1.4 1.4a3.6 3.6 0 015.2 0l1.4-1.4a5.6 5.6 0 00-8 0zM.6 3.6l1.4 1.4a7.6 7.6 0 0110 0l1.4-1.4a9.6 9.6 0 00-12.8 0z" />
        </svg>
        <span className="relative inline-block ml-1">
          <span className="block w-5 h-2.5 border border-white rounded-[1px] relative">
            <span className="absolute inset-0.5 bg-white" />
          </span>
        </span>
      </span>
    </div>
  );
}
