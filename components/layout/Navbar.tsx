import NavDimensionLink from "./NavDimensionLink";

const navItems = [
  { label: "Experience", href: "#experience", dimension: "01" },
  { label: "Projects", href: "#projects", dimension: "02" },
  { label: "Skills", href: "#skills", dimension: "03" },
  { label: "Contact", href: "#contact", dimension: "04" },
] as const;

export default function Navbar() {
  return (

    <header
      className="
        fixed top-0 left-0 w-full z-40
        overflow-visible
        border-b border-white/10
        bg-[#00206A]/75
        backdrop-blur-xl
        flex justify-center
      "
    >

      <div
        className="
          overflow-visible
          w-full max-w-[1500px]
          px-6 md:px-10 xl:px-16
          py-4 md:py-5
          flex items-center justify-between
        "
      >

        <a
          href="#"
          aria-label="Back to top"
          className="
            flex items-center justify-center
            w-10 h-10 md:w-11 md:h-11
            rounded-sm
            border border-white/50
            bg-white/[0.06]
            text-lg md:text-xl font-bold
            hover:bg-white/[0.12]
            hover:border-white/70
            transition-colors duration-200
          "
        >
          R
        </a>

        <nav
          className="
            overflow-visible
            flex flex-wrap items-center justify-center
            gap-5 md:gap-10
            text-xs md:text-sm
            uppercase
            tracking-[0.15em] md:tracking-[0.2em]
          "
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

      </div>

    </header>
  );
}
