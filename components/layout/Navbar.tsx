"use client";

import { useEffect, useState } from "react";

import NavDimensionLink from "./NavDimensionLink";

const navItems = [
  { label: "Experience", href: "#experience", dimension: "01" },
  { label: "Projects", href: "#projects", dimension: "02" },
  { label: "Skills", href: "#skills", dimension: "03" },
  { label: "Contact", href: "#contact", dimension: "04" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {menuOpen ? (
        <button
          type="button"
          className="
            md:hidden fixed inset-0 z-40
            bg-[#000818]/55 backdrop-blur-[3px]
          "
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}

      <header
        className="
          fixed top-0 left-0 w-full z-50
          flex flex-col
          border-b border-white/10
          bg-[#00206A]/75
          backdrop-blur-xl
        "
      >
        <div className="flex justify-center w-full">
          <div
            className="
              w-full max-w-[1500px]
              px-7 sm:px-8 md:px-10 xl:px-16
              py-3.5 sm:py-4 md:py-5
              flex items-center justify-between gap-4
            "
          >
            <a
              href="#"
              aria-label="Back to top"
              onClick={closeMenu}
              className="
                flex items-center justify-center shrink-0
                w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                rounded-sm
                border border-white/50
                bg-white/[0.06]
                text-base sm:text-lg md:text-xl font-bold
                hover:bg-white/[0.12]
                hover:border-white/70
                transition-colors duration-200
              "
            >
              R
            </a>

            <nav
              className="
                hidden md:flex
                items-center justify-center
                gap-10
                text-sm
                uppercase
                tracking-[0.2em]
              "
              aria-label="Primary"
            >
              {navItems.map((item) => (
                <NavDimensionLink
                  key={item.label}
                  href={item.href}
                  label={item.label}
                  dimension={item.dimension}
                />
              ))}
            </nav>

            <button
              type="button"
              className="
                md:hidden
                flex flex-col justify-center items-center
                w-9 h-9 sm:w-10 sm:h-10 shrink-0
                rounded-sm
                border border-white/40
                bg-white/[0.06]
                gap-1.5
                hover:bg-white/[0.12]
                transition-colors duration-200
              "
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                className={`block h-0.5 w-[1.125rem] bg-white transition-transform duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-[1.125rem] bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-[1.125rem] bg-white transition-transform duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-nav"
            className="
              md:hidden w-full
              border-t border-white/15
              bg-[#001a6e]/97
              shadow-[0_12px_40px_rgba(0,0,0,0.35)]
            "
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <ul className="flex flex-col items-center px-7 sm:px-8 py-4 gap-0">
              {navItems.map((item) => (
                <li key={item.label} className="w-full max-w-[22rem]">
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="
                      flex items-center justify-center gap-3
                      py-3.5
                      text-[0.95rem] font-semibold uppercase tracking-[0.16em]
                      text-white/90 hover:text-white
                      border-b border-white/10
                      transition-colors duration-200
                    "
                  >
                    <span className="font-mono text-cyan-300 text-xs shrink-0">
                      {item.dimension}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
