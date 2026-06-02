const emptySections = {
  responsibilities: [] as string[],
  achievements: [] as string[],
  tools: [] as string[],
  learning: [] as string[],
  media: [] as string[],
};

export const projects = [
  {
    title: "picoWorks",
    status: "in-progress",
    shortDescription: "Intelligent robotic communication system",
    cardSummary: "Intelligent robotic communication system",
    modalOverview:
      "picoWorks is an intelligent communication and perception system designed to solve the “Impossible Trade-off” in robotics: long-range control vs high-bandwidth data. It combines a lightweight onboard “Air Module” with a high compute “Ground Module,” enabling real-time AI perception, telemetry, and actuation over constrained links. The architecture is built around a simple principle: Transmit answers, not video. This allows small robots and drones to operate beyond visual line of sight (BVLOS) using only essential, compressed intelligence.",
    thumbnailSrc: "/images/projects/picoWorks/image.png",
    mediaFolder: "/images/projects/picoWorks",
    responsibilities: [
      "Build a unified Air ↔ Ground intelligent link capable of perception, control, and telemetry.",
      "Offload heavy compute (AI inference) to a ground station for high performance on minimal onboard hardware.",
      "Demonstrate a full Perceive → Decide → Act hardware-in-the-loop (HITL) loop.",
      "Develop picoVisuals, a modular GCS for AI-enabled robotics.",
      "Prepare v0.2 hardware based on RPi CM4 + IMU + LoRa/ELRS radio."
    ],
    achievements: [
      "Developed picoVisuals GCS, a multi-threaded application featuring: Real-time YOLO Detection, Custom glass-cockpit HUD, Modular message control and telemetry, AUTO-track control loop",
      "Built Air Module (v0.1 POC) using: ESP32-CAM (video feed), MPU6050 (IMU + attitude estimation), Arduino (motor/servo control + telemetry), Wi-Fi/UDP as temporary radio link",
      "Achieved full closed-loop autonomy demo: AI detects object on GCS, System computes pixel error + servo command, Servo physically tracks moving object, Real hardware-in-the-loop (HITL) validation",
      "Integrated object tracking with: Multi-label robustness , Smooth gain + filtering for servo actuation"
    ],
    tools: ["YOLOv11", "ESP32", "Arduino Uno", "Python", "MPU6050"],
    learning: [
      "Built a strong understanding of robot perception pipelines",
      "Learned to design real-time, multi-threaded control systems",
      "Gained experience integrating AI inference with physical actuators",
      "Developed comfort with HITL testing and real hardware feedback loops",
      "Improved system-level thinking: architecture, comms, telemetry, UI/UX",
      "Learned practical challenges of embedded-to-GCS communication"
    ],
    media: [
      "/images/projects/picoWorks/image.png",
      "/images/projects/picoWorks/image1.jpg",
      "/images/projects/picoWorks/video.mp4",
    ]
    
  },
  {
    title: "OpenPocket",
    status: "in-progress",
    shortDescription: "Open-sourced FPV radio controller",
    cardSummary: "Open-sourced FPV radio controller",
    modalOverview:
      "OpenPocket is an open source, affordable all-in-one FPV transmitter. It combines an ELRS 2.4 GHz radio transmitter with an integrated 5.8 GHz analog video receiver and a local display, all in a compact handheld form factor. The concept is built around proven, commodity hardware to keep the bill of materials cost low and community reproducibility high.",
    thumbnailSrc: "/images/projects/OpenPocket/image1.png",
    mediaFolder: "/images/projects/OpenPocket",
    responsibilities: [
      "Designed compact enclosure concepts and internal layouts for integrated FPV display systems.",
      "Developed CAD models and mounting solutions for LCDs, VRX modules, antennas, and power electronics.",
      "Optimized packaging constraints around battery placement, gimbals, cooling, and wiring paths.",
      "Explored hinge and folding display mechanisms for improved portability and ergonomics.",
      "Worked on system-level integration planning including power distribution, VRX positioning, and modular accessibility.",
      "Collaborated with contributors on hardware architecture decisions for analog FPV integration and future expandability."
    ],
    achievements: [
      "Created multiple functional CAD concepts integrating a 5-inch display and analog VRX into a compact handheld controller.",
      "Improved internal space utilization while maintaining accessibility for upgrades and maintenance.",
      "Contributed toward an open-source hardware ecosystem focused on affordable and modular FPV ground systems."
    ],
    tools: [
      "Fusion360",
      "Embedded Systems",
      "System Integration",
      "Mechanical Design",
      "CAD",
      "FPV Systems",
    ],
    learning: [
      "Developed a deeper understanding of analog FPV video systems, display pipelines, and VRX integration.",
      "Learned practical hardware packaging tradeoffs involving RF systems, thermals, power electronics, and ergonomics.",
      "Explored compact embedded product design workflows for open-source hardware development.",
      "Improved cross-domain collaboration skills while working alongside contributors focused on firmware, RF, and electronics."
    ],
    media: [
      "/images/projects/OpenPocket/image.png",
    ]
  },
  {
    title: "SAE DDC 2023",
    status: "Competition",
    shortDescription: "UAV capable of carrying high payloads",
    cardSummary: "UAV capable of carrying high payloads",
    modalOverview:
      "SAE DDC is a national-level competition where teams design, develop, and demonstrate drones to complete specific mission profiles. I participated as the mechanical designer and vice-captain and worked on a UAV capable of carrying high payloads with reliable flight performance.",
    thumbnailSrc: "/images/projects/SAE-DDC-2023/image.png",
    mediaFolder: "/images/projects/SAE-DDC-2023",
    responsibilities: [
      "Led the design and fabrication of a high-payload UAV using balsa wood, aluminum rods, and MDF.",
      "Created UAV components in Fusion 360, ensuring precise dimensions and proper CG balancing.",
      "Conducted aerodynamic analyses in XFLR5 and Ansys to validate performance and stability.",
      "Utilized laser cutting and 3D printing for precise fabrication and rapid prototyping.",
      "Performed flight tests to assess structural integrity and performance under load."
    ],
    achievements: [
      "Built a UAV capable of carrying X kg payload while maintaining stable flight performance.",
      "Balanced strength and weight by combining traditional and modern materials.",
      "Successfully integrated all subsystems and completed testing within tight competition deadlines."
    ],
    tools: [
      "Fusion360",
      "MATLAB",
      "Ansys",
      "Laser Cutting",
      "3D Printing",
      "Soldering",
      "System Integration & Testing",
      "XFLR5",
    ],
    learning: [
      "Gained expertise in material selection and balancing strength-to-weight ratio.",
      "Developed leadership and project management skills in a fast-paced competition environment.",
      "Improved troubleshooting and optimization skills for UAV aerodynamics."
    ],
    media: [
      "/images/projects/SAE-DDC-2023/image.png",
      "/images/projects/SAE-DDC-2023/image1.jpg",
    ]
  },
  {
    title: "CANSAT India 2024",
    status: "Competition",
    shortDescription: "Satellite to collect atmospheric data",
    cardSummary: "Satellite to collect atmospheric data",
    modalOverview:
      "CANSAT is a national-level competition where teams design, develop, and demonstrate small satellites to complete specific mission profiles. I participated as the mechanical designer and worked on a satellite capable of carrying high payloads with reliable flight performance.",
    thumbnailSrc: "/images/projects/CANSAT-India-2024/image.png",
    mediaFolder: "/images/projects/CANSAT-India-2024",
    responsibilities: [
      "Selected lightweight and durable materials for the CanSat airframe and descent system.",
      "Designed a single-skin paraglider system using Singleskin software to control descent speed and improve stability.",
      "Developed detailed 3D models in Fusion 360, ensuring aerodynamic efficiency and structural strength.",
      "Implemented a reliable deployment mechanism to ensure consistent and safe CanSat release.",
      "Integrated reaction wheels to enhance flight stability during descent, improving data accuracy.",
      "Conducted simulations to test aerodynamic and structural performance and refine design parameters.",
      "Coordinated with the electronics team to integrate sensors and data acquisition systems."
    ],
    achievements: [
      "Built a CanSat that achieved stable, controlled descent and met competition requirements.",
      "Optimized the paraglider to minimize drift and ensure safe landing.",
      "Delivered a fully integrated prototype on schedule.",
      "Integrated reaction wheels to reduce oscillations, improving data quality."
    ],
    tools: [
      "Fusion360",
      "Ansys",
      "SingleSkin",
      "Laser Cutting",
      "3D Printing",
      "System Integration & Testing",
    ],
    learning: [
      "Developed skills in integrating mechanical and electronic systems.",
      "Gained experience in aerodynamic analysis and descent control.",
      "Learned to balance design, testing, and documentation under competition pressure."
    ],
    media: [
      "/images/projects/CANSAT-India-2024/image.png",
      "/images/projects/CANSAT-India-2024/image1.jpg",
    ]
  },
  {
    title: "IMU Calibration Tool",
    status: "Research",
    shortDescription: "IMU calibration workflow and tooling",
    cardSummary: "IMU calibration workflow and tooling",
    modalOverview: "Add project overview.",
    thumbnailSrc: "/images/projects/IMU-Calibration-Tool/image.png",
    mediaFolder: "/images/projects/IMU-Calibration-Tool",
    responsibilities: [
      "Designed and implemented the GUI using MATLAB App Designer.",
      "Integrated drag-and-drop data import and .mat file handling.",
      "Created interactive plots showing sensor data before and after calibration.",
      "Developed calibration algorithms for bias and scale factor correction.",
      "Implemented save/load features for calibration profiles."
    ],
    achievements: [
      "Delivered a complete calibration workflow in a single app.",
      "Simplified calibration tasks for engineers and testers.",
      "Improved sensor accuracy and usability with clear visualizations."
    ],
    tools: [
      "MATLAB", "Simulink"
    ],
    learning: [
      "Gained hands-on experience in GUI development.",
      "Learned the intricacies of IMU calibration, including error modeling and correction.",
      "Improved skills in developing engineering tools that bridge code and user experience."      
    ],
    media: [
      "/images/projects/IMU-Calibration-Tool/image.png",
      "/images/projects/IMU-Calibration-Tool/image1.png",
    ]
  },
  {
    title: "PID Control Optimazation Using Particle Swarm Optimization",
    status: "Research",
    shortDescription: "PID tuning via particle swarm optimization",
    cardSummary: "PID tuning via particle swarm optimization",
    modalOverview: "Add project overview.",
    thumbnailSrc: "/images/projects/PID-Control-Optimization-PSO/image.png",
    mediaFolder: "/images/projects/PID-Control-Optimization-PSO",
    responsibilities: [
      "Developed a MATLAB script that implements PSO to search for optimal PID gains.",
      "Designed an objective function combining multiple performance metrics.",
      "Integrated the PID gains into a UAV flight control simulation.",
      "Visualized PSO convergence over iterations.",
      "Compared step response plots to baseline controllers.",
      "Documented the entire process for reproducibility.",
    ],
    achievements: [
      "Automated the PID tuning process, reducing manual trial-and-error.",
      "Improved control performance with lower overshoot, faster settling time, and minimal steady-state error.",
      "Developed a reusable framework for future UAV tuning.",
    ],
    tools: [
      "MATLAB", "Simulink",],
    learning: [
      "Learned to balance competing performance metrics in a single objective function.",
      "Gained hands-on experience implementing PSO for control problems.",
      "Improved skills in simulation and algorithm design.",
      "Developed a deeper understanding of UAV flight dynamics.",
    ],
    media: [
      "/images/projects/PID-Control-Optimization-PSO/image.png",
      "/images/projects/PID-Control-Optimization-PSO/image1.png",
      "/images/projects/PID-Control-Optimization-PSO/image2.png",
      "/images/projects/PID-Control-Optimization-PSO/image3.png",
      "/images/projects/PID-Control-Optimization-PSO/image4.png",
      "/images/projects/PID-Control-Optimization-PSO/image5.png",
    ]
  },
  {
    title: "Technoxian 2022",
    status: "Competition",
    shortDescription: "High-payload competition UAV",
    cardSummary: "High-payload competition UAV",
    modalOverview:
      "TechnoXian is an international-level drone competition that challenges teams to design and build high-performance UAVs capable of completing specific mission objectives. I participated as a UAV engineer, focusing on building a high-payload UAV optimized for strength, stability, and performance.",
    thumbnailSrc: "/images/projects/Technoxian-2022/TechnoxianPlane.png",
    mediaFolder: "/images/projects/Technoxian-2022",
    responsibilities: [
      "Led the design and fabrication of a UAV capable of carrying a high payload.",
      "Selected lightweight but durable materials (balsa wood, aluminum rods, MDF) to optimize structural strength and weight.",
      "Designed UAV components in Fusion 360, ensuring precise dimensions and proper CG balance.",
      "Conducted aerodynamic simulations in XFLR5 to evaluate lift, drag, and stability.",
      "Applied Ansys simulations to assess structural integrity under different load conditions.",
      "Utilized laser cutting and 3D printing to fabricate structural parts and custom components.",
      "Conducted flight tests to validate performance and stability under competition conditions.",
    ],
    achievements: [
      "Successfully developed a UAV capable of carrying a high payload while maintaining stable flight.",
      "Delivered a design that combined traditional materials with advanced fabrication techniques.",
      "Ensured precise component integration and structural alignment, resulting in reliable flight performance.",
      "Completed the project within competition deadlines while meeting mission requirements.",
    ],
    tools: [
      "Fusion 360",
      "XFLR5",
      "Ansys",
      "Laser Cutting",
      "3D Printing",
      "Hot Wiring",
    ],
    learning: [
      "Improved skills in balancing weight and strength through careful material selection.",
      "Gained experience in aerodynamic analysis and simulation, bridging design with real-world performance.",
      "Developed problem-solving skills to overcome manufacturing challenges and assembly issues.",
      "Strengthened team collaboration and project management in a high-pressure competition environment.",
    ],
    media: [
      "/images/projects/Technoxian-2022/TechnoxianPlane.png",
      "/images/projects/Technoxian-2022/TechnoxianTeam.jpg",
    ],
  },
];
