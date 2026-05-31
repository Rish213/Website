const placeholderProject = {
  shortDescription: "Short description placeholder",
  fullDescription:
    "Full project description placeholder. Add technical overview, system architecture, design decisions, and results here.",
  techStack: ["Placeholder"],
  media: [] as string[],
};

export const projects = [
  {
    title: "picoWorks",
    status: "in-progress",
    shortDescription: "Intelligent robotic communication system",
    fullDescription:
      "Custom robotic communication architecture focused on low-latency modular systems.",
    techStack: ["STM32", "ROS2", "Python"],
    media: [],
  },
  {
    title: "Nano FPV Drone",
    status: "prototype",
    shortDescription: "Custom STM32 flight controller",
    fullDescription:
      "Designed and developed a nano FPV platform with custom embedded electronics and tuning workflows.",
    techStack: ["STM32", "KiCad", "PID Control"],
    media: [],
  },
  {
    title: "PID Optimization Tool",
    status: "research",
    shortDescription: "Control tuning visualization",
    fullDescription:
      "Visualization tool for PID response analysis and tuning optimization workflows.",
    techStack: ["Python", "MATLAB"],
    media: [],
  },
  {
    title: "title",
    status: "status",
    ...placeholderProject,
  },
  {
    title: "title",
    status: "status",
    ...placeholderProject,
  },
  {
    title: "title",
    status: "status",
    ...placeholderProject,
  },
  {
    title: "title",
    status: "status",
    ...placeholderProject,
  },
];
