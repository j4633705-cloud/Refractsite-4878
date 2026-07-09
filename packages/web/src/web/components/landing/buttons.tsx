import { AppleIcon, WindowsGridIcon } from "./icons";

export function MacButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#download-mac"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#6bb2ff] to-[#2f6fed] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_12px_24px_-6px_rgba(47,111,237,0.55),0_4px_10px_rgba(47,111,237,0.35)] ring-1 ring-[#2f6fed]/30 transition hover:brightness-105 active:scale-[0.98] ${className}`}
    >
      <AppleIcon className="h-3.5 w-3.5" />
      Get for Mac
    </a>
  );
}

export function WindowsButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#download-windows"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2a2b2f] to-[#121316] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_12px_24px_-6px_rgba(0,0,0,0.45),0_4px_10px_rgba(0,0,0,0.3)] transition hover:brightness-110 active:scale-[0.98] ${className}`}
    >
      <WindowsGridIcon className="h-3 w-3" />
      Get for Windows
    </a>
  );
}
