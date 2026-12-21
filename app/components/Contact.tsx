
"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { motion } from "motion/react";
import {
  Mail,
  Copy,
  MapPin,
  ArrowUpRight,
  Check,
} from "lucide-react";

const email = "mali3473550895@gmail.com";

// CREATE ENVELOPE TRIANGLES
function createTriangle(
  points: [number, number, number][]
) {
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      new Float32Array(points.flat()),
      3
    )
  );

  geometry.setIndex([0, 1, 2]);
  geometry.computeVertexNormals();

  return geometry;
}

// 3D METALLIC ENVELOPE
function MetallicEnvelope() {
  const envelopeRef = useRef<THREE.Group>(null);

  // FLOATING ANIMATION
  useFrame(({ clock }) => {
    if (!envelopeRef.current) return;

    const t = clock.getElapsedTime();

    envelopeRef.current.position.y =
      Math.sin(t * 1.3) * 0.16;

    envelopeRef.current.position.x =
      Math.sin(t * 0.7) * 0.035;
  });

  // ENVELOPE FOLDS
  const folds = useMemo(() => {
    return [
      createTriangle([
        [-1.12, 0.72, 0.13],
        [1.12, 0.72, 0.13],
        [0, -0.12, 0.18],
      ]),

      createTriangle([
        [-1.12, 0.72, 0.13],
        [-1.12, -0.72, 0.13],
        [0, -0.12, 0.18],
      ]),

      createTriangle([
        [1.12, 0.72, 0.13],
        [1.12, -0.72, 0.13],
        [0, -0.12, 0.18],
      ]),

      createTriangle([
        [-1.12, -0.72, 0.13],
        [1.12, -0.72, 0.13],
        [0, -0.12, 0.18],
      ]),
    ];
  }, []);

  // ORANGE ENVELOPE DETAIL
  const seamGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.12, 0.72, 0.2),
      new THREE.Vector3(0, -0.12, 0.22),
      new THREE.Vector3(1.12, 0.72, 0.2),
    ]);

    return new THREE.TubeGeometry(
      curve,
      48,
      0.018,
      8,
      false
    );
  }, []);

  return (
    <group
      ref={envelopeRef}
      position={[0, 0, 0]}
      rotation={[-0.04, -0.16, -0.04]}
      scale={1.12}
    >
      {/* ORANGE ORBIT RING */}
      <mesh
        position={[0, 0, -0.35]}
        rotation={[0.4, 0.2, -0.2]}
      >
        <torusGeometry args={[1.65, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#D9794E"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* ENVELOPE BASE */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.35, 1.55, 0.16]} />
        <meshStandardMaterial
          color="#BFC1C8"
          metalness={0.88}
          roughness={0.23}
        />
      </mesh>

      {/* FRONT PANEL */}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[2.28, 1.46]} />
        <meshStandardMaterial
          color="#E6E6EA"
          metalness={0.72}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ENVELOPE FOLDS */}
      {folds.map((geometry, index) => (
        <mesh key={index} geometry={geometry}>
          <meshStandardMaterial
            color={
              index === 0
                ? "#D1D2D8"
                : index === 1
                  ? "#F0F0F2"
                  : index === 2
                    ? "#C6C7CF"
                    : "#E0E0E4"
            }
            metalness={0.85}
            roughness={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* ORANGE TOP SEAM */}
      <mesh geometry={seamGeometry}>
        <meshStandardMaterial
          color="#D9794E"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* ENVELOPE SEAL */}
      <mesh position={[0, -0.13, 0.23]}>
        <circleGeometry args={[0.17, 48]} />
        <meshStandardMaterial
          color="#D9794E"
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* SEAL CENTER */}
      <mesh position={[0, -0.13, 0.245]}>
        <circleGeometry args={[0.105, 48]} />
        <meshStandardMaterial
          color="#F4D9C9"
          metalness={0.55}
          roughness={0.25}
        />
      </mesh>

      {/* SMALL CENTER DETAIL */}
      <mesh position={[0, -0.13, 0.26]}>
        <circleGeometry args={[0.045, 32]} />
        <meshStandardMaterial
          color="#D9794E"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// THREE.JS SCENE
function ContactScene() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2.5}
      />

      <directionalLight
        position={[-4, 2, 3]}
        intensity={1.2}
        color="#F4D9C9"
      />

      <pointLight
        position={[0, -2, 3]}
        intensity={1.8}
        color="#D9794E"
      />

      <MetallicEnvelope />

      <ContactShadows
        position={[0, -1.65, 0]}
        opacity={0.22}
        scale={4}
        blur={2.5}
        far={4}
      />

      <Environment preset="studio" />
    </>
  );
}

// CONTACT SECTION
export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.prompt("Copy this email address:", email);
    }
  }

  return (
    <section
      id="contact"
    className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* HEADING */}
      <div className="mb-14">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#D9794E]"
        >
          Get In Touch
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
         className="text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-5xl"
        >
          Let's Build Something{" "}
          <span className="text-[#D9794E]">
            Great.
          </span>
        </motion.h2>
      </div>

<div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-8 max-w-lg text-base leading-8 text-[#55555B] sm:text-lg">
            Have a project in mind or looking for an experienced
            developer to join your team? I'd love to hear from you.
            Let's connect and create something meaningful together.
          </p>

          {/* EMAIL AND LOCATION */}
          <div className="mb-8 space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4D9C9] text-[#D9794E]">
                <Mail size={21} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#88888E]">
                  Email Address
                </p>

           <p className="break-all text-sm font-semibold text-[#171717] sm:text-base">
                  {email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4D9C9] text-[#D9794E]">
                <MapPin size={21} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#88888E]">
                  Location
                </p>

                <p className="text-base font-semibold text-[#171717]">
                  Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:bg-[#D9794E]"
            >
              <Mail size={17} />
              Email Me

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-3 rounded-full border border-[#D8D5D4] bg-white px-7 py-4 text-sm font-semibold text-[#171717] transition-all duration-300 hover:border-[#D9794E] hover:bg-[#F4D9C9]"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "Email Copied!" : "Copy Email"}
            </button>
          </div>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/muhammad-ali-1159b7177"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#55555B] transition-colors hover:text-[#D9794E]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.56V9H3.56v11.452Z" />
            </svg>

            Connect on LinkedIn
            <ArrowUpRight size={15} />
          </a>
        </motion.div>

        {/* RIGHT 3D ENVELOPE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
         className="relative mx-auto h-[300px] w-full max-w-[480px] min-w-0 sm:h-[420px] lg:h-[460px]"
        >
          {/* SOFT ORANGE GLOW */}
          <div className="absolute inset-8 rounded-full bg-[#D9794E]/10 blur-3xl" />

          <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={[1, 2]}
          >
            <ContactScene />
          </Canvas>

          {/* LABEL */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/80 px-6 py-3 text-xs font-bold tracking-[0.2em] text-[#D9794E] shadow-lg backdrop-blur-md"
          >
            LET'S CONNECT
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
