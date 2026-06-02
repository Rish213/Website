"use client";

import { useState } from "react";

import Modal from "./Modal";

interface BlueprintCardProps {
  title: string;
  subtitle: string;
  duration: string;
}

export default function BlueprintCard({
  title,
  subtitle,
  duration,
}: BlueprintCardProps) {

  const [open, setOpen] = useState(false);

  return (

    <>
      {/* CARD */}
      <div
        onClick={() => setOpen(true)}
        className="
        group
        relative

        w-full
        min-h-[320px]

        rounded-box
        border
        border-white/30

        bg-white/[0.04]
        backdrop-blur-sm

        overflow-hidden

        cursor-pointer

        transition-all
        duration-300

        hover:bg-white/[0.06]
        hover:border-white/50
        hover:-translate-y-1
      "
      >

        {/* IMAGE AREA */}
        <div
          className="
          h-[200px]

          border-b
          border-white/20

          bg-gradient-to-br
          from-white/[0.08]
          to-white/[0.02]
        "
        />

        {/* CONTENT */}
        <div className="p-6 flex flex-col gap-3">

          <h3
            className="
            text-2xl
            font-bold
            tracking-wide
            text-white
          "
          >
            {title}
          </h3>

          <p
            className="
            text-white/65
            leading-relaxed
            text-sm
          "
          >
            {subtitle}
          </p>

          <p className="text-sm text-white/50 mt-2">
            {duration}
          </p>

        </div>

        {/* CORNER DETAIL */}
        <div
          className="
          absolute
          top-4
          right-4

          w-3
          h-3

          rounded-full
          border
          border-white/40
        "
        />

      </div>

      {/* MODAL */}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={title}
      >

        <div className="space-y-10">

          {/* OVERVIEW */}
          <div>

            <h3 className="text-2xl font-bold mb-4">
              Overview
            </h3>

            <p className="leading-relaxed text-black/75">
              Add project description here later.
            </p>

          </div>

          {/* TECH STACK */}
          <div>

            <h3 className="text-2xl font-bold mb-4">
              Tech Stack
            </h3>

            <div className="flex flex-wrap gap-3">

              <div className="px-4 py-2 border border-black/20 rounded-box">
                STM32
              </div>

              <div className="px-4 py-2 border border-black/20 rounded-box">
                KiCad
              </div>

              <div className="px-4 py-2 border border-black/20 rounded-box">
                ROS2
              </div>

            </div>

          </div>

          {/* IMAGE PLACEHOLDER */}
          <div>

            <h3 className="text-2xl font-bold mb-4">
              Media
            </h3>

            <div
              className="
              h-[400px]

              rounded-box

              border
              border-black/10

              bg-black/5
            "
            />

          </div>

        </div>

      </Modal>

    </>
  );
}