import { MacButton, WindowsButton } from "./buttons";

export function Cheat() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24 md:px-10">
      <p className="fade-up text-[16px] font-semibold text-[#17191c]">It's time to cheat</p>
      <div className="fade-up mt-2 select-none text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] md:text-[54px]">
        <p className="text-[#d6d9e0]">
          Interviews. <span className="text-[#17191c]">Sales calls.</span>
        </p>
        <p className="text-[#d6d9e0]">Homework. Meetings.</p>
        <p className="text-[#d6d9e0]">Really everything.</p>
      </div>
      <div className="fade-up mt-8 flex flex-wrap gap-3">
        <MacButton />
        <WindowsButton />
      </div>
    </section>
  );
}
