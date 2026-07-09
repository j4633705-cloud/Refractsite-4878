import { Calendar, CheckCircle2, ChevronDown, Clock, MessageCircle, Search, Settings, Shuffle, Sparkles, Timer, X, Zap } from "lucide-react";
import { CluelyMark } from "./icons";

function FloatingAppIcon({
  className = "",
  children,
  rotate = 0,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  rotate?: number;
  delay?: number;
}) {
  return (
    <div
      className={`absolute animate-float ${className}`}
      style={{ "--rot": `${rotate}deg`, animationDelay: `${delay}s`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-[0_20px_40px_rgba(30,41,80,0.15)] md:h-[72px] md:w-[72px]">
        {children}
      </div>
    </div>
  );
}

export function WentWrong() {
  return (
    <section className="relative mx-auto max-w-[1200px] px-6 pb-8 pt-24 text-center md:px-10">
      <FloatingAppIcon className="left-[2%] top-6 hidden md:block" rotate={-10}>
        <svg viewBox="0 0 32 32" className="h-9 w-9">
          <rect width="32" height="32" rx="8" fill="#3B82F6" />
          <path d="M8 11a2 2 0 012-2h12a2 2 0 012 2v7a2 2 0 01-2 2H13l-4 3v-3H10a2 2 0 01-2-2v-7z" fill="white" />
        </svg>
      </FloatingAppIcon>
      <FloatingAppIcon className="right-[3%] top-2 hidden md:block" rotate={8} delay={0.4}>
        <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl">
          <div className="bg-[#e8453c] py-1 text-center text-[8px] font-bold text-white">JUNE</div>
          <div className="flex flex-1 items-center justify-center text-[20px] font-bold text-[#2c2f34]">23</div>
        </div>
      </FloatingAppIcon>
      <FloatingAppIcon className="left-[6%] top-[190px] hidden md:block" rotate={-6} delay={0.7}>
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="#2c2f34" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
      </FloatingAppIcon>
      <FloatingAppIcon className="right-[1%] top-[220px] hidden md:block" rotate={10} delay={0.2}>
        <svg viewBox="0 0 32 32" className="h-9 w-9">
          <rect width="32" height="32" rx="8" fill="#2D8CFF" />
          <path d="M8 12.5a1.5 1.5 0 011.5-1.5h9A1.5 1.5 0 0120 12.5v7a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 018 19.5v-7z" fill="white" />
          <path d="M21 14l3-2v8l-3-2v-4z" fill="white" />
        </svg>
      </FloatingAppIcon>

      <p className="fade-up text-[13.5px] font-semibold text-[#2f6fed]">You mess up way more than you think</p>
      <h2 className="fade-up mx-auto mt-3 max-w-[640px] text-[34px] font-extrabold leading-[1.2] text-[#17191c] md:text-[42px]">
        Cluely tells you where you went wrong
      </h2>
      <p className="fade-up mx-auto mt-4 max-w-[460px] text-[14.5px] leading-relaxed text-[#6b7280]">
        After every call, Cluely tells you how to improve, whether you're
        interviewing for a job, selling a product, working on an
        assignment,or just chatting.
      </p>

      <div className="fade-up relative mt-12 overflow-hidden rounded-[20px] border border-[#e6e8ee] bg-white text-left shadow-[0_30px_70px_rgba(30,41,80,0.12)]">
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_260px]">
          {/* Sidebar */}
          <div className="border-b border-[#eef0f4] p-4 md:border-b-0 md:border-r">
            <p className="flex items-center gap-1 text-[13px] font-semibold text-[#17191c]"><CluelyMark className="h-3.5 w-3.5" /> Cluely <ChevronDown className="h-3 w-3 text-[#9aa0ab]" /></p>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#f5f6fa] px-2.5 py-1.5 text-[11.5px] text-[#9aa0ab]"><Search className="h-3.5 w-3.5" /> Search</div>
            <p className="mt-4 text-[10px] font-semibold text-[#9aa0ab]">General</p>
            <div className="mt-2 space-y-1 text-[12px] font-medium text-[#4a4f57]">
              <p className="flex items-center gap-1.5 rounded-md bg-[#eef1f7] px-2.5 py-1.5 text-[#17191c]"><Zap className="h-3.5 w-3.5" /> My activity</p>
              <p className="flex items-center gap-1.5 px-2.5 py-1.5"><Shuffle className="h-3.5 w-3.5" /> Personalize</p>
              <p className="flex items-center gap-1.5 px-2.5 py-1.5"><Settings className="h-3.5 w-3.5" /> Settings</p>
            </div>
          </div>

          {/* Main */}
          <div className="border-b border-[#eef0f4] p-5 md:border-b-0 md:border-r">
            <p className="flex items-center gap-1 text-[12px] text-[#9aa0ab]">← Back</p>
            <h3 className="mt-3 text-[17px] font-bold leading-snug text-[#17191c]">
              Parent-tutor consultation on educational services
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[10.5px] font-medium">
              <span className="flex items-center gap-1 rounded-full bg-[#eef1f7] px-2 py-1 text-[#4a4f57]"><Timer className="h-3 w-3" /> Meeting</span>
              <span className="rounded-full bg-[#eef1f7] px-2 py-1 text-[#4a4f57]"><Calendar className="inline h-3 w-3" /> May 23</span>
              <span className="rounded-full bg-[#eef1f7] px-2 py-1 text-[#4a4f57]"><Clock className="inline h-3 w-3" /> 11:00 AM - 1:00 PM</span>
              <span className="flex items-center gap-1 rounded-full bg-[#fde8e8] px-2 py-1 text-[#d9534f]"><X className="h-3 w-3" /> Delete</span>
            </div>
            <div className="mt-4 flex gap-8 text-[11px]">
              <div>
                <p className="text-[#9aa0ab]">Times used</p>
                <p className="text-[14px] font-bold text-[#17191c]">2</p>
              </div>
              <div>
                <p className="text-[#9aa0ab]">Missed opportunities</p>
                <p className="text-[14px] font-bold text-[#17191c]">6</p>
              </div>
            </div>
            <p className="mt-4 text-[12px] font-bold text-[#17191c]">Summary</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[11.5px] leading-relaxed text-[#5b616e]">
              <li>Mrs. Rivera seeks <i>tutoring for her first-grade daughter, Mia</i>, who struggles with early reading and phonics.</li>
              <li>The assistant highlighted their personalized, high-quality tutoring with <i>experienced tutors, session recordings, and support tools.</i></li>
              <li>Mrs. Rivera's concerns about online tutoring were eased by explaining the interactive, <i>engaging session format.</i></li>
            </ul>
            <p className="mt-4 text-[12px] font-bold text-[#17191c]">Action items</p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11.5px] leading-relaxed text-[#5b616e]">
              <li>Send Mrs. Rivera the intake form, pricing information, and short videos</li>
            </ul>
          </div>

          {/* Right panel */}
          <div className="p-5">
            <div className="flex items-center gap-4 text-[12px] font-medium">
              <span className="border-b-2 border-[#2f6fed] pb-1 text-[#2f6fed]">Usage</span>
              <span className="pb-1 text-[#9aa0ab]">Missed opportunities</span>
              <X className="ml-auto h-3.5 w-3.5 text-[#9aa0ab]" />
            </div>
            <p className="mt-3 text-[10.5px] text-[#9aa0ab]">Cluely helped turn this moment around. <span className="float-right">02:15</span></p>
            <p className="mt-2 text-[10.5px] text-[#9aa0ab]"><MessageCircle className="inline h-3 w-3" /> Preceding message</p>
            <p className="mt-1 rounded-lg bg-[#f5f6fa] p-2 text-[11px] leading-relaxed text-[#4a4f57]">
              Thanks for calling. I've just been trying to find help for my daughter Mia.
            </p>
            <p className="flex items-center gap-1 text-[10.5px] text-[#2f6fed]"><Sparkles className="h-3 w-3" /> Cluely's suggestion</p>
            <p className="mt-1 rounded-lg bg-[#eaf1ff] p-2 text-[11px] leading-relaxed text-[#2c4a8a]">
              Discovery Q: "What feedback has Mia's teacher shared about phonics benchmarks?"
            </p>
            <p className="flex items-center justify-end gap-1 text-right text-[10px] text-[#2fa86a]"><CheckCircle2 className="h-3 w-3" /> Suggestion used</p>

            <p className="mt-4 text-[10.5px] text-[#9aa0ab]">Cluely helped turn this moment around. <span className="float-right">07:34</span></p>
            <p className="mt-2 text-[10.5px] text-[#9aa0ab]"><MessageCircle className="inline h-3 w-3" /> Preceding message</p>
            <p className="mt-1 rounded-lg bg-[#f5f6fa] p-2 text-[11px] leading-relaxed text-[#4a4f57]">
              She gets upset when she can't read the words, and I don't know how to help her at home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
