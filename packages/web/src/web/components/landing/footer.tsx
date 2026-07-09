import { Github, Instagram, MessageSquare, Twitter } from "lucide-react";
import { FloatingKey } from "./floating-key";
import { MacButton, WindowsButton } from "./buttons";
import { CluelyMark } from "./icons";

const columns = [
  {
    title: "Use Cases",
    links: ["Sales", "Support", "Consulting", "Recruiting"],
  },
  {
    title: "Enterprise",
    links: ["Cluely for Enterprise", "Enterprise Security", "Vendor Profile", "ROI Calculator", "Book A Demo"],
  },
  {
    title: "Resources",
    links: ["Pricing", "Manifesto", "Press", "Careers", "Bug Bounty"],
  },
  {
    title: "Support",
    links: ["Help Center", "Contact Us"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Data Processing Agreement", "Subprocessors"],
  },
];

const badges = ["SOC 2", "SOC 2", "ISO", "GDPR", "CCPA", "HIPAA"];

export function Footer() {
  return (
    <section className="relative mx-auto max-w-[1200px] overflow-hidden px-6 pb-10 pt-20 md:px-10">
      <FloatingKey icon="left" rotate={12} className="right-[8%] top-2 hidden md:block" size={72} />
      <FloatingKey icon="cmd" rotate={-8} delay={0.5} className="right-[18%] top-[110px] hidden md:block" size={64} />

      <div className="fade-up relative z-10">
        <h3 className="text-[22px] font-bold text-[#17191c]">Meeting AI that helps during the call, not after.</h3>
        <p className="mt-1 text-[15px] text-[#6b7280]">Try Cluely on your next meeting today.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <MacButton />
          <WindowsButton />
        </div>
      </div>

      <div className="fade-up mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[#e6e8ee] pt-12 md:grid-cols-6">
        <div className="col-span-2 flex items-center gap-2 text-[15px] font-semibold text-[#17191c] md:col-span-1">
          <CluelyMark className="h-4 w-4" />
          Cluely
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-[13px] font-semibold text-[#17191c]">{col.title}</p>
            <ul className="mt-3 space-y-2.5">
              {col.links.map((l) => (
                <li key={l} className="text-[13px] text-[#6b7280] hover:text-black">
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="fade-up mt-10 flex items-center gap-2 rounded-full bg-[#eef1f7] px-3 py-1.5 text-[11.5px] font-medium text-[#4a4f57] w-fit">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2fa86a]" /> All systems operational
      </div>

      <div className="fade-up mt-6 flex flex-wrap items-center gap-3">
        {badges.map((b, i) => (
          <div
            key={`${b}-${i}`}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d8dae0] text-[8px] font-bold text-[#4a4f57]"
          >
            {b}
          </div>
        ))}
      </div>
      <p className="fade-up mt-3 text-[11px] text-[#9aa0ab]">
        *In observation period for SOC 2 Type II compliance. List of <a href="#" className="text-[#2f6fed]">subprocessors</a>.
      </p>

      <div className="fade-up mt-8 flex items-center justify-between border-t border-[#e6e8ee] pt-6 text-[12px] text-[#9aa0ab]">
        <p>© 2025 Cluely. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Twitter className="h-4 w-4" />
          <MessageSquare className="h-4 w-4" />
          <Instagram className="h-4 w-4" />
          <Github className="h-4 w-4" />
        </div>
      </div>
    </section>
  );
}
