"use client";

import { useState } from "react";

import ProjectModal from "./ProjectModal";

interface ProjectCardProps {
  project: any;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

      {/* CARD */}
      <div
        onClick={() => setIsOpen(true)}

        className="
        cursor-pointer

        rounded-3xl

        border
        border-white/20

        bg-white/[0.05]

        backdrop-blur-md

        overflow-hidden

        min-h-[320px]

        hover:bg-white/[0.08]

        transition-all
        duration-300
      "
      >

        {/* IMAGE PLACEHOLDER */}
        <div
          className="
          h-[220px]

          bg-white/10

          border-b
          border-white/10
        "
        />

        {/* CONTENT */}
        <div className="p-6">

          <h3 className="text-3xl font-bold">
            {project.title}
          </h3>

          <p className="mt-3 text-white/70 leading-relaxed">
            {project.shortDescription}
          </p>

          <p
            className="
            mt-5

            text-cyan-300

            uppercase
            tracking-wide
            text-sm
          "
          >
            [{project.status}]
          </p>

        </div>

      </div>

      {/* MODAL */}
      {isOpen && (

        <ProjectModal
          project={project}
          onClose={() => setIsOpen(false)}
        />

      )}

    </>
  );
}