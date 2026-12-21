
"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  ContactShadows,
} from "@react-three/drei";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
} from "lucide-react";
import * as THREE from "three";

/* ---------------- 3D METALLIC SPHERE ---------------- */

function MetallicSphere() {
  const sphereRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.8;
      sphereRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.2}>
      <group ref={sphereRef} position={[0, 0.45, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.18, 5]} />
          <meshPhysicalMaterial
            color="#9999A3"
            metalness={1}
            roughness={0.32}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        <mesh scale={1.006} rotation={[0.4, 0.7, 0.2]}>
          <torusGeometry args={[0.83, 0.055, 16, 120]} />
          <meshStandardMaterial
            color="#383841"
            metalness={1}
            roughness={0.3}
          />
        </mesh>

        <mesh scale={1.008} rotation={[1.2, 0.3, 0.8]}>
          <torusGeometry args={[0.96, 0.025, 16, 120]} />
          <meshStandardMaterial
            color="#D0D0D8"
            metalness={1}
            roughness={0.2}
          />
        </mesh>

        <mesh rotation={[1.05, 0.15, -0.38]}>
          <torusGeometry args={[1.65, 0.035, 16, 160]} />
          <meshStandardMaterial
            color="#F5A17A"
            metalness={0.9}
            roughness={0.16}
            emissive="#D9794E"
            emissiveIntensity={0.65}
          />
        </mesh>

        <mesh rotation={[0.85, 0.3, 0.45]}>
          <torusGeometry args={[1.85, 0.018, 16, 160]} />
          <meshStandardMaterial
            color="#E5E2E8"
            metalness={1}
            roughness={0.15}
          />
        </mesh>

        <mesh rotation={[1.3, 0.6, 0.15]}>
          <torusGeometry args={[1.48, 0.012, 12, 120]} />
          <meshStandardMaterial
            color="#FFD0B8"
            emissive="#D9794E"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>
    </Float>
  );
}

/* ---------------- FLOATING METALLIC BALLS ---------------- */

function FloatingBalls() {
  const balls = [
    { position: [-1.8, 1.65, 0.2] as [number, number, number], size: 0.12 },
    { position: [1.85, -0.45, 0.3] as [number, number, number], size: 0.13 },
    { position: [-1.5, -0.9, 0.5] as [number, number, number], size: 0.07 },
    { position: [0.1, 1.9, 0.4] as [number, number, number], size: 0.06 },
    { position: [2.0, 0.65, 0.6] as [number, number, number], size: 0.09 },
    { position: [2.1, -0.1, 0.4] as [number, number, number], size: 0.07 },
    { position: [1.9, -1.45, 0.3] as [number, number, number], size: 0.10 },
  ];

  return (
    <>
      {balls.map((ball, index) => (
        <Float
          key={index}
          speed={1.5 + index * 0.3}
          floatIntensity={0.8}
        >
          <mesh position={ball.position}>
            <sphereGeometry args={[ball.size, 32, 32]} />
            <meshPhysicalMaterial
              color="#C4C4CC"
              metalness={1}
              roughness={0.12}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

/* ---------------- METALLIC PEDESTAL ---------------- */

function Pedestal() {
  return (
    <group position={[0, -1.42, 0]}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.12, 96]} />
        <meshPhysicalMaterial
          color="#B8B8C2"
          metalness={0.95}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>

      <mesh position={[0, 0.085, 0]}>
        <torusGeometry args={[1.14, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#F5A17A"
          emissive="#D9794E"
          emissiveIntensity={1.1}
        />
      </mesh>

      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.88, 0.95, 0.2, 96]} />
        <meshPhysicalMaterial
          color="#92929D"
          metalness={1}
          roughness={0.22}
          clearcoat={1}
        />
      </mesh>

      <mesh position={[0, -0.16, 0]}>
        <cylinderGeometry args={[1.22, 1.3, 0.08, 96]} />
        <meshPhysicalMaterial
          color="#D5D3DB"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, -0.205, 0]}>
        <torusGeometry args={[1.24, 0.018, 12, 100]} />
        <meshStandardMaterial
          color="#F4B18F"
          emissive="#D9794E"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

/* ---------------- 3D SCENE ---------------- */

function HeroScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas
      onCreated={onReady}
      camera={{ position: [0, 0, 7], fov: 38 }}
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight position={[4, 5, 5]} intensity={3} />

      <pointLight
        position={[-3, 2, 3]}
        intensity={35}
        color="#F5B18E"
      />

      <pointLight
        position={[3, -1, 2]}
        intensity={20}
        color="#FFFFFF"
      />

      <Environment preset="studio" />

      <MetallicSphere />
      <FloatingBalls />
      <Pedestal />

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.28}
        scale={5}
        blur={2.5}
      />
    </Canvas>
  );
}

/* ---------------- SKILLS TICKER ---------------- */

const skills = [
  // Frontend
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

  // Backend
  "Node.js",
  "Express.js",
  "Django",
  "FastAPI",
  "RESTful APIs",
  "JWT",
  "OAuth 2.0",
  "Prisma ORM",
  "TypeORM",

  // Databases
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Firebase",
  "Supabase",
  "Redis",

  // DevOps & Tools
  "Git",
  "GitHub",
  "Docker",
  "AWS",
  "Nginx",
  "CI/CD",
  "Vercel",
  "Postman",

  // Testing
  "Jest",
  "Vitest",
  "Cypress",
  "Mocha",
  "Supertest",
  "Lighthouse",

  // AI & Real-Time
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
  animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
  transition={{
    duration: 95,
    repeat: Infinity,
    ease: "linear",
  }}
  onHoverStart={() => setIsPaused(true)}
  onHoverEnd={() => setIsPaused(false)}
>
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`${skill}-${index}`}
              className="flex items-center gap-5"
            >
              <span className="whitespace-nowrap rounded-full border border-[#E6DFDC] bg-white/75 px-5 py-3 text-sm font-semibold text-[#36343A] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D9794E] hover:text-[#D9794E]">
                {skill}
              </span>

              <span className="text-xl text-[#D9794E]">✳</span>
            </div>
          ))}
        </motion.div>
      </div>
   
  );
}

/* ---------------- HERO SECTION ---------------- */

export default function Hero() {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden px-6 pb-8 pt-32 md:px-12 lg:px-20"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute right-[8%] top-[15%] h-96 w-96 rounded-full bg-[#E9B69D]/20 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1.1fr]">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={
              sceneReady
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -35 }
            }
            transition={{
              duration: 1.1,
delay: 0.1,
              ease: "easeOut",
            }}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8E3E1] bg-white/70 px-4 py-2 text-sm font-medium text-[#36343A] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Available for Opportunities
            </div>

            <p className="mb-2 text-3xl font-medium text-[#171717] sm:text-5xl">
              Hi, I'm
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
             I specialize in building scalable, high-performance web applications with modern technologies, creating seamless user experiences through clean architecture and efficient development.
            </p>

            {/* Buttons */}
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

            {/* Social links */}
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
            initial={{
              opacity: 0,
              scale: 0.88,
              filter: "blur(18px)",
            }}
            animate={
              sceneReady
                ? {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                  }
                : {
                    opacity: 0,
                    scale: 0.88,
                    filter: "blur(18px)",
                  }
            }
            transition={{
             duration: 1.1,
delay: 0.1,
              ease: "easeOut",
            }}
            className="relative mx-auto h-[410px] w-full max-w-[570px] sm:h-[530px]"
          >
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7A889]/20 blur-[90px]" />

            <div className="absolute inset-0">
              <HeroScene onReady={() => setSceneReady(true)} />
            </div>

            {/* Orbiting Technology Cards */}
            <div className="pointer-events-none absolute inset-0 z-10">
              {[
                {
                  name: "JavaScript",
                  position: "left-[45%] top-[-3%]",
                  delay: 0,
                },
                {
                  name: "TypeScript",
                  position: "right-[2%] top-[24%]",
                  delay: 0.3,
                },
                {
                  name: "React.js",
                  position: "right-0 top-[47%]",
                  delay: 0.6,
                },
                {
                  name: "Next.js",
                  position: "right-[4%] bottom-[18%]",
                  delay: 0.9,
                },
                {
                  name: "Node.js",
                  position: "left-[39%] bottom-[3%]",
                  delay: 1.2,
                },
                {
                  name: "Express.js",
                  position: "left-[5%] bottom-[18%]",
                  delay: 1.5,
                },
                {
                  name: "MongoDB",
                  position: "left-0 top-[47%]",
                  delay: 1.8,
                },
                {
                  name: "Tailwind CSS",
                  position: "left-[1%] top-[24%]",
                  delay: 2.1,
                },
              ].map((tech) => (
               <motion.span
  key={tech.name}
  initial={{ opacity: 0, scale: 0.7 }}
  animate={{
    opacity: 1,
    scale: 1,
    y: [0, -8, 0],
    rotate: [0, 2, 0],
                      }}
                      transition={{
  opacity: {
    duration: 0.7,
    delay: 1.5 + tech.delay * 0.2,
  },
  scale: {
    duration: 0.7,
    delay: 1.5 + tech.delay * 0.2,
  },
  y: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  },
  rotate: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  },
}}
                  className={`pointer-events-auto absolute ${tech.position} whitespace-nowrap rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#25232A] shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D9794E] hover:text-[#D9794E]`}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>

            {/* Handwritten message */}
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [0, 1, 0] }}
              whileHover={{ scale: 1.08, rotate: -2 }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 left-[525px] z-20 w-[220px] text-center"
            >
              <p className="rotate-[-5deg] text-lg font-medium italic leading-7 text-[#333039] transition-colors duration-300 hover:text-[#D9794E]">
                Let's build something amazing together
              </p>
              <div className="ml-5 mt-2 h-5 w-28 rotate-[-8deg] rounded-[50%] border-b border-[#D9794E]" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <a
          href="#about"
          className="mx-auto mt-5 hidden w-fit items-center gap-2 text-xs text-[#77747A] transition hover:text-[#D9794E] md:flex"
        >
          <ArrowDown size={15} />
          Scroll to explore
        </a>
      </section>

      {/* Moving skills slider */}
      <SkillsTicker />
    </>
  );
}
