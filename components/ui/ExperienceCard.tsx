"use client";

import { useState } from "react";

import ExperienceModal from "./ExperienceModal";

interface ExperienceCardProps {
  experience: any;
}

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

      {/* CARD */}
      <div
        onClick={() => setIsOpen(true)}

        className="
        cursor-pointer

        rounded-3xl

        border border-white/30

        bg-white/[0.05]

        backdrop-blur-md

        p-6

        flex
        flex-col
        gap-5

        min-h-[240px]

        hover:bg-white/[0.08]

        transition-all
        duration-300
      "
      >

        {/* TOP */}
        <div className="flex items-center gap-5">

          {/* LOGO */}
          <div
            className="
            w-20
            h-20

            rounded-2xl

            bg-white/20

            border
            border-white/30
          "
          />

          {/* INFO */}
          <div>

            <h3 className="text-3xl font-bold leading-tight">
              {experience.company}
            </h3>

            <p className="text-white/75 mt-2">
              {experience.role}
            </p>

          </div>

        </div>

        {/* DURATION */}
        <p className="text-cyan-300 font-mono text-sm tracking-wide">
          {experience.duration}
        </p>

        {/* DESCRIPTION */}
        <p className="text-white/70 leading-relaxed">
          {experience.description}
        </p>

      </div>

      {/* MODAL */}
      {isOpen && (

        <ExperienceModal
          experience={experience}
          onClose={() => setIsOpen(false)}
        />

      )}

    </>
  );
}