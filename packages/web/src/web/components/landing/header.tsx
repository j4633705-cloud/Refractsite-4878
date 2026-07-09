import { CluelyMark } from "./icons";

export function Header() {
  return (
    <header className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6 md:px-10">
      <div className="flex items-center gap-2 text-[15px] font-semibold text-[#17191c]">
        <CluelyMark className="h-4 w-4" />
        <span>Cluely</span>
      </div>
      <nav className="hidden items-center gap-8 text-[13.5px] font-medium text-[#4a4f57] md:flex">
        <a href="#pricing" className="hover:text-black">Pricing</a>
        <a href="#enterprise" className="hover:text-black">Enterprise</a>
        <a href="#careers" className="hover:text-black">Careers</a>
        <a href="#help" className="hover:text-black">Help Center</a>
      </nav>
      <a
        href="#get-started"
        className="flex items-center gap-1.5 rounded-full bg-[#121316] px-4 py-2 text-[13px] font-medium text-white shadow-sm transition hover:bg-black"
      >
        <svg viewBox="0 0 384 512" className="h-3.5 w-3.5 fill-white">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 0 184.5 0 273.4c0 26.3 4.8 53.5 14.4 81.5 12.8 37 59 127.6 107.2 126.1 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-83.1 102.6-120.2-65.2-30.7-57.7-90-57.7-92.1zM254.5 65.2c26.9-32 24.5-61.2 23.7-71.7-23.8 1.4-51.4 16.3-67.1 34.6-17.3 19.4-27.5 43.5-25.3 70.5 25.6 2 48.9-10.9 68.7-33.4z" />
        </svg>
        Get Started for Free
      </a>
    </header>
  );
}
