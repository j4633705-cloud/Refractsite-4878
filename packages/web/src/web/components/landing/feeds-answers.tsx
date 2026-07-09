import { Sparkles } from "lucide-react";
import { SlackIcon, TeamsIcon, WebexIcon, ZoomIcon } from "./icons";

function ParticipantsCard() {
  return (
    <div className="flex h-[230px] flex-col rounded-2xl bg-[#f5f6fa] p-4">
      <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#2c2f34]">
        <span>Meeting participants (4)</span>
        <span className="flex items-center gap-1 text-[10.5px] font-medium text-[#2fa86a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2fa86a]" /> No bots detected
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          { name: "Gina Huels (You)", email: "ginahue65@cluely.com", role: "Owner", color: "#f4a8c0" },
          { name: "Todd Cremin", email: "todd.cremin@cluely.com", role: "Speaker", color: "#b9a8f4" },
          { name: "Holly Gleason", email: "holly_gleason1972@cluely.com", role: "Speaker", color: "#a8c5f4" },
          { name: "Tomas Hansen", email: "tomas_hansen@cluely.com", role: "Speaker", color: "#f4c7a8" },
        ].map((p) => (
          <div key={p.name} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full" style={{ backgroundColor: p.color }} />
              <div>
                <p className="text-[10.5px] font-semibold leading-tight text-[#2c2f34]">{p.name}</p>
                <p className="text-[9px] leading-tight text-[#9aa0ab]">{p.email}</p>
              </div>
            </div>
            <span className="text-[9.5px] font-medium text-[#9aa0ab]">{p.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenShareCard() {
  return (
    <div className="relative h-[230px] overflow-hidden rounded-2xl bg-[#f5f6fa] p-3">
      <div className="absolute left-3 top-3 z-10 rounded-md bg-[#17191c] px-2 py-1 text-[9px] font-medium text-white">Visible to you</div>
      <div className="absolute right-3 top-3 z-10 rounded-md bg-[#e4e6ea] px-2 py-1 text-[9px] font-medium text-[#4a4f57]">Invisible to others</div>
      <div className="absolute left-3 top-11 z-10 w-[150px] rounded-xl border border-[#2fa86a]/40 bg-white p-2.5 shadow-[0_10px_20px_rgba(30,41,80,0.12)]">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-[#2c2f34]"><Sparkles className="h-2.5 w-2.5" /> AI Response</p>
        <p className="mt-1 text-[8.5px] leading-tight text-[#6b7280]">Add a check for missing <span className="text-[#2f6fed]">userId</span></p>
        <p className="mt-1 text-[8.5px] leading-tight text-[#6b7280]">Also handle <span className="text-[#2f6fed]">data.name</span> safely</p>
      </div>
      <div className="mt-[70px] rounded-xl bg-[#1e1f24] p-3 font-mono text-[8.5px] leading-relaxed text-[#c6c9d0]">
        <div className="mb-1.5 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <p><span className="text-[#7aa2f7]">// Fetch data from</span> API <span className="text-[#7aa2f7]">and display results</span></p>
        <p><span className="text-[#c586c0]">import</span> axios <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">'axios'</span>;</p>
        <p className="mt-1"><span className="text-[#c586c0]">async function</span> <span className="text-[#dcdcaa]">fetchUserData</span>(userId) {"{"}</p>
        <p className="pl-2">try {"{"}</p>
      </div>
    </div>
  );
}

function ChatOverlayCard() {
  return (
    <div className="flex h-[230px] flex-col justify-between rounded-2xl bg-[#f5f6fa] p-3">
      <div className="overflow-hidden rounded-xl bg-gradient-to-br from-[#7b5cff] via-[#c65cd9] to-[#ff8a5c] p-3">
        <div className="space-y-1.5">
          {["Weekend Hangout", "Lena Brooks", "Jordan L."].map((n, i) => (
            <div key={n} className="flex items-center gap-1.5 rounded-md bg-white/90 px-2 py-1">
              <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#c7cad0]" />
              <span className="h-1.5 w-full max-w-[70%] rounded bg-[#d8dae0]" style={{ opacity: 1 - i * 0.15 }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[10px] font-medium text-[#2c2f34] shadow-sm">
        <span className="rounded-md bg-[#f2f4f9] px-1.5 py-0.5">⌘ command</span>
        <span className="rounded-md bg-[#f2f4f9] px-2 py-1">↑</span>
        <span className="rounded-md bg-[#f2f4f9] px-2 py-1">↓</span>
        <span className="rounded-md bg-[#f2f4f9] px-2 py-1">←</span>
        <span className="rounded-md bg-[#f2f4f9] px-2 py-1">→</span>
      </div>
    </div>
  );
}

export function FeedsAnswers() {
  const features = [
    {
      card: <ParticipantsCard />,
      title: "Doesn't join meetings.",
      body: "Cluely never joins your meetings, so there are no bots and no extra people on the guest list.",
    },
    {
      card: <ScreenShareCard />,
      title: "Invisible to screen share.",
      body: "Cluely never shows up in shared screens, recordings, or external meeting tools.",
    },
    {
      card: <ChatOverlayCard />,
      title: "Never in your way.",
      body: "Cluely appears as a translucent and hideable window over all your other applications.",
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <p className="fade-up text-[13.5px] font-semibold text-[#2f6fed]">Undetectable in meetings</p>
      <h2 className="fade-up mt-3 max-w-[560px] text-[28px] font-extrabold leading-[1.2] text-[#17191c] md:text-[32px]">
        Feeds you answers without joining your calls
      </h2>

      <div className="fade-up mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title}>
            {f.card}
            <p className="mt-4 text-[14px] leading-relaxed text-[#4a4f57]">
              <span className="font-semibold text-[#17191c]">{f.title}</span> {f.body}
            </p>
          </div>
        ))}
      </div>

      <div className="fade-up mt-14 border-t border-[#e6e8ee] pt-8">
        <p className="text-[11px] font-semibold tracking-wide text-[#9aa0ab]">WORKS WITH EVERY MEETING PLATFORM</p>
        <div className="mt-5 grid grid-cols-2 gap-x-16 gap-y-4 md:w-fit md:grid-cols-2">
          <span className="flex items-center gap-2 text-[15px] font-medium text-[#2c2f34]"><ZoomIcon className="h-6 w-6" /> Zoom</span>
          <span className="flex items-center gap-2 text-[15px] font-medium text-[#2c2f34]"><SlackIcon className="h-6 w-6" /> Slack</span>
          <span className="flex items-center gap-2 text-[15px] font-medium text-[#2c2f34]"><WebexIcon className="h-6 w-6" /> Webex</span>
          <span className="flex items-center gap-2 text-[15px] font-medium text-[#2c2f34]"><TeamsIcon className="h-6 w-6" /> Microsoft Teams</span>
        </div>
      </div>
    </section>
  );
}
