"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Camera,
  HeartPulse,
  Bot,
  PhoneCall,
  Blocks,
  TrendingUp,
  BarChart3,
  Database,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "ClixCreative",
    category: "Event Media Platform",
    description:
      "An event media platform featuring AI-powered face recognition, real-time messaging, notifications and automated media experiences.",
    technologies: ["React.js", "Node.js", "TensorFlow.js", "Stripe Connect", "MongoDB"],
    icon: Camera,
    featured: true,
    link: "",
  },
  {
    number: "02",
    title: "NexaCare",
    category: "Telemedicine Platform",
    description:
      "A healthcare platform involving telemedicine API integrations and backend services designed to support digital healthcare workflows.",
    technologies: ["React.js", "Node.js", "Express.js", "REST APIs", "MongoDB"],
    icon: HeartPulse,
    featured: true,
    link: "",
  },
  {
    number: "03",
    title: "Flex-Agents",
    category: "AI Chatbot Builder",
    description:
      "An AI-powered platform focused on visual chatbot building, allowing users to create and manage conversational workflows.",
    technologies: ["React.js", "JavaScript", "Node.js", "REST APIs"],
    icon: Bot,
    featured: true,
    link: "",
  },
  {
    number: "04",
    title: "CallGenie",
    category: "AI Voice Bot Platform",
    description:
      "An AI voice automation platform involving voice bot functionality, API integrations and backend application workflows.",
    technologies: ["React.js", "Node.js", "AI Integration", "REST APIs"],
    icon: PhoneCall,
    featured: true,
    link: "",
  },
  {
    number: "05",
    title: "Somos Blockchain",
    category: "Blockchain Platform",
    description:
      "A blockchain-based platform involving web application development and integration of backend services.",
    technologies: ["React.js", "JavaScript", "Node.js", "APIs"],
    icon: Blocks,
    featured: false,
    link: "",
  },
  {
    number: "06",
    title: "SalesKik",
    category: "Sales Platform",
    description:
      "A web application project involving frontend development, backend functionality and API integrations.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    icon: TrendingUp,
    featured: false,
    link: "",
  },
  {
    number: "07",
    title: "Convirza",
    category: "Call Analytics Platform",
    description:
      "A call analytics platform project involving web application development and integration of application services.",
    technologies: ["React.js", "JavaScript", "REST APIs", "Node.js"],
    icon: BarChart3,
    featured: false,
    link: "",
  },
  {
    number: "08",
    title: "Analytica Data",
    category: "Data & Analytics",
    description:
      "A data-focused digital project involving web development and application solutions.",
    technologies: ["React.js", "JavaScript", "APIs", "Web Development"],
    icon: Database,
    featured: false,
    link: "",
  },
];

/* ---------------- MINI NEURAL NETWORK (CARD HEADER) ---------------- */

// positions inside a 240 x 144 box; the project icon sits in the centre
const netNodes: [number, number][] = [
  [22, 28],
  [58, 60],
  [28, 112],
  [120, 18],
  [218, 26],
  [182, 72],
  [212, 114],
];

const CENTER: [number, number] = [120, 72];

const netLinks: [[number, number], [number, number]][] = [
  [netNodes[0], netNodes[1]],
  [netNodes[1], netNodes[2]],
  [netNodes[0], netNodes[3]],
  [netNodes[3], netNodes[4]],
  [netNodes[4], netNodes[5]],
  [netNodes[5], netNodes[6]],
  [netNodes[1], CENTER],
  [netNodes[5], CENTER],
  [netNodes[3], CENTER],
];

function ProjectNetwork({
  active,
  mirrored,
  reduce,
}: {
  active: boolean;
  mirrored: boolean;
  reduce: boolean;
}) {
  return (
    <svg
      viewBox="0 0 240 144"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      style={{ transform: mirrored ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      {netLinks.map(([a, b], i) => (
        <line
          key={i}
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke="#8E8E9A"
          strokeWidth={active ? 1.6 : 1}
          opacity={active ? 0.9 : 0.4}
          style={{ transition: "all 0.4s" }}
        />
      ))}

      {netNodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={active ? 5 : 3.5}
          fill={active ? "#3A3A44" : "#B8B8C2"}
          style={{ transition: "all 0.4s" }}
        />
      ))}

      {/* signals travelling along the links while the card is hovered */}
      {active &&
        !reduce &&
        netLinks.map(([a, b], i) => (
          <circle key={`p-${i}`} r="3" fill="#3A3A44">
            <animateMotion
              dur={`${1.6 + (i % 3) * 0.4}s`}
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
              path={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`}
            />
          </circle>
        ))}
    </svg>
  );
}

export default function Projects() {
  const reduce = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" className="container pt-12 pb-20">
      {/* Section Heading */}
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-[#D9794E]">
          My Portfolio
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Featured <span className="accent-text">Projects</span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#666666]">
          A collection of professional projects showcasing full-stack
          development, AI integrations, backend architecture and
          scalable digital solutions.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {projects.map((project, index) => {
          const Icon = project.icon;
          const active = hovered === project.number;

          return (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: (index % 4) * 0.08,
                ease: "easeOut",
              }}
              whileHover={{ y: -6 }}
              onHoverStart={() => setHovered(project.number)}
              onHoverEnd={() => setHovered(null)}
              className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8E3E1] bg-white/75 shadow-sm transition-all duration-500 hover:rounded-[30px] hover:border-[#8E8E9A] hover:shadow-[0_12px_30px_rgba(58,58,68,0.15)]"
            >
              {/* Silver signal running around the card edge */}
              {active && !reduce && (
                <svg
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                  aria-hidden="true"
                >
                  <motion.rect
                    x="1.5"
                    y="1.5"
                    rx="28"
                    ry="28"
                    fill="none"
                    stroke="#8E8E9A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="14 86"
                    style={{
                      width: "calc(100% - 3px)",
                      height: "calc(100% - 3px)",
                    }}
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -100 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </svg>
              )}

              {/* Project Visual */}
              <div className="relative flex h-36 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4D9C9] via-[#E8E5E9] to-[#D6D5DE]">
                <ProjectNetwork
                  active={active}
                  mirrored={index % 2 === 1}
                  reduce={reduce}
                />

                <span className="absolute left-4 top-4 z-10 text-[10px] font-bold tracking-wider text-[#777777]">
                  PROJECT {project.number}
                </span>

                <span className="absolute right-3 top-3 z-10 rounded-full border border-white/70 bg-white/50 px-2 py-1 text-[9px] font-semibold text-[#777777] backdrop-blur-md">
                  {project.featured ? "FEATURED" : "PROJECT"}
                </span>

                <motion.div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/80 bg-white/70 text-[#D9794E] shadow-lg backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <Icon size={32} strokeWidth={1.4} />
                </motion.div>

                <span className="absolute bottom-3 right-4 z-10 text-3xl font-black text-white/50">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-semibold text-[#D9794E]">
                  {project.category}
                </p>

                <h3 className="mt-1.5 text-lg font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#D9794E]">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-xs leading-6 text-[#666666]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E8E3E1] bg-[#F7F5F5] px-2 py-1 text-[10px] font-medium text-[#454545] transition-all duration-300 hover:border-[#D9794E] hover:text-[#D9794E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#171717] transition-colors hover:text-[#D9794E]"
                  >
                    View Project
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}