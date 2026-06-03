"use client";

import { useState } from "react";
import Image from "next/image";

import ProjectModal from "./ProjectModal";

interface ProjectCardProps {
  project: any;
}

const cardInsetStyle = { padding: "var(--card-inset)" } as const;

export default function ProjectCard({
  project,
}: ProjectCardProps) {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

      <div
        onClick={() => setIsOpen(true)}
        className="
          cursor-pointer
          rounded-box
          border border-white/20
          bg-white/[0.05]
          backdrop-blur-md
          hover:bg-white/[0.095]
          hover:-translate-y-[2px]
          transition-all duration-200
        "
      >

        <div className="flex flex-col gap-5 max-sm:items-center max-sm:text-center" style={cardInsetStyle}>

          <div
            className="
              h-[150px] sm:h-[200px] w-full shrink-0
              rounded-box
              bg-white/10
              border border-white/10
              overflow-hidden
              relative
            "
            aria-hidden="true"
          >
            {project.thumbnailSrc ? (
              <Image
                src={project.thumbnailSrc}
                alt={`${project.title} thumbnail`}
                fill
                className="object-cover"
                sizes="(min-width: 1280px) 430px, (min-width: 768px) 45vw, 90vw"
                priority={false}
              />
            ) : null}
          </div>

          <div className="flex flex-col">

            <h3 className="text-xl sm:text-3xl font-bold">
              {project.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
              {project.cardSummary ?? project.shortDescription}
            </p>

            <p className="mt-5 font-mono text-cyan-300 uppercase tracking-widest text-sm">
              [{project.status}]
            </p>

          </div>

        </div>

      </div>

      {isOpen && (

        <ProjectModal
          project={project}
          onClose={() => setIsOpen(false)}
        />

      )}

    </>
  );
}
