import { useState } from "react";
import { ChevronDown } from "lucide-react";

const items = [
  {
    q: "Why real-time vs. a regular AI notetaker?",
    a: "Regular notetakers summarize after the fact. Cluely gives you answers, context, and suggestions live, while the conversation is still happening.",
  },
  {
    q: "Who is Cluely for?",
    a: "Anyone in a conversation that matters — sales reps, job seekers, students, and professionals who want real-time support.",
  },
  {
    q: "Is Cluely free?",
    a: "Cluely offers a free tier to get started, with paid plans for advanced usage and enterprise features.",
  },
  {
    q: "How is it invisible in meetings?",
    a: "Cluely never joins your call as a participant or bot, and it's excluded from screen shares and recordings.",
  },
  {
    q: "What languages and apps are supported?",
    a: "Cluely supports major languages and integrates with Zoom, Slack, Webex, Microsoft Teams, and more.",
  },
  {
    q: "Can I talk to customer support?",
    a: "Yes, our support team is available through the Help Center and in-app chat.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24 md:px-10">
      <h2 className="fade-up text-[30px] font-extrabold text-[#17191c] md:text-[32px]">Frequently asked questions</h2>
      <div className="fade-up mt-8">
        {items.map((item, i) => (
          <div key={item.q} className="border-b border-[#e6e8ee]">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between py-5 text-left text-[15px] font-semibold text-[#17191c]"
            >
              {item.q}
              <ChevronDown
                className={`h-4 w-4 text-[#6b7280] transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className="grid overflow-hidden text-[13.5px] leading-relaxed text-[#6b7280] transition-all duration-300"
              style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8">{item.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
