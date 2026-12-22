"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail, Code2 } from "lucide-react";

/* ---------------- DYNAMIC 3D SCENE ---------------- */

type HeroSceneProps = {
  onReady: () => void;
};

const HeroScene = dynamic<HeroSceneProps>(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

/* ---------------- TECH CARDS AS NEURAL NETWORK NODES ---------------- */

const techCards = [
  { name: "JavaScript", x: 50, y: 6 },
  { name: "TypeScript", x: 84, y: 18 },
  { name: "React.js", x: 90, y: 42 },
  { name: "Next.js", x: 82, y: 68 },
  { name: "Node.js", x: 50, y: 92 },
  { name: "Express.js", x: 18, y: 70 },
  { name: "MongoDB", x: 10, y: 42 },
  { name: "Tailwind CSS", x: 16, y: 18 },
];

// centre of the metallic sphere in the same % space
const CORE = { x: 50, y: 40 };

function TechNetwork() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Connection lines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {techCards.map((t, i) => {
          const next = techCards[(i + 1) % techCards.length];
          return (
            <line
              key={`ring-${t.name}`}
              x1={t.x}
              y1={t.y}
              x2={next.x}
              y2={next.y}
              stroke="#B5B3C4"
              strokeWidth="1"
              strokeDasharray="3 5"
              opacity="0.7"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}

        {techCards.map((t) => (
          <line
            key={`core-${t.name}`}
            x1={CORE.x}
            y1={CORE.y}
            x2={t.x}
            y2={t.y}
            stroke="#8E8E9A"
            strokeWidth="1.5"
            opacity="0.6"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Signals travelling from the sphere to each card */}
      {!reduce &&
        techCards.map((t, i) => (
          <motion.span
            key={`pulse-${t.name}`}
            className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3A3A44] shadow-[0_0_10px_#3A3A44]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 1, 1, 0],
              left: [`${CORE.x}%`, `${t.x}%`],
              top: [`${CORE.y}%`, `${t.y}%`],
              scale: [0.6, 1, 1, 0.6],
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 1,
              delay: 1 + i * 0.35,
              ease: "easeInOut",
              opacity: {
                times: [0, 0.1, 0.9, 1],
                duration: 2.6,
                repeat: Infinity,
                repeatDelay: 1,
                delay: 1 + i * 0.35,
              },
            }}
          />
        ))}

      {/* Cards */}
      {techCards.map((t, i) => (
        <div
          key={t.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              reduce
                ? { opacity: 1, scale: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: [0, -4, 0],
                    boxShadow: [
                      "0 0 0 0 rgba(90,90,102,0)",
                      "0 0 0 0 rgba(90,90,102,0)",
                      "0 0 0 7px rgba(90,90,102,0.25)",
                      "0 0 0 0 rgba(90,90,102,0)",
                    ],
                  }
            }
            transition={{
              opacity: { duration: 0.7, delay: 0.5 + i * 0.1 },
              scale: { duration: 0.7, delay: 0.5 + i * 0.1 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              boxShadow: {
                duration: 3.6,
                times: [0, 0.7, 0.8, 1],
                repeat: Infinity,
                delay: 1 + i * 0.35,
              },
            }}
            className="pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/80 bg-white/80 px-3 py-2 text-xs font-semibold text-[#25232A] shadow-lg backdrop-blur-xl transition-colors duration-300 hover:border-[#D9794E] hover:text-[#D9794E]"
          >
            <span className="h-2 w-2 rounded-full bg-[#55555F]" />
            {t.name}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- NEURAL BACKGROUND (SUBTLE) ---------------- */

function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let frame = 0;
    let w = 0;
    let h = 0;

    const dots = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      dots.forEach((d, i) => {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > 1) d.vx *= -1;
          if (d.y < 0 || d.y > 1) d.vy *= -1;
        }

        const x = d.x * w;
        const y = d.y * h;
        const near = Math.hypot(x - mouse.x, y - mouse.y) < 140;

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const ox = o.x * w;
          const oy = o.y * h;
          const dist = Math.hypot(x - ox, y - oy);

          if (dist > 160) continue;

          const fade = 1 - dist / 160;

          ctx.strokeStyle = `rgba(110,110,125,${fade * (near ? 0.45 : 0.14)})`;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(ox, oy);
          ctx.stroke();

          if ((i + j) % 8 === 0) {
            const t = (time / 2200 + i * 0.13) % 1;
            ctx.fillStyle = `rgba(58,58,68,${fade * 0.8})`;
            ctx.beginPath();
            ctx.arc(x + (ox - x) * t, y + (oy - y) * t, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.fillStyle = `rgba(110,110,125,${near ? 0.8 : 0.3})`;
        ctx.beginPath();
        ctx.arc(x, y, near ? 3.5 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      if (still) draw(0);
    };

    const move = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move);
    if (!still) frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

/* ---------------- SKILLS TICKER ---------------- */

const skills = [
  "React.js",
  "Next.js",
  "Angular",
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Material UI",
  "Ant Design",
  "Bootstrap",
  "SASS / SCSS",
  "Redux",
  "React Query",
  "Context API",
  "Node.js",
  "Express.js",
  "Django",
  "FastAPI",
  "RESTful APIs",
  "JWT",
  "OAuth 2.0",
  "Prisma ORM",
  "TypeORM",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Firebase",
  "Supabase",
  "Redis",
  "Git",
  "GitHub",
  "Docker",
  "AWS",
  "Nginx",
  "CI/CD",
  "Vercel",
  "Postman",
  "Jest",
  "Vitest",
  "Cypress",
  "Mocha",
  "Supertest",
  "Lighthouse",
  "OpenAI API",
  "TensorFlow.js",
  "LLM Integration",
  "Socket.IO",
  "WebSockets",
  "Stripe",
  "PayPal",
  "Cloudinary",
];

function SkillsTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative mt-12 overflow-hidden border-y border-[#DAD6D8]/70 bg-white/35 py-5 backdrop-blur-sm">
      <div className="mb-4 text-center text-[15px] font-bold uppercase tracking-[0.35em] text-[#89858B]">
        Technologies & Tools
      </div>

      <motion.div
        className="flex w-max items-center gap-5 pr-5"
        animate={isPaused ? undefined : { x: ["0%", "-50%"] }}
        transition={{
          duration: 95,
          repeat: Infinity,
          ease: "linear",
        }}
        onHoverStart={() => setIsPaused(true)}
        onHoverEnd={() => setIsPaused(false)}
      >
        {[...skills, ...skills].map((skill, index) => (
          <div key={`${skill}-${index}`} className="flex items-center gap-5">
            <span className="whitespace-nowrap rounded-full border border-[#E6DFDC] bg-white/75 px-5 py-3 text-sm font-semibold text-[#36343A] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A7A7B0] hover:text-[#555560]">
              {skill}
            </span>
            <span className="text-xl text-[#A7A7B0]">✳</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------- HERO SECTION ---------------- */

export default function Hero() {
  const [sceneReady, setSceneReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
([entry]) => {
  setIsVisible(entry.isIntersecting);

  if (entry.isIntersecting) {
    setSceneReady(false);
  }
},
      { threshold: 0.1 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden px-6 pb-8 pt-32 md:px-12 lg:px-20"
      >
        <NeuralBackground />

        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute right-[8%] top-[15%] z-0 h-96 w-96 rounded-full bg-[#D7D7DF]/25 blur-[120px]" />

        <div className="relative z-10 mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8E3E1] bg-white/70 px-4 py-2 text-sm font-medium text-[#36343A] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Available for Opportunities
            </div>

            <p className="mb-2 text-3xl font-medium text-[#171717] sm:text-5xl">
              Hi, I&apos;m
            </p>

            <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-[#171717] xl:text-7xl">
              Muhammad <span className="text-[#D9794E]">Ali.</span>
            </h1>

            <div className="mt-6 flex items-center gap-4">
              <h2 className="whitespace-nowrap text-lg font-bold text-[#242329] sm:text-2xl">
                Senior Full Stack Developer
              </h2>
              <div className="h-px flex-1 bg-[#99949A]/70" />
            </div>

            <p className="mt-5 max-w-lg text-base leading-8 text-[#55535B] sm:text-lg">
              I specialize in building scalable, high-performance web
              applications with modern technologies, creating seamless user
              experiences through clean architecture and efficient development.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-sm font-semibold !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9794E] hover:shadow-xl"
              >
                View My Projects
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#D6D1D5] bg-white/60 px-7 py-4 text-sm font-semibold text-[#242329] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D9794E] hover:text-[#D9794E]"
              >
                <Mail size={17} />
                Contact Me
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/muhammad-ali-1159b7177?"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E0DE] bg-white/80 text-[#171717] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9794E] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.98h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V8.98h3.56v11.47ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                </svg>
              </a>

              <a
                href="mailto:mali3473550895@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E0DE] bg-white/80 text-[#171717] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9794E] hover:text-white"
              >
                <Mail size={19} />
              </a>

              <a
                href="#projects"
                aria-label="Projects"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E0DE] bg-white/80 text-[#171717] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9794E] hover:text-white"
              >
                <Code2 size={19} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT 3D VISUAL */}
          <motion.div
 initial={{ opacity: 0, x: -35 }}
animate={
  sceneReady
    ? { opacity: 1, x: 0 }
    : { opacity: 0, x: -35 }
}
transition={{
  duration: 2.5,
  ease: "easeOut",
}}
            className="relative mx-auto h-[410px] w-full max-w-[570px] sm:h-[530px]"
          >
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D7D7DF]/20 blur-[90px]" />

            <div ref={containerRef} className="absolute inset-0">
              {isVisible && (
<HeroScene
  onReady={() =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setSceneReady(true))
    )
  }
/>
              )}
            </div>

            {/* TECHNOLOGY CARDS AS NEURAL NETWORK NODES */}
            <TechNetwork />

            {/* HANDWRITTEN MESSAGE */}
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [0, 1, 0] }}
              whileHover={{ scale: 1.08, rotate: -2 }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-[525px] z-20 hidden w-[220px] text-center xl:block"
            >
              <p className="rotate-[-5deg] text-lg font-medium italic leading-7 text-[#333039] transition-colors duration-300 hover:text-[#D9794E]">
                Let&apos;s build something amazing together
              </p>
              <div className="ml-5 mt-2 h-5 w-28 rotate-[-8deg] rounded-[50%] border-b border-[#D9794E]" />
            </motion.div>
          </motion.div>
        </div>

        {/* SCROLL HINT */}
        <a
          href="#about"
          className="relative z-10 mx-auto mt-5 hidden w-fit items-center gap-2 text-xs text-[#77747A] transition hover:text-[#D9794E] md:flex"
        >
          <ArrowDown size={15} />
          Scroll to explore
        </a>
      </section>

      <SkillsTicker />
    </>
  );
}