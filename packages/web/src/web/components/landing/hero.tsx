import { Sparkles } from "lucide-react";
import { FloatingKey } from "./floating-key";
import { MacButton } from "./buttons";

export function Hero() {
  return (
    <section className="relative mx-auto max-w-[1200px] overflow-visible px-6 pb-10 pt-10 text-center md:px-10">
      <FloatingKey icon="up" rotate={-8} className="left-[2%] top-[46%] hidden md:block" size={70} />
      <FloatingKey icon="down" rotate={10} delay={0.6} className="left-[9%] top-[74%] hidden md:block" size={64} />
      <FloatingKey icon="left" rotate={10} delay={0.3} className="right-[4%] top-[36%] hidden md:block" size={70} />
      <FloatingKey icon="cmd" rotate={-8} delay={0.9} className="right-[8%] top-[60%] hidden md:block" size={64} />

      <h1 className="fade-up mx-auto max-w-[640px] text-[44px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#17191c] md:text-[56px]">
        It's like Googling
        <br />
        Mid-Sentence
      </h1>
      <p
        className="fade-up mx-auto mt-5 max-w-[480px] text-[15.5px] leading-relaxed text-[#6b7280]"
        style={{ animationDelay: "0.1s" }}
      >
        Cluely gives you the answers you didn't study for in every
        conversation, without you even having to ask.
      </p>

      <div className="fade-up mt-7" style={{ animationDelay: "0.2s" }}>
        <MacButton />
      </div>

      <div
        className="fade-up relative z-10 mx-auto mt-10 max-w-[520px] rounded-[20px] border border-black/5 bg-white/70 p-6 text-left shadow-[0_20px_50px_rgba(30,41,80,0.08)] backdrop-blur-sm"
        style={{ animationDelay: "0.3s" }}
      >
        <p className="text-[13.5px] font-medium text-[#9aa0ab]">
          <Sparkles className="mr-1 inline h-3 w-3" />Question: "Why would I even use Cluely?"
        </p>
        <p className="mt-4 text-[13.5px] leading-relaxed text-[#565c66]">
          Cluely is a <span className="font-semibold text-[#2c2f34]">real-time</span> AI that gives you the power to search anything
          during meetings, without anyone knowing. Facts about people,
          definitions, news, technical topics, and anything you've ever talked
          about before. If it exists online, Cluely can find it for you, and will tell
          you exactly when you need it.
        </p>
        <p className="mt-4 text-[13.5px] text-[#565c66]">
          Suggestion: <span className="font-semibold text-[#2c2f34]">Scroll down to see Cluely in action.</span>
        </p>
      </div>
    </section>
  );
}
