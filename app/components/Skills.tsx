"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Code2,
  Database,
  Server,
  BrainCircuit,
  Layers3,
  Workflow,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript"],
    icon: Code2,
  },
  {
    title: "Backend & API Development",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
    icon: Server,
  },
  {
    title: "Database Engineering",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Query Optimization"],
    icon: Database,
  },
  {
    title: "AI & Intelligent Systems",
    skills: ["TensorFlow.js", "AI Voice Bots", "OpenAI API", "LLM Integration"],
    icon: BrainCircuit,
  },
  {
    title: "Integrations & Platforms",
    skills: ["Stripe Connect", "Payment Integration", "Blockchain", "Real-time Messaging"],
    icon: Layers3,
  },
  {
    title: "Cloud, DevOps & Testing",
    skills: ["AWS", "Docker", "Nginx", "CI/CD", "Git", "GitHub", "Postman", "Jest", "Cypress"],
    icon: Workflow,
  },
];

/* ---------------- FULL STACK LAYERS ---------------- */

const layers = [
  { name: "01 / FRONTEND", skills: ["React.js", "Next.js", "JavaScript", "TypeScript"] },
  { name: "02 / BACKEND", skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
  { name: "03 / DATABASE", skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { name: "04 / AI INTEGRATION", skills: ["OpenAI API", "TensorFlow.js", "LLM Integration"] },
  { name: "05 / CLOUD & DEVOPS", skills: ["AWS", "Docker", "Nginx", "CI/CD"] },
  { name: "06 / TOOLS & TESTING", skills: ["Git", "GitHub", "Postman", "Jest", "Cypress"] },
];

// which skills work closely together (shown when you hover a skill)
const skillLinks: [string, string][] = [
  ["React.js", "Next.js"],
  ["React.js", "JavaScript"],
  ["Next.js", "TypeScript"],
  ["JavaScript", "TypeScript"],
  ["React.js", "REST APIs"],
  ["Next.js", "Node.js"],
  ["Node.js", "Express.js"],
  ["Node.js", "REST APIs"],
  ["Node.js", "Socket.IO"],
  ["Express.js", "MongoDB"],
  ["Express.js", "PostgreSQL"],
  ["Node.js", "MySQL"],
  ["Node.js", "Redis"],
  ["Socket.IO", "Redis"],
  ["Node.js", "OpenAI API"],
  ["REST APIs", "OpenAI API"],
  ["OpenAI API", "LLM Integration"],
  ["TensorFlow.js", "LLM Integration"],
  ["Node.js", "Docker"],
  ["Docker", "AWS"],
  ["Docker", "CI/CD"],
  ["AWS", "Nginx"],
  ["CI/CD", "Git"],
  ["Git", "GitHub"],
  ["GitHub", "CI/CD"],
  ["Postman", "REST APIs"],
  ["Jest", "Node.js"],
  ["Jest", "React.js"],
  ["Cypress", "React.js"],
];

const relatedPairs = new Set<string>();
skillLinks.forEach(([a, b]) => {
  relatedPairs.add(`${a}|${b}`);
  relatedPairs.add(`${b}|${a}`);
});

const CYCLE = 4.2; // seconds for one signal to travel through all layers
const STEP = 0.7; // seconds per layer

function SpineNode({ index }: { index: number }) {
  const t = index * (STEP / CYCLE);

  return (
    <motion.span
      aria-hidden="true"
      className="absolute -left-[30px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full border-2 border-white"
      initial={{ backgroundColor: "#A7A7B0" }}
      animate={{
        backgroundColor: ["#A7A7B0", "#A7A7B0", "#3A3A44", "#A7A7B0", "#A7A7B0"],
        boxShadow: [
          "0 0 0 0 rgba(58,58,68,0)",
          "0 0 0 0 rgba(58,58,68,0)",
          "0 0 0 6px rgba(58,58,68,0.25)",
          "0 0 0 0 rgba(58,58,68,0)",
          "0 0 0 0 rgba(58,58,68,0)",
        ],
      }}
      transition={{
        duration: CYCLE,
        repeat: Infinity,
        ease: "linear",
        times: [0, t, Math.min(t + 0.03, 1), Math.min(t + 0.15, 1), 1],
      }}
    />
  );
}

function SpineSegment({ index }: { index: number }) {
  const s = index * (STEP / CYCLE);
  const e = (index + 1) * (STEP / CYCLE);

  return (
    <span
      aria-hidden="true"
      className="absolute -left-[24px] top-1/2 h-[calc(100%+12px)] w-[2px] bg-[#C4C4CC]/60"
    >
      <motion.span
        className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3A3A44] shadow-[0_0_8px_#3A3A44]"
        initial={{ top: "0%", opacity: 0 }}
        animate={{
          top: ["0%", "0%", "100%", "100%"],
          opacity: [0, 0, 1, 1, 0, 0],
        }}
        transition={{
          top: {
            duration: CYCLE,
            repeat: Infinity,
            ease: "linear",
            times: [0, s, e, 1],
          },
          opacity: {
            duration: CYCLE,
            repeat: Infinity,
            ease: "linear",
            times: [0, s, Math.min(s + 0.02, 1), e, Math.min(e + 0.02, 1), 1],
          },
        }}
      />
    </span>
  );
}

function SkillChip({
  skill,
  hovered,
  onHover,
}: {
  skill: string;
  hovered: string | null;
  onHover: (skill: string | null) => void;
}) {
  const isSelf = hovered === skill;
  const isRelated = hovered !== null && relatedPairs.has(`${hovered}|${skill}`);
  const isDimmed = hovered !== null && !isSelf && !isRelated;

  let style =
    "border-[#DDD5D2] bg-white/80 text-[#514D54] group-hover:border-[#D9794E]/40 group-hover:text-[#C66C43]";

  if (isSelf) {
    style = "border-[#3A3A44] bg-[#3A3A44] text-white";
  } else if (isRelated) {
    style = "border-[#3A3A44]/70 bg-[#EDEDF1] text-[#25232A]";
  } else if (isDimmed) {
    style = "border-[#DDD5D2] bg-white/60 text-[#514D54] opacity-40";
  }

  return (
    <span
      tabIndex={0}
      onMouseEnter={() => onHover(skill)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(skill)}
      onBlur={() => onHover(null)}
      className={`cursor-default rounded-full border px-3 py-1.5 text-sm font-semibold transition-all duration-300 ${style}`}
    >
      {skill}
    </span>
  );
}

/* ---------------- COUNT-UP NUMBER ---------------- */

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;

    const start = performance.now();
    const duration = 1400;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      {reduce ? value : count}
      {suffix}
    </span>
  );
}


const achievements = [
  {
    value: 5,
    suffix: "+",
    title: "Years of Experience",
    detail: "Professional Full Stack Development",
  },
  {
    value: 4,
    suffix: "",
    title: "Companies",
    detail: "Professional software development experience",
  },
  {
    value: 8,
    suffix: "+",
    title: "Featured Projects",
    detail: "Enterprise and client-focused applications",
  },
];

export default function Skills() {
  const reduce = useReducedMotion();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-7xl overflow-hidden px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <span className="text-sm font-bold uppercase tracking-[4px] text-[#D9794E]">
          My Expertise
        </span>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl md:text-5xl">
          Skills & <span className="text-[#D9794E]">Technologies</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#77727A]">
          A versatile technology stack for building scalable applications,
          intelligent systems and modern digital experiences.
        </p>
      </motion.div>

      {/* Architecture + Statistics */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        {/* LEFT: Full Stack Architecture */}
        <div className="relative flex min-h-[520px] min-w-0 flex-col justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EAE7E6] via-[#F8F6F5] to-[#DED9D8] px-4 py-8 sm:rounded-[35px] sm:px-10 sm:py-12">
          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#D9794E]/15 blur-[90px]" />
          <div className="absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-white/80 blur-[80px]" />

          <div className="relative z-10 mb-10">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#D9794E]">
              System Architecture
            </p>
            <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#171717] sm:text-2xl">
              The Full Stack,
              <span className="text-[#D9794E]"> Layer by Layer.</span>
            </h3>
            <p className="mt-2 text-sm text-[#77727A]">
              Technologies behind scalable digital experiences.
            </p>
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-[480px] flex-col gap-3 pl-8">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.name}
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                whileHover={{ x: 8, scale: 1.02 }}
                className="group relative rounded-2xl border border-white/90 bg-gradient-to-r from-white via-[#F5F1EF] to-[#E7DEDA] p-4 shadow-[0_8px_20px_rgba(50,40,40,0.09)] transition-all duration-300 hover:border-[#8E8E9A] hover:shadow-[0_12px_30px_rgba(58,58,68,0.15)]"
              >
                {/* Neural spine: node + travelling signal */}
                {reduce ? (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[30px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full border-2 border-white bg-[#A7A7B0]"
                  />
                ) : (
                  <>
                    <SpineNode index={index} />
                    {index < layers.length - 1 && <SpineSegment index={index} />}
                  </>
                )}

                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold tracking-[2px] text-[#D9794E]">
                    {layer.name}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {layer.skills.map((skill) => (
                    <SkillChip
                      key={skill}
                      skill={skill}
                      hovered={hoveredSkill}
                      onHover={setHoveredSkill}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT: Achievements & Expertise */}
        <div className="relative flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#D9794E]">
              Experience & Achievements
            </span>

            <h3 className="mt-3 text-3xl font-extrabold leading-tight text-[#171717] md:text-4xl">
              Engineering ideas into
              <span className="text-[#D9794E]"> real impact.</span>
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#89848B]">
              Building scalable applications, intelligent solutions and
              reliable digital products across different industries.
            </p>
          </motion.div>

          {/* Achievement Statistics */}
          <div className="space-y-4">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ x: 7 }}
                className="group relative flex items-center gap-5 overflow-hidden rounded-[22px] border border-[#E8E3E1] bg-gradient-to-r from-white via-[#FAF8F7] to-[#F0EAE7] p-5 shadow-[0_8px_25px_rgba(40,30,30,0.05)] transition-all duration-300 hover:border-[#8E8E9A] hover:shadow-[0_12px_30px_rgba(58,58,68,0.12)]"
              >
                <div className="absolute left-0 top-0 h-full w-[4px] bg-[#D9794E] opacity-50 transition-all duration-300 group-hover:opacity-100" />

                <div className="w-[85px] shrink-0 text-4xl font-black tracking-tight text-[#D9794E] sm:w-[105px] sm:text-5xl md:text-6xl">
                  <CountUp value={item.value} suffix={item.suffix} />
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#242126]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-6 text-[#89848B]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Expertise Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[2px] text-[#514D54]">
              Areas of Expertise
            </h4>

            <div className="flex flex-wrap gap-2">
              {[
                "AI Integration",
                "Healthcare Platforms",
                "Voice Automation",
                "Blockchain",
                "Real-time Systems",
                "Payment Integration",
                "Database Optimization",
                "API Development",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#E6DCD7] bg-[#F8F3F0] px-3 py-2 text-xs font-semibold text-[#686068] transition-all duration-300 hover:border-[#D9794E] hover:bg-[#FCE8DE] hover:text-[#C66C43]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Skill Categories */}
      <div className="mt-24">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#D9794E]">
            Technical Stack
          </span>

          <h3 className="mt-3 text-3xl font-bold text-[#171717]">
            Core Competencies
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="min-w-0 rounded-[22px] border border-[#E8E3E1] bg-white/70 p-4 transition-all duration-500 hover:rounded-[30px] hover:border-[#D9794E] hover:shadow-[0_12px_35px_rgba(217,121,78,0.13)] sm:rounded-[25px] sm:p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8E8DF] text-[#D9794E]">
                    <Icon size={21} />
                  </div>

                  <h4 className="font-bold text-[#252129]">{group.title}</h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E8E3E1] bg-[#F8F7F6] px-3 py-2 text-xs font-medium text-[#68636B] transition-all duration-300 hover:border-[#D9794E] hover:bg-[#FCEDE5] hover:text-[#C66C43]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}