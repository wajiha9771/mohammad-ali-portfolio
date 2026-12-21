
"use client";

import { motion } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Cloud,
  BrainCircuit,
  Layers3,
  Workflow,
  ShieldCheck,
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


const floatingSkills = [
  { name: "React.js", x: "8%", y: "19%", size: "small" },
  { name: "Node.js", x: "36%", y: "13%", size: "small" },
  { name: "MongoDB", x: "67%", y: "17%", size: "small" },
  { name: "Next.js", x: "84%", y: "35%", size: "small" },

  { name: "JavaScript", x: "20%", y: "37%", size: "small" },
  { name: "TypeScript", x: "48%", y: "30%", size: "small" },
  { name: "Express.js", x: "72%", y: "49%", size: "small" },
  { name: "REST APIs", x: "7%", y: "57%", size: "small" },

  { name: "Socket.IO", x: "34%", y: "53%", size: "small" },
  { name: "PostgreSQL", x: "57%", y: "67%", size: "small" },
  { name: "MySQL", x: "83%", y: "70%", size: "small" },
  { name: "Redis", x: "17%", y: "78%", size: "small" },

  { name: "Docker", x: "44%", y: "83%", size: "small" },
  { name: "AWS", x: "70%", y: "85%", size: "small" },
  { name: "Nginx", x: "89%", y: "10%", size: "small" },
  { name: "CI/CD", x: "4%", y: "37%", size: "small" },

  { name: "OpenAI API", x: "27%", y: "62%", size: "small" },
  { name: "TensorFlow.js", x: "53%", y: "45%", size: "small" },
  { name: "LLM Integration", x: "76%", y: "31%", size: "small" },
  { name: "Git", x: "12%", y: "91%", size: "small" },

  { name: "GitHub", x: "37%", y: "93%", size: "small" },
  { name: "Postman", x: "61%", y: "94%", size: "small" },
  { name: "Jest", x: "89%", y: "91%", size: "small" },
  { name: "Cypress", x: "91%", y: "54%", size: "small" },
];

const stats = [
  {
    number: "5+",
    label: "Years of professional experience",
    detail: "Full Stack & MERN development",
  },
  {
    number: "4",
    label: "Professional companies",
    detail: "Working across different teams",
  },
  {
    number: "8+",
    label: "Featured projects",
    detail: "Web, AI, healthcare & enterprise platforms",
  },
];

function FloatingSkill({
  skill,
  index,
}: {
  skill: (typeof floatingSkills)[number];
  index: number;
}) {
  const sizeClass =
    skill.size === "large"
      ? "h-[105px] w-[105px] text-xs sm:h-[120px] sm:w-[120px]"
      : skill.size === "medium"
        ? "h-[85px] w-[85px] text-[11px] sm:h-[98px] sm:w-[98px]"
        : "h-[70px] w-[70px] text-[10px] sm:h-[78px] sm:w-[78px]";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      animate={{
        y: [0, -12, 0],
        rotate: [45, 48, 45],
      }}
      transition={{
        opacity: { duration: 0.7, delay: index * 0.1 },
        scale: { duration: 0.7, delay: index * 0.1 },
        y: {
          duration: 3 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        },
        rotate: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      style={{
        left: skill.x,
        top: skill.y,
      }}
      className="absolute z-10"
    >
      <div
      className={`group flex ${sizeClass} rotate-0 items-center justify-center rounded-[24px] border border-white/90 bg-gradient-to-br from-[#E8E1DE] via-[#D9D0CD] to-[#C8BDBB] shadow-[0_12px_35px_rgba(70,60,60,0.16)] transition-all duration-500 hover:border-[#D9794E] hover:shadow-[0_15px_40px_rgba(217,121,78,0.25)]`}
      >
        <span className="-rotate-45 text-center font-bold text-[#514D54] transition-colors duration-300 group-hover:text-[#D9794E]">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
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
  Skills &{" "}
  <span className="text-[#D9794E]">Technologies</span>
</h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#77727A]">
          A versatile technology stack for building scalable applications,
          intelligent systems and modern digital experiences.
        </p>
      </motion.div>

      {/* Floating Skills + Statistics */}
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

  <div className="relative z-10 mx-auto flex w-full max-w-[480px] flex-col gap-3">
    {[
      { name: "01 / FRONTEND", skills: ["React.js", "Next.js", "JavaScript", "TypeScript"] },
      { name: "02 / BACKEND", skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
      { name: "03 / DATABASE", skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
      { name: "04 / AI INTEGRATION", skills: ["OpenAI API", "TensorFlow.js", "LLM Integration"] },
      { name: "05 / CLOUD & DEVOPS", skills: ["AWS", "Docker", "Nginx", "CI/CD"] },
      { name: "06 / TOOLS & TESTING", skills: ["Git", "GitHub", "Postman", "Jest", "Cypress"] },
    ].map((layer, index) => (
      <motion.div
        key={layer.name}
        initial={{ opacity: 0, x: -35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: index * 0.12 }}
        whileHover={{ x: 8, scale: 1.02 }}
        className="group relative rounded-2xl border border-white/90 bg-gradient-to-r from-white via-[#F5F1EF] to-[#E7DEDA] p-4 shadow-[0_8px_20px_rgba(50,40,40,0.09)] transition-all duration-300 hover:border-[#D9794E]/60 hover:shadow-[0_12px_30px_rgba(217,121,78,0.18)]"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-extrabold tracking-[2px] text-[#D9794E]">
            {layer.name}
          </span>
         
        </div>

        <div className="flex flex-wrap gap-2">
          {layer.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#DDD5D2] bg-white/80 px-3 py-1.5 text-sm font-semibold text-[#514D54] transition-colors duration-300 group-hover:border-[#D9794E]/40 group-hover:text-[#C66C43]"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    ))}
  </div>
</div>


        {/* RIGHT: Statistics */}
       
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
    {[
      {
        number: "5+",
        title: "Years of Experience",
        detail: "Professional Full Stack Development",
      },
      {
        number: "4",
        title: "Companies",
        detail: "Professional software development experience",
      },
      {
        number: "8+",
        title: "Featured Projects",
        detail: "Enterprise and client-focused applications",
      },
    ].map((item, index) => (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        whileHover={{ x: 7 }}
        className="group relative flex items-center gap-5 overflow-hidden rounded-[22px] border border-[#E8E3E1] bg-gradient-to-r from-white via-[#FAF8F7] to-[#F0EAE7] p-5 shadow-[0_8px_25px_rgba(40,30,30,0.05)] transition-all duration-300 hover:border-[#D9794E]/50 hover:shadow-[0_12px_30px_rgba(217,121,78,0.12)]"
      >
        <div className="absolute left-0 top-0 h-full w-[4px] bg-[#D9794E] opacity-50 transition-all duration-300 group-hover:opacity-100" />

        <div className="w-[85px] shrink-0 text-4xl font-black tracking-tight text-[#D9794E] sm:w-[105px] sm:text-5xl md:text-6xl">
          {item.number}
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

                  <h4 className="font-bold text-[#252129]">
                    {group.title}
                  </h4>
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
