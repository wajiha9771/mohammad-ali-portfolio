"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Line, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ---------------- 3D METALLIC SPHERE ---------------- */

function MetallicSphere() {
  const sphereRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.8;
      sphereRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
  <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.03}>
      <group ref={sphereRef} position={[0, 0.45, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.18, 3]} />
          <meshPhysicalMaterial
            color="#9999A3"
            metalness={1}
            roughness={0.32}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        <mesh scale={1.006} rotation={[0.4, 0.7, 0.2]}>
          <torusGeometry args={[0.83, 0.055, 16, 96]} />
          <meshStandardMaterial color="#383841" metalness={1} roughness={0.3} />
        </mesh>

        <mesh scale={1.008} rotation={[1.2, 0.3, 0.8]}>
          <torusGeometry args={[0.96, 0.025, 16, 96]} />
          <meshStandardMaterial color="#D0D0D8" metalness={1} roughness={0.2} />
        </mesh>

        {/* ORANGE REVOLVING RING */}
        <mesh rotation={[1.05, 0.15, -0.38]}>
          <torusGeometry args={[1.65, 0.035, 16, 120]} />
          <meshPhysicalMaterial
            color="#D9794E"
            metalness={0.95}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* SILVER REVOLVING RINGS */}
        <mesh rotation={[0.85, 0.3, 0.45]}>
          <torusGeometry args={[1.85, 0.018, 16, 120]} />
          <meshStandardMaterial color="#E5E2E8" metalness={1} roughness={0.15} />
        </mesh>

        <mesh rotation={[1.3, 0.6, 0.15]}>
          <torusGeometry args={[1.48, 0.012, 12, 96]} />
          <meshStandardMaterial color="#D2D2DA" metalness={1} roughness={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

/* ---------------- ORBITING METALLIC BALLS ---------------- */

type OrbitRingProps = {
  count: number;
  radius: number;
  tilt: [number, number, number];
  spin: number;
};

function OrbitRing({ count, radius, tilt, spin }: OrbitRingProps) {
  const spinRef = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const mats = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);

  const points = useMemo(
    () =>
      Array.from({ length: count }, (_, k) => {
        const a = (k / count) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      }),
    [count, radius]
  );

  const loop = useMemo(() => [...points, points[0]], [points]);

  useFrame((state, delta) => {
    if (spinRef.current) spinRef.current.rotation.y += delta * spin;

    const head = (state.clock.elapsedTime * 1.1) % count;

    for (let i = 0; i < pulses.current.length; i++) {
      const p = pulses.current[i];
      if (!p) continue;

      const h = (head + (i * count) / 2) % count;
      const from = Math.floor(h);
      const to = (from + 1) % count;

      p.position.lerpVectors(points[from], points[to], h - from);
    }

    for (let k = 0; k < meshes.current.length; k++) {
      const m = meshes.current[k];
      const d1 = (head - k + count) % count;
      const d2 = (head + count / 2 - k + count) % count;
      const glow = Math.exp(-Math.min(d1, d2) * 1.4);

      m?.scale.setScalar(1 + glow * 0.9);

      const mat = mats.current[k];
      if (mat) mat.emissiveIntensity = glow * 2.2;
    }
  });

  return (
    <group position={[0, 0.45, 0]} rotation={tilt}>
      <group ref={spinRef}>
        <Line
          points={loop}
          color="#8E8E9A"
          lineWidth={1}
          transparent
          opacity={0.35}
        />

        {points.map((p, k) => (
          <mesh
            key={k}
            position={p}
            ref={(m) => {
              meshes.current[k] = m;
            }}
          >
            <sphereGeometry args={[k % 2 === 0 ? 0.075 : 0.05, 16, 16]} />
            <meshPhysicalMaterial
              ref={(m) => {
                mats.current[k] = m;
              }}
              color="#C4C4CC"
              metalness={1}
              roughness={0.12}
              clearcoat={1}
              emissive="#FFFFFF"
              emissiveIntensity={0}
            />
          </mesh>
        ))}

        {[0, 1].map((i) => (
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
    </group>
  );
}

function FloatingBalls() {
  return (
    <>
      <OrbitRing count={10} radius={2.3} tilt={[0.5, 0, -0.22]} spin={0.18} />
      <OrbitRing count={6} radius={2.05} tilt={[-0.8, 0, 0.45]} spin={-0.28} />
    </>
  );
}

/* ---------------- METALLIC PEDESTAL ---------------- */

function Pedestal() {
  return (
    <group position={[0, -1.42, 0]}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.12, 64]} />
        <meshPhysicalMaterial
          color="#B8B8C2"
          metalness={0.95}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>

      <mesh position={[0, 0.085, 0]}>
        <torusGeometry args={[1.14, 0.025, 16, 80]} />
        <meshStandardMaterial color="#BFC0C8" metalness={1} roughness={0.2} />
      </mesh>

      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.88, 0.95, 0.2, 64]} />
        <meshPhysicalMaterial
          color="#92929D"
          metalness={1}
          roughness={0.22}
          clearcoat={1}
        />
      </mesh>

      <mesh position={[0, -0.16, 0]}>
        <cylinderGeometry args={[1.22, 1.3, 0.08, 64]} />
        <meshPhysicalMaterial color="#D5D3DB" metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh position={[0, -0.205, 0]}>
        <torusGeometry args={[1.24, 0.018, 12, 80]} />
        <meshStandardMaterial color="#C4C4CC" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

/* ---------------- 3D SCENE ---------------- */

type HeroSceneProps = {
  onReady: () => void;
};

export default function HeroScene({ onReady }: HeroSceneProps) {
  return (
<Canvas
  onCreated={onReady}
  camera={{ position: [0, 0, 7], fov: 38 }}
  dpr={[1, 1.25]}
  gl={{
    antialias: false,
    alpha: true,
    powerPreference: "high-performance",
    stencil: false,
  }}
>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 5, 5]} intensity={2.5} />
      <pointLight position={[-3, 2, 3]} intensity={22} color="#D5D5DF" />
      <pointLight position={[3, -1, 2]} intensity={14} color="#FFFFFF" />
<Environment preset="warehouse" />
      <MetallicSphere />
      <FloatingBalls />
      <Pedestal />

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.28}
        scale={4}
        blur={1.5}
      />
    </Canvas>
  );
}