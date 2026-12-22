"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  RoundedBox,
} from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import {
  GraduationCap,
  BookOpen,
  Award,
  Code2,
  Sparkles,
} from "lucide-react";

/* ---------------- NEURAL PARTICLE RING ---------------- */

type Vec3 = [number, number, number];

// same 14 particles as before (same positions, sizes and colours)
const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const radius = 2.5 + (i % 3) * 0.2;

  return {
    base: [
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.65,
      (i % 3) * 0.3 - 0.3,
    ] as Vec3,
    size: i % 3 === 0 ? 0.055 : 0.035,
    color: i % 2 === 0 ? "#D9794E" : "#C4C5CC",
    speed: 1 + (i % 3) * 0.4,
  };
});

// neighbouring particles are linked, plus a few cross links
const PAIRS: [number, number][] = [];
for (let i = 0; i < PARTICLES.length; i++) {
  PAIRS.push([i, (i + 1) % PARTICLES.length]);
  if (i % 3 === 0) PAIRS.push([i, (i + 4) % PARTICLES.length]);
}

function NeuralParticles() {
  const reduce = useReducedMotion();
  const count = PARTICLES.length;

  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const lineGeo = useRef<THREE.BufferGeometry>(null);

  const positions = useMemo(
    () => new Float32Array(PAIRS.length * 6),
    []
  );
  const current = useMemo(
    () => PARTICLES.map((p) => new THREE.Vector3(...p.base)),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // gentle floating, like before, but computed here so the lines follow
    PARTICLES.forEach((p, i) => {
      const v = current[i];

      if (reduce) {
        v.set(...p.base);
      } else {
        v.set(
          p.base[0] + Math.sin(t * p.speed + i) * 0.08,
          p.base[1] + Math.cos(t * p.speed * 1.1 + i * 1.7) * 0.12,
          p.base[2] + Math.sin(t * p.speed * 0.8 + i * 0.5) * 0.06
        );
      }

      meshes.current[i]?.position.copy(v);
    });

    PAIRS.forEach(([a, b], k) => {
      const va = current[a];
      const vb = current[b];
      positions.set([va.x, va.y, va.z, vb.x, vb.y, vb.z], k * 6);
    });

    const attr = lineGeo.current?.getAttribute("position");
    if (attr) attr.needsUpdate = true;

    if (reduce) return;

    // two signals travel around the ring and light the particles in order
    const head = (t * 1.4) % count;

    pulses.current.forEach((pulse, i) => {
      if (!pulse) return;
      const h = (head + i * (count / 2)) % count;
      const from = Math.floor(h);
      const to = (from + 1) % count;
      pulse.position.lerpVectors(current[from], current[to], h - from);
    });

    meshes.current.forEach((mesh, k) => {
      const d1 = (head - k + count) % count;
      const d2 = (head + count / 2 - k + count) % count;
      const glow = Math.exp(-Math.min(d1, d2) * 1.4);
      mesh?.scale.setScalar(1 + glow * 0.9);

      const mat = mats.current[k];
      if (mat) mat.emissiveIntensity = glow * 1.2;
    });
  });

  return (
    <group>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={lineGeo}>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#8E8E9A" transparent opacity={0.45} />
      </lineSegments>

      {PARTICLES.map((p, i) => (
        <mesh
          key={i}
          position={p.base}
          ref={(m) => {
            meshes.current[i] = m;
          }}
        >
          <sphereGeometry args={[p.size, 16, 16]} />
          <meshStandardMaterial
            ref={(m) => {
              mats.current[i] = m;
            }}
            color={p.color}
            metalness={0.85}
            roughness={0.2}
            emissive="#FFFFFF"
            emissiveIntensity={0}
          />
        </mesh>
      ))}

      {!reduce &&
        [0, 1].map((i) => (
          <mesh
            key={`pulse-${i}`}
            ref={(m) => {
              pulses.current[i] = m;
            }}
          >
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color="#3A3A44" toneMapped={false} />
          </mesh>
        ))}
    </group>
  );
}

/* ---------------- 3D GRADUATION CAP ---------------- */

function GraduationCap3D() {
  const capRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);
  const tasselRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (capRef.current) {
      capRef.current.rotation.y += delta * 0.35;
      capRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.2) * 0.09;
    }

    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.2;
      ringRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }

    if (tasselRef.current) {
      tasselRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 1.8) * 0.18;
    }
  });

  return (
    <group>
      {/* Rotating Orbit Rings */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.012, 12, 120]} />
          <meshStandardMaterial
            color="#D9794E"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.1, 0.7, 0]}>
          <torusGeometry args={[2.3, 0.009, 12, 120]} />
          <meshStandardMaterial
            color="#AEB0B8"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[2.05, 0.3, 0]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshStandardMaterial
            color="#D9794E"
            metalness={0.8}
            roughness={0.2}
            emissive="#D9794E"
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>

      {/* Graduation Cap */}
      <group ref={capRef} position={[0, 0.35, 0]}>
        <mesh
          position={[0, 0.62, 0]}
          rotation={[0, Math.PI / 4, 0]}
          castShadow
        >
          <boxGeometry args={[1.65, 0.12, 1.65]} />
          <meshStandardMaterial
            color="#C7C8CD"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.58, 0.72, 0.22, 48]} />
          <meshStandardMaterial
            color="#25252B"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.49, 0]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshStandardMaterial
            color="#D9794E"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0.58, 0.35, 0.35]}>
          <cylinderGeometry args={[0.018, 0.018, 0.55, 12]} />
          <meshStandardMaterial
            color="#D9794E"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={tasselRef} position={[0.58, 0.05, 0.35]} castShadow>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial
            color="#D9794E"
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Floating Books */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <group position={[-1.65, -0.8, 0.1]} rotation={[0.2, 0.3, -0.3]}>
          <RoundedBox args={[0.65, 0.12, 0.85]} radius={0.04}>
            <meshStandardMaterial
              color="#D9794E"
              metalness={0.25}
              roughness={0.45}
            />
          </RoundedBox>

          <mesh position={[0, 0.075, 0]}>
            <boxGeometry args={[0.59, 0.035, 0.78]} />
            <meshStandardMaterial color="#F4EDE8" roughness={0.8} />
          </mesh>
        </group>
      </Float>

      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <group position={[1.55, -0.9, 0.2]} rotation={[0.2, -0.4, 0.25]}>
          <RoundedBox args={[0.65, 0.12, 0.85]} radius={0.04}>
            <meshStandardMaterial
              color="#8D909A"
              metalness={0.65}
              roughness={0.3}
            />
          </RoundedBox>

          <mesh position={[0, 0.075, 0]}>
            <boxGeometry args={[0.59, 0.035, 0.78]} />
            <meshStandardMaterial color="#F5F1EF" roughness={0.8} />
          </mesh>
        </group>
      </Float>

      {/* Floating metallic particles, now linked as a neural network */}
      <NeuralParticles />
    </group>
  );
}

function EducationScene() {
  return (
    <>
      <ambientLight intensity={1.2} />

      <directionalLight position={[4, 5, 5]} intensity={2} color="#FFFFFF" />

      <pointLight position={[-3, 2, 3]} intensity={35} color="#D9794E" />

      <pointLight position={[3, -2, 2]} intensity={20} color="#D7D8E0" />

      <GraduationCap3D />

      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.25}
        scale={7}
        blur={2.5}
      />

      <Environment preset="studio" />
    </>
  );
}

export default function Education() {
  const reduce = useReducedMotion();

  return (
    <section
      id="education"
      className="container overflow-hidden pt-6 pb-16"
    >
      {/* Section Heading */}
      <motion.div
        className="mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-[#D9794E]">
          Academic Background
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          My <span className="accent-text">Education</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#666666]">
          Academic knowledge and professional technical training
          that built the foundation for a career in technology.
        </p>
      </motion.div>

      {/* Main Layout */}
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        {/* LEFT: Education Details */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[30px] border border-[#E8E3E1] bg-white/75 p-7 shadow-[0_12px_35px_rgba(30,25,25,0.05)] sm:p-9"
        >
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#D9794E]/10 blur-[75px]" />

          <div className="relative z-10">
            {/* Qualification Header */}
            <div className="mb-7 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EBD5CA] bg-[#F4D9C9]/60 text-[#D9794E]">
                <GraduationCap size={30} />
              </div>

              <span className="rounded-full border border-[#E8E3E1] bg-[#F7F5F5] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                Academic Qualification
              </span>
            </div>

            <p className="text-xs font-bold uppercase tracking-[2px] text-[#D9794E]">
              University Education
            </p>

            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
              MSc Information Technology
            </h3>

            <p className="mt-3 text-base font-semibold text-[#D9794E]">
              University of Education
            </p>

            <p className="mt-2 text-sm font-medium text-[#777777]">
              2016 – 2018
            </p>

            <p className="mt-5 text-sm leading-7 text-[#666666]">
              Postgraduate education in Information Technology,
              developing academic knowledge of computing,
              information systems and technology concepts.
            </p>

            <div className="my-7 h-px w-full bg-gradient-to-r from-[#D9794E]/50 via-[#E8E3E1] to-transparent" />

            {/* Academic Highlights */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#E8E3E1] bg-[#F9F7F6] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8E8E9A]">
                <BookOpen className="mb-3 text-[#D9794E]" size={21} />

                <p className="text-xs font-bold text-[#252525]">
                  Information Technology
                </p>

                <p className="mt-1 text-[10px] text-[#888888]">
                  Master&apos;s Degree
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E3E1] bg-[#F9F7F6] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8E8E9A]">
                <Award className="mb-3 text-[#D9794E]" size={21} />

                <p className="text-xs font-bold text-[#252525]">
                  2016 – 2018
                </p>

                <p className="mt-1 text-[10px] text-[#888888]">
                  Study Period
                </p>
              </div>
            </div>

            {/* Neural link: degree -> training */}
            <div
              aria-hidden="true"
              className="relative mx-auto mt-5 h-7 w-[2px] bg-[#C4C4CC]/70"
            >
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#8E8E9A]" />

              {!reduce && (
                <motion.span
                  className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3A3A44] shadow-[0_0_8px_#3A3A44]"
                  initial={{ top: "0%", opacity: 0 }}
                  animate={{
                    top: ["0%", "100%"],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                    ease: "easeInOut",
                  }}
                />
              )}
            </div>

            {/* Professional Training */}
            <motion.div
              initial={{ boxShadow: "0 0 0 0 rgba(58,58,68,0)" }}
              animate={
                reduce
                  ? undefined
                  : {
                      boxShadow: [
                        "0 0 0 0 rgba(58,58,68,0)",
                        "0 0 0 0 rgba(58,58,68,0)",
                        "0 0 0 6px rgba(58,58,68,0.2)",
                        "0 0 0 0 rgba(58,58,68,0)",
                      ],
                    }
              }
              transition={{
                duration: 3,
                times: [0, 0.6, 0.68, 1],
                repeat: Infinity,
              }}
              className="mt-1 rounded-2xl border border-[#EBD5CA] bg-[#F4D9C9]/30 p-4 transition-colors duration-300 hover:border-[#8E8E9A]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#D9794E] shadow-sm">
                  <Code2 size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#252525]">
                    E-Rozgar Technical Training Program
                  </p>

                  <p className="mt-1 text-[11px] text-[#777777]">
                    Technical Training Program
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT: Three.js Scene */}
        <motion.div
          initial={{ opacity: 0, x: 45, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative min-h-[390px] overflow-hidden rounded-[32px] border border-[#E8E3E1] bg-gradient-to-br from-[#E8E5E5] via-[#F5F2F0] to-[#DDD9DC] shadow-[0_15px_45px_rgba(30,25,25,0.08)] sm:min-h-[470px]"
        >
          {/* Background Glow */}
          <div className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-[#D9794E]/15 blur-[90px]" />

          <div className="absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-white/80 blur-[80px]" />

          {/* Scene Heading */}
          <div className="absolute left-7 top-7 z-10">
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#D9794E]">
              Knowledge & Growth
            </p>

            <h3 className="mt-2 text-xl font-extrabold text-[#252525]">
              Built on Learning.
            </h3>
          </div>

          <div className="absolute right-6 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/50 text-[#D9794E] backdrop-blur-md">
            <Sparkles size={18} />
          </div>

          {/* Three.js Canvas */}
          <div className="absolute inset-0">
            <Canvas
              camera={{ position: [0, 0, 7], fov: 42 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true }}
            >
              <EducationScene />
            </Canvas>
          </div>

          {/* Bottom Label */}
          <div className="absolute bottom-6 left-1/2 z-10 w-[85%] -translate-x-1/2 rounded-2xl border border-white/80 bg-white/55 px-5 py-3 text-center shadow-lg backdrop-blur-xl">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#D9794E]">
              Academic Foundation
            </p>

            <p className="mt-1 text-xs font-semibold text-[#514D54]">
              Learn · Build · Innovate
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}