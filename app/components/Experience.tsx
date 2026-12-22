"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  RoundedBox,
  Line,
} from "@react-three/drei";

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Building2,
  BrainCircuit,
  Workflow,
  Code2,
  Globe,
} from "lucide-react";

type ExperienceItem = {
  number: string;
  company: string;
  role: string;
  period: string;
  location: string;
  icon: React.ElementType;
  description: string[];
  technologies: string[];
};

const experiences: ExperienceItem[] = [
  {
    number: "01",
    company: "Analytica",
    role: "Senior Software Engineer",
    period: "May 2025 — Present",
    location: "Lahore, Pakistan",
    icon: Building2,
    description: [
      "Developing ClixCreative, an event media platform with AI-powered face recognition using TensorFlow.js.",
      "Implementing Stripe Connect for revenue sharing, subscriptions, real-time messaging and notifications.",
      "Building authentication, HR and sales modules for the Diatch medical distribution platform.",
      "Developing and integrating telemedicine APIs for NexaCare.",
      "Collaborating on code reviews, application performance and scalable software architecture.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TensorFlow.js",
      "Stripe Connect",
      "Socket.IO",
    ],
  },
  {
    number: "02",
    company: "Senarios",
    role: "Software Engineer",
    period: "Aug 2024 — May 2025",
    location: "Pakistan",
    icon: BrainCircuit,
    description: [
      "Worked on AI-powered voice bots and conversational automation platforms.",
      "Developed visual chatbot builders with interactive workflows and integrations.",
      "Contributed to blockchain-based platforms and modern web applications.",
      "Built responsive interfaces and integrated backend APIs and payment services.",
      "Worked with Agile teams to improve application performance and user experience.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "AI Integrations",
      "Payment APIs",
      "Blockchain",
    ],
  },
  {
    number: "03",
    company: "Mettle Sol",
    role: "Software Engineer / MERN Stack Developer",
    period: "May 2023 — Aug 2024",
    location: "Pakistan",
    icon: Workflow,
    description: [
      "Developed web applications including health tracking and booking platforms.",
      "Built responsive user interfaces using React.js and Next.js.",
      "Developed backend services and integrated APIs using Node.js and Express.js.",
      "Designed MongoDB schemas and improved database performance.",
      "Worked on appointment management, third-party integrations and application workflows.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JavaScript",
    ],
  },
  {
    number: "04",
    company: "Computan",
    role: "Software Engineer",
    period: "Feb 2021 — Mar 2022",
    location: "Pakistan",
    icon: Code2,
    description: [
      "Contributed to web application development and backend functionality.",
      "Worked on a quiz management system and the Islamic Relief Canada platform.",
      "Developed and integrated RESTful APIs for application features.",
      "Worked with relational and NoSQL databases.",
      "Contributed to authentication workflows and donor platform functionality.",
    ],
    technologies: [
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "SQL",
      "Authentication",
    ],
  },
];

// Shared materials
const silver = new THREE.MeshPhysicalMaterial({
  color: "#C9C9D0",
  metalness: 0.9,
  roughness: 0.2,
  clearcoat: 1,
});

const orange = new THREE.MeshStandardMaterial({
  color: "#D9794E",
  metalness: 0.7,
  roughness: 0.22,
  emissive: "#D9794E",
  emissiveIntensity: 0.65,
});

const darkMetal = new THREE.MeshStandardMaterial({
  color: "#55545D",
  metalness: 0.9,
  roughness: 0.25,
});

type Vec3 = [number, number, number];

// ------------------------------------
// NEURAL SIGNAL (travels along a line inside any 3D scene)
// ------------------------------------

function SignalPulse({
  from,
  to,
  speed = 0.4,
  offset = 0,
  size = 0.045,
}: {
  from: Vec3;
  to: Vec3;
  speed?: number;
  offset?: number;
  size?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<THREE.Mesh>(null);
  const progress = useRef(offset);
  const a = useMemo(() => new THREE.Vector3(...from), [from]);
  const b = useMemo(() => new THREE.Vector3(...to), [to]);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh || reduce) return;

    progress.current = (progress.current + delta * speed) % 1;
    mesh.position.lerpVectors(a, b, progress.current);
    mesh.scale.setScalar(Math.sin(Math.PI * progress.current));
  });

  if (reduce) return null;

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color="#3A3A44" toneMapped={false} />
    </mesh>
  );
}

function NeuralLine({ from, to }: { from: Vec3; to: Vec3 }) {
  return (
    <>
      <Line
        points={[from, to]}
        color="#8E8E9A"
        lineWidth={1}
        transparent
        opacity={0.55}
      />
      <SignalPulse from={from} to={to} speed={0.35} size={0.04} />
    </>
  );
}

// ------------------------------------
// 01. ANALYTICA — AI NEURAL NETWORK
// ------------------------------------

const ORIGIN: Vec3 = [0, 0, 0];

const NN_NODES: Vec3[] = [
  [-1.3, 0.9, 0],
  [0, 1.3, 0.2],
  [1.3, 0.8, 0],
  [-1.3, -0.8, 0],
  [1.3, -0.9, 0],
  [0, -1.3, 0.2],
];

function NeuralNetwork() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* Central AI Core */}
      <Float speed={2} floatIntensity={0.25}>
        <mesh>
          <icosahedronGeometry args={[0.48, 2]} />
          <primitive object={silver} attach="material" />
        </mesh>

        <mesh rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[0.72, 0.018, 12, 80]} />
          <primitive object={orange} attach="material" />
        </mesh>

        <mesh rotation={[1, 0.5, 0.8]}>
          <torusGeometry args={[0.9, 0.009, 12, 80]} />
          <primitive object={silver} attach="material" />
        </mesh>
      </Float>

      {/* Neural Connections */}
      {NN_NODES.map((pos, i) => {
        const direction = new THREE.Vector3(...pos);

        return (
          <group key={i}>
            <mesh
              position={direction.clone().multiplyScalar(0.5)}
              quaternion={new THREE.Quaternion().setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                direction.clone().normalize()
              )}
            >
              <cylinderGeometry
                args={[0.012, 0.012, direction.length(), 8]}
              />
              <primitive object={orange} attach="material" />
            </mesh>

            {/* Signal travelling from the core to this node */}
            <SignalPulse
              from={ORIGIN}
              to={pos}
              speed={0.32}
              offset={i * 0.17}
            />

            <Float speed={1.5 + i * 0.2} floatIntensity={0.3}>
              <mesh position={pos}>
                <icosahedronGeometry args={[0.19, 1]} />
                <primitive
                  object={i % 2 === 0 ? orange : silver}
                  attach="material"
                />
              </mesh>
            </Float>
          </group>
        );
      })}

      {/* Neural links between neighbouring nodes */}
      <NeuralLine from={NN_NODES[0]} to={NN_NODES[1]} />
      <NeuralLine from={NN_NODES[1]} to={NN_NODES[2]} />
      <NeuralLine from={NN_NODES[3]} to={NN_NODES[5]} />
      <NeuralLine from={NN_NODES[5]} to={NN_NODES[4]} />

      {/* AI Scan Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.012, 8, 100]} />
        <primitive object={darkMetal} attach="material" />
      </mesh>
    </group>
  );
}

// ------------------------------------
// 02. SENARIOS — CHATBOT WORKFLOW
// ------------------------------------

const BUBBLE_POSITIONS: Vec3[] = [
  [-1.35, 0.85, 0],
  [1.35, 0.85, 0],
  [-1.35, -0.85, 0],
  [1.35, -0.85, 0],
];

// the same axis as each connecting cylinder below, so signals follow the lines
const CHAT_LINKS: [Vec3, Vec3][] = BUBBLE_POSITIONS.map((pos, i) => {
  const theta = i % 2 === 0 ? -0.5 : 0.5;
  const dx = -Math.sin(theta) * 0.75;
  const dy = Math.cos(theta) * 0.75;
  const mx = pos[0] * 0.5;
  const my = pos[1] * 0.5;
  return [
    [mx - dx, my - dy, 0],
    [mx + dx, my + dy, 0],
  ];
});

function ChatbotWorkflow() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.09;
    }
  });

  return (
    <group ref={group}>
      {/* Central Chatbot Hub */}
      <Float speed={2} floatIntensity={0.2}>
        <RoundedBox args={[1.05, 0.8, 0.35]} radius={0.13}>
          <primitive object={silver} attach="material" />
        </RoundedBox>

        {/* Chat bubble indicator */}
        <mesh position={[0, 0, 0.23]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <primitive object={orange} attach="material" />
        </mesh>

        <mesh position={[-0.25, -0.2, 0.24]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>

        <mesh position={[0, -0.2, 0.24]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>

        <mesh position={[0.25, -0.2, 0.24]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>
      </Float>

      {/* Chatbot Workflow Nodes */}
      {BUBBLE_POSITIONS.map((pos, i) => (
        <group key={i}>
          <mesh
            position={[pos[0] * 0.5, pos[1] * 0.5, 0]}
            rotation={[0, 0, i % 2 === 0 ? -0.5 : 0.5]}
          >
            <cylinderGeometry args={[0.012, 0.012, 1.5, 8]} />
            <primitive object={orange} attach="material" />
          </mesh>

          {/* Signal along the workflow line */}
          <SignalPulse
            from={CHAT_LINKS[i][0]}
            to={CHAT_LINKS[i][1]}
            speed={0.3}
            offset={i * 0.25}
          />

          <Float speed={1.8 + i * 0.3} floatIntensity={0.3}>
            <group position={pos}>
              <mesh>
                <sphereGeometry args={[0.35, 32, 32]} />
                <primitive
                  object={i % 2 === 0 ? silver : orange}
                  attach="material"
                />
              </mesh>

              <mesh position={[0, 0, 0.32]}>
                <sphereGeometry args={[0.11, 20, 20]} />
                <primitive object={darkMetal} attach="material" />
              </mesh>
            </group>
          </Float>
        </group>
      ))}

      {/* Voice Waveform */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[-0.8 + i * 0.2, -1.65, 0]}>
          <boxGeometry args={[0.055, 0.2 + Math.sin(i) * 0.12, 0.06]} />
          <primitive object={orange} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

// ------------------------------------
// 03. METTLE SOL — FULL STACK SYSTEM
// ------------------------------------

const FS_DATA_LINES: [Vec3, Vec3][] = [
  [[-0.6, 0.1, 0], [0.6, 0.1, 0]],
  [[-0.55, -0.8, 0], [0.55, -0.8, 0]],
];

const FS_NEURAL_LINES: [Vec3, Vec3][] = [
  [[-0.4, 0.55, 0], [-1.1, -0.35, 0]],
  [[0.4, 0.55, 0], [1.1, -0.1, 0]],
];

function FullStackArchitecture() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.07;
    }
  });

  return (
    <group ref={group}>
      {/* Frontend Display */}
      <Float speed={1.6} floatIntensity={0.18}>
        <group position={[0, 1.15, 0]}>
          <RoundedBox args={[2.2, 1.15, 0.12]} radius={0.08}>
            <primitive object={silver} attach="material" />
          </RoundedBox>

          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.85, 0.8]} />
            <meshStandardMaterial color="#EEECEF" />
          </mesh>

          {[-0.35, 0, 0.35].map((y, i) => (
            <mesh key={i} position={[-0.35, y, 0.09]}>
              <boxGeometry args={[0.85 - i * 0.12, 0.045, 0.015]} />
              <primitive
                object={i === 0 ? orange : darkMetal}
                attach="material"
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Backend Server */}
      <Float speed={1.8} floatIntensity={0.2}>
        <group position={[-1.1, -0.45, 0]}>
          {[0, 1, 2].map((i) => (
            <group key={i} position={[0, -i * 0.28, 0]}>
              <RoundedBox args={[0.85, 0.2, 0.38]} radius={0.04}>
                <primitive object={darkMetal} attach="material" />
              </RoundedBox>

              <mesh position={[0.27, 0, 0.2]}>
                <sphereGeometry args={[0.035, 16, 16]} />
                <primitive object={orange} attach="material" />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* Database Cylinder */}
      <Float speed={1.4} floatIntensity={0.25}>
        <group position={[1.1, -0.55, 0]}>
          <mesh>
            <cylinderGeometry args={[0.48, 0.48, 0.9, 48]} />
            <primitive object={silver} attach="material" />
          </mesh>

          {[0.3, 0, -0.3].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <torusGeometry args={[0.48, 0.025, 12, 48]} />
              <primitive object={orange} attach="material" />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Connecting Data Lines */}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 1.2, 8]} />
        <primitive object={orange} attach="material" />
      </mesh>

      <mesh position={[0, -0.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 1.1, 8]} />
        <primitive object={orange} attach="material" />
      </mesh>

      {/* Neural signals on the data lines */}
      {FS_DATA_LINES.map(([a, b], i) => (
        <SignalPulse key={i} from={a} to={b} speed={0.35} offset={i * 0.4} />
      ))}

      {/* Neural lines: display to server and database */}
      {FS_NEURAL_LINES.map(([a, b], i) => (
        <NeuralLine key={i} from={a} to={b} />
      ))}
    </group>
  );
}

// ------------------------------------
// 04. COMPUTAN — API SECURITY SYSTEM
// ------------------------------------

const API_LINKS: [Vec3, Vec3][] = [
  [[-0.85, 0.3, 0], [-1.85, 0.3, 0]],
  [[0.85, 0.3, 0], [1.85, 0.3, 0]],
];

function ApiSecurityArchitecture() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Security Shield */}
      <Float speed={1.8} floatIntensity={0.2}>
        <group position={[0, 0.3, 0]}>
          <mesh>
            <cylinderGeometry args={[0.85, 0.85, 0.12, 6]} />
            <primitive object={darkMetal} attach="material" />
          </mesh>

          <mesh position={[0, 0, 0.09]}>
            <cylinderGeometry args={[0.7, 0.7, 0.12, 6]} />
            <primitive object={silver} attach="material" />
          </mesh>

          {/* Lock */}
          <mesh position={[0, 0, 0.2]}>
            <boxGeometry args={[0.36, 0.35, 0.12]} />
            <primitive object={orange} attach="material" />
          </mesh>

          <mesh position={[0, 0.21, 0.2]}>
            <torusGeometry args={[0.13, 0.035, 12, 32, Math.PI]} />
            <primitive object={orange} attach="material" />
          </mesh>
        </group>
      </Float>

      {/* API Connection Points */}
      {[-1, 1].map((side, i) => (
        <group key={i}>
          <mesh
            position={[side * 1.35, 0.3, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.018, 0.018, 1, 8]} />
            <primitive object={orange} attach="material" />
          </mesh>

          <Float speed={2 + i} floatIntensity={0.3}>
            <group position={[side * 1.85, 0.3, 0]}>
              <mesh>
                <octahedronGeometry args={[0.3, 0]} />
                <primitive object={silver} attach="material" />
              </mesh>

              <mesh>
                <torusGeometry args={[0.4, 0.015, 12, 48]} />
                <primitive object={orange} attach="material" />
              </mesh>
            </group>
          </Float>
        </group>
      ))}

      {/* Database Base */}
      <Float speed={1.5} floatIntensity={0.15}>
        <group position={[0, -1.1, 0]}>
          <mesh>
            <cylinderGeometry args={[0.7, 0.7, 0.28, 48]} />
            <primitive object={silver} attach="material" />
          </mesh>

          <mesh position={[0, 0.15, 0]}>
            <torusGeometry args={[0.7, 0.025, 12, 48]} />
            <primitive object={orange} attach="material" />
          </mesh>
        </group>
      </Float>

      {/* Neural signals on the API connections */}
      {API_LINKS.map(([a, b], i) => (
        <SignalPulse key={i} from={a} to={b} speed={0.35} offset={i * 0.5} />
      ))}

      {/* Neural line: shield to database */}
      <NeuralLine from={[0, -0.45, 0]} to={[0, -0.95, 0]} />
    </group>
  );
}

// ------------------------------------
// VISUAL SCENE SELECTOR
// ------------------------------------

function ExperienceVisual({ index }: { index: number }) {
  return (
    <div className="relative h-[390px] overflow-hidden rounded-[30px] border border-[#E5E0DE] bg-gradient-to-br from-[#F0EEED] via-[#F9F7F6] to-[#E5E2E7] shadow-sm transition-all duration-500 hover:rounded-[36px] hover:border-[#8E8E9A] hover:shadow-[0_15px_45px_rgba(58,58,68,0.15)]">
      <div className="absolute left-7 top-7 z-10">
        <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#D9794E]">
          Technical Architecture
        </p>

        <h3 className="mt-2 text-xl font-bold text-[#171717]">
          {[
            "AI Neural Network",
            "Conversational AI",
            "Full Stack System",
            "API & Security",
          ][index]}
        </h3>
      </div>

      <span className="absolute right-7 top-5 z-10 text-5xl font-black text-[#DAD6D7]">
        0{index + 1}
      </span>

      <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={2.5} />
        <pointLight position={[-3, 2, 3]} color="#D9794E" intensity={25} />

        <Environment preset="city" />

        {index === 0 && <NeuralNetwork />}
        {index === 1 && <ChatbotWorkflow />}
        {index === 2 && <FullStackArchitecture />}
        {index === 3 && <ApiSecurityArchitecture />}

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.25}
          scale={5}
          blur={2.5}
          far={4}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-10 flex flex-wrap justify-center gap-2 px-4">
        {[
          ["AI Engine", "Face Recognition", "Payments", "Real-time"],
          ["Chatbots", "Voice AI", "Workflows", "Integrations"],
          ["Frontend", "Backend", "APIs", "Database"],
          ["Security", "Authentication", "REST APIs", "Database"],
        ][index].map((label) => (
          <span
            key={label}
            className="rounded-full border border-white/80 bg-white/75 px-3 py-2 text-[10px] font-semibold text-[#66616A] shadow-sm backdrop-blur-md"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ------------------------------------
// ONE TIMELINE ROW (NEURAL NODE + BRANCH)
// ------------------------------------

function ExperienceRow({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduce = useReducedMotion();
  const Icon = item.icon;
  const reversed = index % 2 !== 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-24"
    >
      {/* Neural branch from the node to the card */}
      <div
        aria-hidden="true"
        className={`absolute top-1/2 z-10 hidden h-[2px] w-12 -translate-y-1/2 transition-colors duration-700 lg:block ${
          reversed ? "left-1/2" : "right-1/2"
        } ${lit ? "bg-[#3A3A44]" : "bg-[#D5D3DB]"}`}
      >
        {lit && !reduce && (
          <motion.span
            className="absolute top-1/2 -ml-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#3A3A44] shadow-[0_0_8px_#3A3A44]"
            initial={{ opacity: 0 }}
            animate={{
              left: reversed ? ["0%", "100%"] : ["100%", "0%"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "easeInOut",
            }}
          />
        )}
      </div>

      {/* Timeline Node */}
      <div
        className={`absolute left-1/2 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-[#F7F5F5] text-xs font-bold text-white transition-all duration-700 lg:flex ${
          lit
            ? "bg-[#3A3A44] shadow-[0_0_0_5px_rgba(58,58,68,0.15)]"
            : "bg-[#A7A7B0] shadow-none"
        }`}
      >
        {lit && !reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-[-5px] rounded-full border border-[#3A3A44]"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0.5, 0], scale: [1, 1.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {item.number}
      </div>

      {/* Experience Information */}
      <div className={reversed ? "lg:order-2" : "lg:order-1"}>
        <div className="rounded-[28px] border border-[#E8E3E1] bg-white/75 p-7 shadow-sm transition-all duration-500 hover:rounded-[34px] hover:border-[#8E8E9A] hover:shadow-[0_15px_40px_rgba(58,58,68,0.13)] md:p-9">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8E8DF] text-[#D9794E]">
              <Icon size={23} />
            </div>

            <span className="rounded-full bg-[#F8E8DF] px-4 py-2 text-xs font-bold text-[#C66C43]">
              {item.period}
            </span>
          </div>

          <h3 className="text-2xl font-extrabold text-[#171717]">
            {item.company}
          </h3>

          <h4 className="mt-2 text-lg font-semibold text-[#D9794E]">
            {item.role}
          </h4>

          <p className="mt-2 flex items-center gap-2 text-sm text-[#89848B]">
            <Globe size={14} />
            {item.location}
          </p>

          <ul className="mt-7 space-y-3">
            {item.description.map((point, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm leading-7 text-[#77727A]"
              >
                <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9794E]" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-7 border-t border-[#ECE8E6] pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[2px] text-[#99939A]">
              Technologies & Tools
            </p>

            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E8E3E1] bg-[#F8F7F6] px-3 py-2 text-xs font-medium text-[#68636B] transition-all duration-300 hover:border-[#D9794E] hover:bg-[#FCEDE5] hover:text-[#C66C43]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Different 3D Visual for Every Company */}
      <div className={reversed ? "lg:order-1" : "lg:order-2"}>
        <ExperienceVisual index={index} />
      </div>
    </motion.div>
  );
}

// ------------------------------------
// MAIN EXPERIENCE SECTION
// ------------------------------------

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 60%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <section id="experience" className="container pt-12 pb-24">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <span className="text-sm font-bold uppercase tracking-[4px] text-[#D9794E]">
          Career Journey
        </span>

        <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#171717] md:text-5xl">
          Professional <span className="text-[#D9794E]">Experience</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#77727A]">
          Building scalable digital solutions, developing modern
          applications and solving real-world engineering challenges.
        </p>
      </motion.div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative space-y-24">
        {/* Neural spine: base line + line that fills while scrolling */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 bg-[#DAD6D8]/70 lg:block"
        />
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: reduce ? 1 : smooth,
            transformOrigin: "top",
          }}
          className="absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#3A3A44] to-[#8E8E9A] lg:block"
        />

        {experiences.map((item, index) => (
          <ExperienceRow key={item.number} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}