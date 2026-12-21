
import { ArrowUp } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/70 bg-[#EAE8ED]/90">
      <div className="container flex flex-col items-center justify-between gap-6 py-6 lg:flex-row">

        {/* BRAND */}
        <a
          href="#home"
          className="flex items-center gap-4"
        >
     <span className="font-serif text-4xl font-bold italic tracking-[-3px]">
  M<span className="text-[#D9794E]">A</span>
</span>

          <span className="text-sm font-bold text-[#171717]">
            Mohammad Ali
          </span>
        </a>

        {/* COPYRIGHT */}
        <p className="text-center text-xs font-medium text-[#55555B] sm:text-sm">
          © {new Date().getFullYear()} Mohammad Ali. All rights reserved.
        </p>

        {/* NAVIGATION */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xs font-medium text-[#333338] transition-colors duration-300 hover:text-[#D9794E]"
            >
              {item.name}
            </a>
          ))}

          {/* BACK TO TOP */}
          <a
            href="#home"
            aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9794E]"
          >
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
