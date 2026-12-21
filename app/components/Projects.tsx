
"use client";

import { motion } from "motion/react";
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

export default function Projects() {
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
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8E3E1] bg-white/75 shadow-sm transition-all duration-500 hover:rounded-[30px] hover:border-[#D9794E] hover:shadow-[0_12px_30px_rgba(217,121,78,0.15)]"
            >
              {/* Project Visual */}
              <div className="relative flex h-36 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4D9C9] via-[#E8E5E9] to-[#D6D5DE]">
                <span className="absolute left-4 top-4 text-[10px] font-bold tracking-wider text-[#777777]">
                  PROJECT {project.number}
                </span>

                <span className="absolute right-3 top-3 rounded-full border border-white/70 bg-white/50 px-2 py-1 text-[9px] font-semibold text-[#777777] backdrop-blur-md">
                  {project.featured ? "FEATURED" : "PROJECT"}
                </span>

                <div className="absolute h-28 w-28 rounded-full bg-[#D9794E]/20 blur-2xl transition-all duration-700 group-hover:scale-150" />

                <motion.div
                  className="relative flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/80 bg-white/60 text-[#D9794E] shadow-lg backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                >
                  <Icon size={32} strokeWidth={1.4} />
                </motion.div>

                <span className="absolute bottom-3 right-4 text-3xl font-black text-white/50">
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
