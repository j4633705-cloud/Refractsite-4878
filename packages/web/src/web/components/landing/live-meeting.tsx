import { Pencil, Search, Zap } from "lucide-react";

export function LiveMeeting() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-24 md:px-10">
      <p className="fade-up text-[13.5px] font-semibold text-[#2f6fed]">Live meeting insights</p>
      <h2 className="fade-up mt-3 max-w-[620px] text-[30px] font-extrabold leading-[1.2] text-[#17191c] md:text-[34px]">
        Cluely helps you during meetings, so you can stay focused on the conversation
      </h2>

      <div className="fade-up mt-6 flex flex-wrap items-center gap-2 text-[13.5px]">
        <span className="flex items-center gap-1.5 font-medium text-[#2f6fed]"><Pencil className="h-3.5 w-3.5" /> Live notetaking</span>
        <span className="text-[#c7cad0]">|</span>
        <span className="flex items-center gap-1.5 font-medium text-[#6b7280]"><Zap className="h-3.5 w-3.5" /> Instant answers</span>
        <span className="text-[#c7cad0]">|</span>
        <span className="flex items-center gap-1.5 font-medium text-[#6b7280]"><Search className="h-3.5 w-3.5" /> Real-time web search</span>
      </div>

      <div className="fade-up relative mt-8 overflow-hidden rounded-[22px] shadow-[0_30px_70px_rgba(30,41,80,0.18)]">
        {/* macOS title bar */}
        <div className="relative z-10 flex items-center justify-between bg-white/10 px-5 py-2.5 text-[11px] text-white/90 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <span className="font-semibold"></span>
            <span>Finder</span>
            <span className="hidden sm:inline">File</span>
            <span className="hidden sm:inline">Edit</span>
            <span className="hidden sm:inline">View</span>
            <span className="hidden sm:inline">Go</span>
            <span className="hidden sm:inline">Window</span>
            <span className="hidden sm:inline">Help</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Thu Aug 21 01:15 PM</span>
          </div>
        </div>

        <div className="relative h-[420px] w-full">
          <img
            src="/images/sunburst-bg_1783562979714.png"
            alt="Meeting background"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Floating widget stack */}
          <div className="absolute left-1/2 top-14 w-[360px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/40 bg-white/60 shadow-[0_20px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl">
            <div className="flex items-center gap-4 border-b border-white/40 px-4 py-2.5 text-[12px] font-medium text-[#3d3f45]">
              <span>Listen</span>
              <span className="flex items-center gap-1">Ask AI <span className="text-[#9aa0ab]">⌘ ↵</span></span>
              <span className="flex items-center gap-1">Show/Hide <span className="text-[#9aa0ab]">⌘ \</span></span>
            </div>
            <div className="flex items-center gap-4 px-4 py-2.5 text-[12px] font-medium text-[#3d3f45]">
              <span className="flex items-center gap-1 text-[#2f6fed]">＋ Live insights</span>
              <span className="text-[#6b7280]">Summary</span>
              <span className="text-[#6b7280]">Show transcript</span>
            </div>
            <div className="border-t border-white/40 px-4 py-2 text-[11.5px] text-[#6b7280]">
              Tap listen to link Cluely to system audio for real-time insights.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
