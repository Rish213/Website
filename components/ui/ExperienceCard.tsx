"use client";

import { useState } from "react";
import Image from "next/image";

import ExperienceModal from "./ExperienceModal";

interface ExperienceCardProps {
  experience: any;
}

const cardInsetStyle = { padding: "var(--card-inset)" } as const;

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

      <div
        onClick={() => setIsOpen(true)}
        className="
          cursor-pointer
          rounded-box
          border border-white/30
          bg-white/[0.05]
          backdrop-blur-md
          hover:bg-white/[0.095]
          hover:-translate-y-[2px]
          transition-all duration-200
        "
      >

        <div className="flex flex-col gap-4 max-sm:items-center" style={cardInsetStyle}>

          <div className="flex items-start gap-4 sm:gap-8 max-sm:flex-col max-sm:items-center max-sm:text-center">

            <div
              className={`
                shrink-0 w-14 h-14 sm:w-20 sm:h-20
                rounded-box
                border border-white/30
                overflow-hidden
                relative
                ${experience.logoBgWhite ? "bg-white" : "bg-white/20"}
              `}
            >
              {experience.logoSrc ? (
                <Image
                  src={experience.logoSrc}
                  alt={`${experience.company} logo`}
                  fill
                  className={`object-contain ${experience.logoBgWhite ? "p-1.5" : "p-2"}`}
                  sizes="80px"
                  priority={false}
                />
              ) : null}
            </div>

            <div className="min-w-0 pt-1 max-sm:pt-0">

              <h3 className="text-xl sm:text-3xl font-bold leading-tight">
                {experience.company}
              </h3>

              <p className="text-white/75 mt-2">
                {experience.role}
              </p>

            </div>

          </div>

          <p className="text-cyan-300 font-mono text-sm tracking-wide">
            {experience.duration}
          </p>

          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            {experience.cardSummary}
          </p>

        </div>

      </div>

      {isOpen && (

        <ExperienceModal
          experience={experience}
          onClose={() => setIsOpen(false)}
        />

      )}

    </>
  );
}
