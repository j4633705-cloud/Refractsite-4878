import { Mic, Radio, Settings2, Volume2 } from "lucide-react";

export function RecordsAnswers() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
        <div className="fade-up">
          <h3 className="text-[22px] font-bold text-[#17191c]">Records your meetings</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#6b7280]">
            Cluely listens to your meetings in the background and
            takes real-time notes without joining.
          </p>
          <div className="mt-6 rounded-[20px] bg-gradient-to-b from-[#dfe4f0] to-[#eef1f7] p-5">
            <div className="rounded-2xl bg-white p-5 shadow-[0_15px_35px_rgba(30,41,80,0.1)]">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-[#2c2f34]">
                <Settings2 className="h-3.5 w-3.5" /> Settings
              </p>
              <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                {[
                  { label: "Microphone", status: "Connected", icon: Mic },
                  { label: "System Audio", status: "Streaming", icon: Volume2 },
                  { label: "Voice Events", status: "Capturing", icon: Radio },
                  { label: "Network", status: "Active", icon: Radio },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2">
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#f2f4f9] text-[16px]">
                      <item.icon className="h-4.5 w-4.5 text-[#4a4f57]" />
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#2f6fed] ring-2 ring-white" />
                    </span>
                    <span className="text-[10.5px] font-medium text-[#2c2f34]">{item.label}</span>
                    <span className="text-[9.5px] text-[#9aa0ab]">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.1s" }}>
          <h3 className="text-[22px] font-bold text-[#17191c]">Answers in real-time</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#6b7280]">
            Cluely responds with context of what's happening in
            a conversation and what's on your screen.
          </p>
          <div className="relative mt-6 flex h-[calc(100%-4.2rem)] min-h-[196px] items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-b from-[#dfe4f0] to-[#eef1f7] p-5">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] font-medium text-white/30"
              style={{
                backgroundImage:
                  "repeating-radial-gradient(circle at center, transparent 0, transparent 40px, rgba(255,255,255,0.06) 41px)",
              }}
            />
            <div className="flex items-center gap-3 rounded-2xl bg-white px-3 py-3 shadow-[0_15px_35px_rgba(30,41,80,0.12)]">
              <span className="rounded-xl bg-[#f2f4f9] px-5 py-3 text-[13px] font-semibold text-[#2c2f34]">⌘<br /><span className="text-[10px] font-medium text-[#9aa0ab]">command</span></span>
              <span className="text-[#c7cad0]">+</span>
              <span className="rounded-xl bg-[#f2f4f9] px-5 py-3 text-[13px] font-semibold text-[#2c2f34]">↵<br /><span className="text-[10px] font-medium text-[#9aa0ab]">return</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
