"use client";

import "@/styles/nav-dimension.css";

interface NavDimensionLinkProps {
  href: string;
  label: string;
  dimension: string;
}

export default function NavDimensionLink({
  href,
  label,
  dimension,
}: NavDimensionLinkProps) {
  return (
    <a
      href={href}
      className="nav-dimension-link text-white/60 hover:text-white transition-colors duration-200"
    >
      {label}
      <span className="nav-dimension-link__graphic" aria-hidden="true">
        <span className="nav-dim-row">
          <span className="nav-dim-ext" />
          <span className="nav-dim-track" />
          <span className="nav-dim-ext" />
        </span>
        <span className="nav-dim-label">{dimension}</span>
      </span>
    </a>
  );
}
