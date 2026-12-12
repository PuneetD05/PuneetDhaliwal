// ─────────────────────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
//  Everything the site displays comes from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Puneet Dhaliwal",
  role: "Mechanical Engineering Student",
  // Short, recruiter-facing intro line.
  tagline:
    "I design it in CAD, prove it with analysis, then build it with my own hands — from CFD-tuned race-car bodywork to a 3-speed go-kart gearbox and a hand-soldered power supply.",
  location: "Toronto, ON",
  email: "Puneetdhaliwal05@gmail.com",
  phone: "289-388-4159",
  // Photo collage in the hero (decorative, not clickable) — 3×3 grid, so keep 9 files from /public.
  heroMosaic: [
    "supermileage-sanding.jpg",
    "powersupply-pcb.jpg",
    "utsm-cfd.jpg",
    "soldering.jpg",
    "gokart-2.jpg",
    "rocket-launch.jpg",
    "gokart-grinding.jpg",
    "utsm-carbon-1.jpg",
    "servo-prototype.jpg",
  ],
  photo: "headshot.jpg", // main About photo (in /public)
  photoCasual: "about-nyc.jpg", // smaller second photo under the headshot
  resumeUrl: "Puneet-Dhaliwal-Resume.pdf", // lives in /public — recruiters can download it
  socials: {
    linkedin: "https://www.linkedin.com/in/puneet-dhaliwal-032b202a6",
  },
};

export const education = {
  school: "University of Toronto — St. George Campus",
  degree: "B.A.Sc. Mechanical Engineering + PEY Co-op",
  detail: "Expected May 2028",
  honours: "Dean's Honour List (Fall 2024) · $5,000 Entrance Scholarship",
  courses:
    "Mechanical Design · Thermodynamics · Manufacturing · Fluid Dynamics · Materials Science",
  certifications:
    "Certified SOLIDWORKS Associate (CSWA, 2024) · Basic Machining, George Brown (2024) · MATLAB Onramp (2023)",
};

export const about = [
  "I'm a mechanical engineering student at the University of Toronto who's happiest with a hard problem in front of me and a deadline on the calendar. What I love most is the full loop — sketching an idea, refining it in CAD, simulating it, then actually building and testing the real thing.",
  "I'm currently a Mechanical Design Engineer intern at Intero Integrity. Before that I worked on composite aero-structures for U of T Supermileage and on the drivetrain for U of T Formula Racing, and I machined aerospace and medical parts to ±0.01 mm at EM Dynamics. Across my own projects I've led teams, owned budgets, and, above all, shipped hardware that works.",
];

// Roles — shown as a compact one-line list under the project tiles
// (full bullets live in the résumé). "project" links a role to its page.
export const experience = [
  { role: "Mechanical Design Engineer Intern", org: "Intero Integrity", location: "Toronto, ON", period: "May 2026 – Present", project: "intero" },
  { role: "Aerostructural Team Member", org: "University of Toronto Supermileage", location: "Toronto, ON", period: "Apr 2025 – Apr 2026", project: "supermileage" },
  { role: "Drivetrain Team Member", org: "University of Toronto Formula Racing (UTFR)", location: "Toronto, ON", period: "Sep 2024 – May 2025" },
  { role: "CNC Machine Operator", org: "EM Dynamics", location: "Scarborough, ON", period: "May 2024 – Sep 2025", project: "em-dynamics" },
];


// Skills, mechanical-engineering focused.
export const skills = [
  {
    category: "Design & CAD",
    items: ["SolidWorks (CSWA Certified)", "AutoCAD", "GD&T", "Technical Drawing"],
  },
  {
    category: "Simulation & Analysis",
    items: ["Ansys Fluent (CFD)", "FEA", "MATLAB", "LTspice"],
  },
  {
    category: "Manufacturing",
    items: ["CNC Machining", "Waterjet Cutting", "Composite Layup", "Welding", "3D Printing (SLS)", "Soldering"],
  },
  {
    category: "Programming",
    items: ["C", "Java", "Python"],
  },
  {
    category: "Professional",
    items: ["Project Management", "Gantt Scheduling", "Teamwork", "Communication"],
  },
];

// ── Projects ──────────────────────────────────────────────────
// Each has its own page at /projects/<slug>.
//  - tagline:   one-liner shown on the home card
//  - overview:  paragraph(s) for the project page
//  - highlights: bullet points of what you actually did / achieved
//  - images:    files in /public (first = cover)
//  - videoFile: optional embedded video in /public
export const projects = [
  {
    slug: "supermileage",
    title: "U of T Supermileage — Aero Body",
    period: "Design team · Apr 2025 – Apr 2026",
    tagline: "Designing, simulating and hand-building the composite body of an ultra-efficient prototype vehicle.",
    summary: {
      what: "The aerodynamic composite body of UTSM's Shell Eco-marathon prototype vehicle.",
      how: "SolidWorks CAD, Ansys Fluent CFD, a CNC-milled foam plug, and carbon-fibre and fibreglass layup.",
      result: "15% less drag than the old body, measured in the same CFD setup.",
    },
    overview: [
      "University of Toronto Supermileage builds an ultra-efficient prototype vehicle to race in the Shell Eco-marathon, where every bit of drag and every gram counts. On the aerostructural team, I worked on the car's aerodynamic body from CAD all the way to finished composite panels.",
      "I modelled the bodywork in SolidWorks, used CFD in Ansys Fluent to guide each design iteration, then helped turn the final shape into lightweight structural panels through mold design, layup and curing.",
    ],
    highlights: [
      "Designed the prototype vehicle's aerodynamic bodywork in SolidWorks, producing the assemblies and drawings the team manufactures from.",
      "Ran Ansys Fluent CFD studies to steer design iterations, reducing drag by 15% compared to the previous body.",
      "Built the composite panels hands-on through mold design, layup and cure, turning CAD geometry into lightweight structural parts.",
    ],
    tags: ["SolidWorks", "Ansys Fluent (CFD)", "Composites", "Mold Design"],
    stats: [
      { value: "15%", label: "Less drag vs. old body" },
      { value: "~2 mo", label: "Plug fabrication" },
      { value: "Carbon", label: "Fibre monocoque" },
    ],
    story: [
      {
        image: "utsm-cfd.jpg",
        label: "CFD",
        title: "Finding the drag",
        text: "CFD runs in Ansys Fluent showed how air flowed over the body and flagged the components that were hurting its aerodynamics.",
      },
      {
        image: "utsm-pressure.jpg",
        label: "Refinement",
        title: "Smoothing the shape",
        text: "Problem surfaces were made flush with their surroundings or reshaped to stop air building up, and each change was checked with a new simulation. Running the old and new bodies through the same CFD setup showed 15% less drag.",
      },
      {
        image: "supermileage-sanding.jpg",
        label: "Mold",
        title: "A plug to build on",
        text: "CNC-milled foam segments were epoxied together and sanded over about two months into a perfectly smooth plug, the shape the composite body is laid up on.",
      },
      {
        image: "utsm-carbon-1.jpg",
        label: "Composites",
        title: "Carbon-fibre layup",
        text: "Carbon fibre and fibreglass layers were laid up over the plug and cured into a strong, lightweight body for competition.",
      },
    ],
    images: [
      "utsm-cover.jpg",
      "utsm-cfd.jpg",
      "utsm-pressure.jpg",
      "supermileage-sanding.jpg",
      "utsm-carbon-1.jpg",
      "utsm-carbon-2.jpg",
      "utsm-sanding-2.jpg",
      "utsm-kickoff.jpg",
    ],
    videoFile: "",
    link: "",
    repo: "",
    featured: true,
  },
  {
    slug: "intero",
    title: "R&D Mechanical Design — Intero Integrity",
    kind: "Work experience",
    period: "May 2026 – Present",
    tagline: "Designing hardware for robots that inspect live gas pipelines from the inside.",
    summary: {
      what: "Mechanical design intern on R&D for robotic inline-inspection tools, plus production engineering work.",
      how: "SolidWorks assemblies, engineering calculations, FEA, GD&T drawings, and SLS 3D-printed and waterjet-cut prototypes.",
      result: "A 20% higher linkage factor of safety with no added weight, and a new company standard for drive testing.",
    },
    overview: [
      "Intero Integrity inspects pipelines that conventional inspection tools can't. Its Pipe Explorer robot is launched into a live gas line through a single hot tap and uses magnetic flux leakage (MFL) to find corrosion and metal loss, without interrupting gas service.",
      "As a mechanical design intern I work mostly in R&D, with some production engineering. My main assignment is a new sensor module for our inline inspection tools.",
    ],
    highlights: [
      "Conceived a new drive mechanism for actuating hydraulic pumps in the sensor module, and performed the supporting engineering calculations.",
      "Designed the clutch, linkages and position-sensor integration in SolidWorks assemblies, using FEA to raise the linkage factor of safety by 20% with no added weight, and ran spring testing.",
      "Owned the Drive Dynamometer project from start to finish: a rig that measures drive speed under 0–400 in-lb of applied torque, iterated through SLS 3D-printed and waterjet-cut prototypes into a new company standard for testing our equipment.",
      "Wrote the dynamometer's test reports and operating procedures, and trained the production team to use it through presentations.",
      "Completed design, FEA and testing for three production engineering changes, and produced GD&T part drawings and pipe drawings.",
    ],
    tags: ["SolidWorks", "Mechanism Design", "FEA", "GD&T", "SLS 3D Printing", "Waterjet Cutting", "Testing"],
    logo: "intero-logo.svg", // shown in the page banner
    stats: [
      { value: "+20%", label: "Linkage safety factor, no added weight" },
      { value: "0–400 in-lb", label: "Dynamometer torque range" },
      { value: "3", label: "Production engineering changes" },
    ],
    images: [],
    videoFile: "",
    link: "",
    repo: "",
    featured: false,
  },
  {
    slug: "go-kart",
    title: "3-Speed Go-Kart",
    period: "Jun – Aug 2024",
    tagline: "A gas-powered kart with a transmission I designed and built from scratch.",
    summary: {
      what: "A gas-powered go-kart with a custom 3-speed transmission, designed and built with a partner.",
      how: "SolidWorks gearbox design and gear-ratio research, then welding, machining and 3D printing.",
      result: "A drivable kart that hit its 50 km/h target and passed speed, braking and handling tests.",
    },
    overview: [
      "This project started as a question — could I build a working multi-speed transmission myself? — and ended as a fully drivable, gas-powered go-kart. I designed a three-speed chain-and-gear gearbox in SolidWorks, researching gear design and torque ratios to balance acceleration off the line against top-end speed.",
      "From there it was all hands-on: with a partner, I designed and fabricated the chassis, steering, brakes, and drivetrain through welding, machining, and 3D printing.",
    ],
    highlights: [
      "Designed a custom 3-speed chain-and-gear transmission in SolidWorks, sizing ratios for both torque and top speed.",
      "Designed and fabricated the chassis, steering, braking, and drivetrain with a partner using welding, machining, and 3D printing.",
      "Hit a 50 km/h top-speed target and validated braking and handling through structured speed, braking, and handling tests.",
    ],
    tags: ["SolidWorks", "Drivetrain", "Fabrication", "Welding"],
    stats: [
      { value: "3", label: "Speed gearbox" },
      { value: "50 km/h", label: "Top speed" },
      { value: "3 mo", label: "Design to drive" },
    ],
    story: [
      {
        image: "gokart-render.jpg",
        label: "Layout",
        title: "Planned in 3D first",
        text: "We modelled the whole kart before cutting anything, placing the engine, seat, steering column and axles to make sure everything fit.",
      },
      {
        image: "gokart-3.jpg",
        label: "Gearbox",
        title: "A 3-speed transmission",
        text: "I designed the gearbox in SolidWorks, researching gear design and torque ratios to balance acceleration off the line against top speed.",
      },
      {
        image: "gokart-2.jpg",
        label: "Drivetrain",
        title: "Built by hand",
        text: "The chain-and-gear drivetrain mounted to the frame, connecting the engine through all three ratios to the rear axle.",
      },
      {
        image: "gokart-grinding.jpg",
        label: "Fabrication",
        title: "Welded, machined, printed",
        text: "With my partner, I fabricated the chassis, steering, brakes and drivetrain through welding, machining and 3D printing.",
      },
    ],
    images: ["gokart-1.jpg", "gokart-render.jpg", "gokart-2.jpg", "gokart-grinding.jpg", "gokart-3.jpg"],
    videoFile: "gokart-demo.mp4",
    link: "",
    repo: "",
    featured: true,
  },
  {
    slug: "strideassist",
    title: "StrideAssist — Adaptable Walking Exoskeleton",
    period: "MIE301 · Kinematics & Dynamics",
    tagline: "One exoskeleton that resizes itself to fit almost any body, including users with amputations.",
    summary: {
      what: "A walking exoskeleton that adjusts to a wide range of users, including people with amputations.",
      how: "SolidWorks, four-bar linkage kinematics and velocity analysis, a NEMA 34 drive and Arduino control.",
      result: "Fits 21.5–50 cm hips and 33–62.5 cm legs, and sets its own gait for a 0.82 m/s walk.",
    },
    overview: [
      "Most walking exoskeletons are built for a single body type. StrideAssist set out to be one platform that adjusts to a huge range of users: people with no amputation, a below-knee amputation, or an above-knee amputation. It does this without giving up gait stability or comfort.",
      "We designed it in SolidWorks around adjustable lumbar plates, push-pin leg linkages, and a motor-driven transmission. To make the walking motion realistic, we modelled each leg as a rocker–rocker four-bar linkage. Kinematic and velocity-polygon analysis set the link proportions and the motor's oscillation frequency.",
      "The result is a formula in the Arduino code: the user enters their leg length, and the motor automatically oscillates at the right frequency for a natural 0.82 m/s walking speed.",
    ],
    highlights: [
      "Adjustable lumbar width from 21.5 cm to 50 cm (8 × M6 screws), covering the adult population range.",
      "Spring-loaded push-pin links vary leg length from 33.0 cm to 62.5 cm, so it works for short and tall users and for limb-length differences.",
      "NEMA 34 stepper drives the input link through a clamped coupler and press-fit bushings, so the transmission can't slip.",
      "Link ratios (L₃ = 0.9 L₁, L₄ = 1.2 L₁) keep good transmission angles and avoid weak toggle positions.",
    ],
    tags: ["SolidWorks", "Kinematics", "Four-Bar Linkage", "Arduino"],
    stats: [
      { value: "21.5–50 cm", label: "Lumbar width range" },
      { value: "33–62.5 cm", label: "Leg length range" },
      { value: "0.82 m/s", label: "Target walking speed" },
    ],
    story: [
      {
        image: "strideassist-stick-diagram.jpg",
        label: "Kinematics",
        title: "The leg as a four-bar linkage",
        text: "We modelled each leg as a rocker–rocker four-bar. Link ratios of L₃ = 0.9 L₁ and L₄ = 1.2 L₁ keep good transmission angles and avoid weak toggle positions.",
      },
      {
        image: "strideassist-lumbar.png",
        label: "Fit",
        title: "Lumbar that adjusts 21.5–50 cm",
        text: "Adjustable lumbar plates held by 8 × M6 screws cover the adult population range in hip width.",
      },
      {
        image: "strideassist-link-length.png",
        label: "Fit",
        title: "Legs that resize 33–62.5 cm",
        text: "Spring-loaded push-pin links change leg length for short and tall users, and for limb-length differences after an amputation.",
      },
      {
        image: "strideassist-transmission-section.png",
        label: "Drive",
        title: "A transmission that can't slip",
        text: "A NEMA 34 stepper drives the input link through a clamped coupler and press-fit bushings.",
      },
    ],
    images: [
      "strideassist-cover.png",
      "strideassist-lumbar.png",
      "strideassist-link-length.png",
      "strideassist-links.png",
      "strideassist-transmission.png",
      "strideassist-transmission-section.png",
      "strideassist-stick-diagram.jpg",
      "strideassist-velocity-polygon.jpg",
    ],
    videoFile: "",
    report: "StrideAssist-Report.pdf",
    link: "",
    repo: "",
    featured: true,
  },
  {
    slug: "em-dynamics",
    title: "CNC Machining — EM Dynamics",
    kind: "Work experience",
    period: "May 2024 – Sep 2025",
    tagline: "Making aerospace and medical parts to ±0.01 mm, and learning to design for the shop floor.",
    summary: {
      what: "CNC machine operator producing aerospace and medical components at a precision machine shop.",
      how: "Job setup, reading SolidWorks models and drawings, building jigs and fixtures, and AS9100 quality checks.",
      result: "Parts held to ±0.01 mm, and a designer's eye for what can actually be machined.",
    },
    overview: [
      "At EM Dynamics I set up and ran CNC mills making aerospace and medical parts. That meant reading SolidWorks models and engineering drawings, building the jigs and fixtures to hold each part, running the job, and checking the finished parts against spec.",
      "The biggest takeaway: making parts changed how I design them. I now spot features that are hard to fixture or machine while they're still in CAD, before they become a problem on the shop floor.",
    ],
    highlights: [
      "Set up and ran CNC mills producing aerospace and medical components to tolerances within ±0.01 mm.",
      "Read engineering drawings and CAD models, tracing machining deviations to root cause and adjusting tooling, offsets and parameters.",
      "Built jigs and fixtures to hold parts for machining.",
      "Ran quality checks and kept production AS9100-compliant while maximizing machine uptime.",
    ],
    tags: ["CNC Machining", "SolidWorks", "Fixture Design", "GD&T", "Quality Control"],
    stats: [
      { value: "±0.01 mm", label: "Tolerances held" },
      { value: "AS9100", label: "Aerospace quality standard" },
      { value: "16 mo", label: "On the shop floor" },
    ],
    images: ["em-dynamics-cnc.jpg"],
    videoFile: "",
    link: "",
    repo: "",
    featured: false,
  },
  {
    slug: "cnc-router",
    title: "DIY CNC Router",
    period: "Sep – Dec 2024",
    tagline: "An aluminum-cutting CNC router a home hobbyist can actually afford, designed down to the last screw.",
    summary: {
      what: "An aluminum-cutting CNC router a hobbyist can afford, with me leading a 4-person team.",
      how: "Four scored concepts, then a full SolidWorks model with 60+ parts and 20+ drawings, using DFM/DFA.",
      result: "A complete, ready-to-build design package within a $4,200 budget.",
    },
    overview: [
      "Desktop CNC routers usually either cost a fortune or can't cut metal. Leading a four-person team, I set out to design one that cuts aluminum for a total budget of $4,200, for hobbyists ranging from beginners to advanced makers.",
      "We started by writing detailed design specs for cutting capability, size, and cost. Then we developed four candidate designs, each with a different motion system, frame structure, and spindle. We scored them on function, ease of use, cost, and precision, picked the strongest, and finalized every component: motors, spindle, motion supports, and a custom frame.",
      "The final deliverable was a complete, ready-to-build SolidWorks package: a full assembly, detailed part models, and technical drawings.",
    ],
    highlights: [
      "Led a 4-person team over 12 weeks, running weekly design reviews, task delegation, and Gantt scheduling.",
      "Developed and scored 4 candidate designs before selecting the final concept.",
      "Modeled the full assembly in SolidWorks: 60+ parts and 20+ drawings covering tolerances and joint interfaces.",
      "Kept the whole build within a $4,200 budget while keeping the frame rigid enough to cut aluminum.",
      "Applied design-for-manufacturing and design-for-assembly (DFM/DFA) principles to cut build time and cost.",
    ],
    tags: ["SolidWorks", "Technical Drawing", "Motion Systems", "Project Management"],
    stats: [
      { value: "$4,200", label: "Total budget" },
      { value: "60+", label: "Parts modelled" },
      { value: "20+", label: "Technical drawings" },
    ],
    story: [
      {
        image: "cnc-sketch.png",
        label: "Concept",
        title: "Four designs, one winner",
        text: "We sketched four candidate designs with different motion systems, frames and spindles, then scored them on function, ease of use, cost and precision.",
      },
      {
        image: "cnc-assembly-drawing.png",
        label: "Detail design",
        title: "60+ parts, 20+ drawings",
        text: "The final design became a complete SolidWorks package, with drawings covering tolerances and joint interfaces, all within a $4,200 budget.",
      },
    ],
    images: [
      "cnc-cover.png",
      "cnc-assembly-drawing.png",
      "cnc-spindle-drawing.png",
      "cnc-sketch.png",
    ],
    videoFile: "",
    link: "",
    repo: "",
    featured: false,
  },
  {
    slug: "power-supply",
    title: "Adjustable DC Lab Power Supply",
    period: "MIE346 · Jan – Apr 2026",
    tagline: "A 0–15 V, current-limited bench supply, taken from hand-drawn schematic to a working, calibrated PCB.",
    summary: {
      what: "The current-sense stage of a 0–15 V adjustable bench power supply, built with a partner.",
      how: "Op-amp circuit derived by hand, LTspice simulation, PCB layout, hand-soldering and ADC calibration.",
      result: "Output within ±0.07 V of the set point, and current sensing linear to R² = 0.991.",
    },
    overview: [
      "A decent bench power supply costs $200–300. In MIE346, my partner and I built a low-cost one we could keep: 0–15 V output with an adjustable current limit, powered by a 19 V laptop adapter and controlled from an LCD and a rotary encoder.",
      "We designed the current-sense stage, the part that lets the supply measure and limit its output current. It turns the tiny 0–0.35 V drop across a 0.1 Ω resistor into a 0.25–3.3 V signal the microcontroller can read, using one LM324 op-amp chip, a single 19 V rail and standard 5% resistors.",
    ],
    highlights: [
      "Compared two candidate circuits and picked a 2-op-amp design (offset buffer + passive mixer + non-inverting amp) over a 3-op-amp version, freeing an op-amp for the filter stage.",
      "Derived the transfer function (V_out = 8.71·V_sense + 0.25) and the resistor values by hand, then verified them in LTspice.",
      "Laid out the PCB and generated Gerbers, then soldered the milled board and debugged it with a jumper wire and solder bridges to fix missing connections.",
      "Added an RC filter that cut output noise from 220 to 180 mV peak-to-peak, and calibrated the ADC from measured data (R² = 0.991).",
      "Final unit holds its output voltage within 0.07 V of the set point from 4 to 14 V.",
    ],
    tags: ["Circuit Design", "Op-Amps", "LTspice", "PCB Design", "Soldering"],
    stats: [
      { value: "0–15 V", label: "Adjustable output" },
      { value: "±0.07 V", label: "Set-point accuracy" },
      { value: "R² 0.991", label: "Current-sense linearity" },
    ],
    story: [
      {
        image: "powersupply-schematic.jpg",
        label: "Design",
        title: "Two op-amps, derived by hand",
        text: "An offset buffer, passive mixer and non-inverting amplifier implement V_out = 8.71·V_sense + 0.25. We derived the resistor values by hand and verified them in LTspice.",
      },
      {
        image: "powersupply-pcb.jpg",
        label: "Build",
        title: "Soldered and debugged",
        text: "We hand-soldered the milled board and fixed missing connections with a jumper wire and solder bridges on two op-amp pins.",
      },
      {
        image: "powersupply-scope.jpg",
        label: "Filtering",
        title: "Less noise for the ADC",
        text: "An RC filter cut output noise from 220 to 180 mV peak-to-peak, shown here on the oscilloscope (filtered vs. unfiltered).",
      },
      {
        image: "powersupply-calibration.jpg",
        label: "Calibration",
        title: "Calibrated from real data",
        text: "We fit the measured ADC readings against sense current (R² = 0.991) and used the result to set the firmware's offset and slope.",
      },
    ],
    images: [
      "powersupply-finished.jpg",
      "powersupply-mounted.jpg",
      "powersupply-schematic.jpg",
      "powersupply-pcb.jpg",
      "powersupply-scope.jpg",
      "powersupply-calibration.jpg",
      "powersupply-breadboard.jpg",
      "soldering.jpg",
      "powersupply-bench.jpg",
    ],
    videoFile: "",
    link: "",
    repo: "",
    featured: true,
  },
  {
    slug: "garage-ramp",
    title: "Garage Entrance / Exit Ramp",
    period: "APS112 · Jan – May 2024",
    tagline: "A space-saving spiral ramp linking a home's courtyard to its underground garage, validated with a scaled prototype.",
    summary: {
      what: "A ramp linking a home's courtyard to its underground garage, with me as project manager of 6.",
      how: "120+ concepts narrowed with a decision chart, a SolidWorks spiral model, and a 1:64 3D-printed prototype.",
      result: "A 67% smaller footprint and a validated 40-second descent, approved by the client.",
    },
    overview: [
      "A real client designing his new home needed a way to drive cars between a ground-level courtyard and an underground garage, without cars ever having to stop for each other. My team took it from problem definition to a client-approved concept, with me as project manager.",
      "I kept the project on schedule with Gantt charts and weekly client briefings, and on the technical side modelled the spiral ramp in SolidWorks.",
    ],
    highlights: [
      "Directed a 6-member team as Project Manager, with detailed Gantt charts and weekly client briefings to keep every deliverable on schedule.",
      "Modelled a compact spiral ramp in SolidWorks, selected from 120+ concepts, that cut the required footprint by 67% while meeting structural and traffic requirements.",
      "Built and tested a 1:64 scale 3D-printed prototype, validating continuous traffic flow and the target 40-second descent.",
      "Delivered a formal presentation and final report to the client covering design rationale, safety and cost, securing approval.",
    ],
    tags: ["SolidWorks", "Project Management", "Prototyping", "Client Communication"],
    story: [
      {
        image: "garage-ramp-site.jpg",
        label: "Problem",
        title: "Courtyard above, garage below",
        text: "The client's home needed vehicles to move between the courtyard and an underground garage, through a tight space, with traffic flowing both ways.",
      },
      {
        image: "garage-ramp-process.jpg",
        label: "Selection",
        title: "120+ ideas down to three",
        text: "We generated ideas through brainstorming, analogy and benchmarking, then narrowed them with feasibility checks, multi-voting and a graphical decision chart to three finalists: Spiral, Horseshoe and Double ramps.",
      },
      {
        image: "garage-ramp-spiral.jpg",
        label: "Final design",
        title: "The spiral ramp",
        text: "Cars wind 1½ turns around a central pillar, with rebar reinforcement for the extra structural load. It won on our top objectives and needed far less footprint than the alternatives.",
      },
      {
        image: "garage-ramp-descent.jpg",
        label: "Analysis",
        title: "Sizing a 40-second descent",
        text: "From a 15% grade and a 10 km/h speed limit we sized the path at about 108 m, a 40-second trip, then confirmed traffic flow on a 1:64 3D-printed model using RC cars.",
      },
    ],
    stats: [
      { value: "120+", label: "Concepts evaluated" },
      { value: "67%", label: "Smaller footprint" },
      { value: "40 s", label: "Descent time" },
    ],
    images: [
      "garage-ramp-team.jpg",
      "garage-ramp-site.jpg",
      "garage-ramp-process.jpg",
      "garage-ramp-spiral.jpg",
      "garage-ramp-descent.jpg",
      "garage-ramp-double.jpg",
      "garage-ramp-horseshoe.jpg",
    ],
    videoFile: "",
    link: "",
    repo: "",
    featured: false,
  },
];

// Helper: look a project up by its slug (used by the project page).
export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
