"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Code2, Palette, Lightbulb, Rocket } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Developing scalable MERN stack applications using React, Next.js, Node.js and Express.js.",
  },
  {
    icon: Palette,
    title: "Backend & API Architecture",
    description:
      "Building RESTful APIs, secure authentication systems, payment integrations and application workflows.",
  },
  {
    icon: Lightbulb,
    title: "Database Engineering",
    description:
      "Designing MongoDB schemas, aggregation pipelines, indexes and optimized database queries.",
  },
  {
    icon: Rocket,
    title: "AI & Real-Time Integrations",
    description:
      "Integrating AI-powered solutions, LLM APIs, Socket.IO messaging and third-party services.",
  },
];

export default function About() {
  return (
    <section id="about" className="container pt-16 pb-8">
      <div className="grid items-center gap-14 md:grid-cols-2">
        {/* Image Reveal */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 60, scale: 0.92, filter: "blur(12px)" }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#D9794E]/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[35px] border border-white/70 bg-[#E5E4EB] p-3 shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
              alt="Developer workspace"
              width={900}
              height={600}
              className="h-[420px] w-full rounded-[28px] object-cover"
            />
          </div>
        </motion.div>

        {/* Content Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          {/* Section Label */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#D9794E]"
          >
            About Me
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="whitespace-nowrap text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
          >
            Turning Ideas Into <span className="accent-text">Reality</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 text-base leading-8 text-[#666666]"
          >
            I&apos;m Muhammad Ali, a Full Stack and MERN Stack Developer
            specializing in building scalable, high-performance web
            applications. With experience across frontend and backend
            development, I work with React, Next.js, Node.js, Express.js and
            MongoDB to create reliable digital solutions. My work includes
            RESTful APIs, real-time systems, AI integrations and database
            optimization. I focus on writing maintainable code and delivering
            efficient, user-focused applications.
          </motion.p>

          {/* Feature Cards */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + index * 0.15,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.3 },
                  }}
                  className="rounded-2xl border border-[#E8E3E1] bg-white/75 p-5 shadow-sm transition-all duration-500 hover:rounded-[25px] hover:border-[#D9794E] hover:shadow-[0_12px_35px_rgba(217,121,78,0.18)]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4D9C9]/60 text-[#D9794E]">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-bold text-[#111111]">{feature.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-[#666666]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
