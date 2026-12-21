
"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter((section): section is Element => section !== null);

      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-5">
      <div className="container flex items-center justify-between gap-3">

        {/* Main Glass Navbar */}
        <nav className="flex min-w-0 flex-1 items-center justify-between rounded-full border border-white/70 bg-white/65 px-5 py-3 shadow-lg backdrop-blur-xl">

          {/* Logo */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="font-serif text-4xl font-bold italic tracking-[-3px]">
              M<span className="text-[#D9794E]">A</span>
            </span>

            <span className="hidden text-sm font-semibold tracking-wide sm:block">
              Mohammad Ali
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? "!bg-[#111111] !text-white shadow-md"
                      : "text-[#333333] hover:bg-white/80 hover:text-[#D9794E]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/80 xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

     {/* Download CV */}
<a
  href="/cv.pdf"
  download
  className="flex shrink-0 items-center gap-2 rounded-full !bg-[#111111] px-4 py-3 text-xs font-semibold !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:!bg-[#D9794E] sm:px-5"
>
  <span className="hidden sm:inline">Download CV</span>
  <span className="sm:hidden">CV</span>
  <Download size={15} />
</a>
      </div>

      {/* Mobile Menu */}
      <div
        className={`container overflow-hidden transition-all duration-300 ease-in-out xl:hidden ${
          menuOpen
            ? "mt-3 max-h-[500px] opacity-100"
            : "pointer-events-none mt-0 max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-3xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`mb-1 block rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#111111] text-white"
                    : "text-[#333333] hover:bg-[#F4D9C9] hover:text-[#D9794E]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
