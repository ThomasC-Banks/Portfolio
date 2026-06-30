"use client";

import { Billboard, Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type { Group } from "three";

import { type Tech, techs } from "@/components/sub/techs";

type Vec3 = [number, number, number];

function fibonacciSphere(count: number, radius = 3.0): Vec3[] {
  const points: Vec3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push([x * radius, y * radius, z * radius]);
  }
  return points;
}

type PlanetProps = {
  position: Vec3;
  tech: Tech;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
};

function TechPlanet({
  position,
  tech,
  isHovered,
  onHover,
  onLeave,
}: PlanetProps) {
  return (
    <Billboard position={position} follow lockX={false} lockY={false} lockZ={false}>
      <Html
        center
        transform
        distanceFactor={8}
        onPointerOver={onHover}
        onPointerOut={onLeave}
        style={{ pointerEvents: "auto", userSelect: "none" }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
            padding: "10px 14px",
            background: isHovered
              ? "rgba(30, 41, 59, 0.95)"
              : "rgba(15, 23, 42, 0.7)",
            border: `1px solid ${
              isHovered ? tech.color : "rgba(100, 116, 139, 0.3)"
            }`,
            borderRadius: "12px",
            backdropFilter: "blur(10px)",
            transition: "all 0.25s ease-out",
            transform: isHovered ? "scale(1.18)" : "scale(1)",
            boxShadow: isHovered
              ? `0 0 30px ${tech.color}80, 0 0 15px ${tech.color}40`
              : "0 4px 12px rgba(0,0,0,0.3)",
            cursor: "pointer",
          }}
        >
          <tech.Icon size={30} color={tech.color} />
          <span
            style={{
              color: isHovered ? "#fff" : "#cbd5e1",
              fontSize: "11px",
              fontWeight: 500,
              fontFamily: "system-ui, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            {tech.name}
          </span>
        </div>
      </Html>
    </Billboard>
  );
}

function Constellation() {
  const groupRef = useRef<Group | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const positions = useMemo(() => fibonacciSphere(techs.length, 3.0), []);

  useFrame((_state, delta) => {
    if (groupRef.current && hoveredIndex === -1) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {techs.map((tech, i) => (
        <TechPlanet
          key={tech.name}
          position={positions[i]}
          tech={tech}
          isHovered={hoveredIndex === i}
          onHover={() => setHoveredIndex(i)}
          onLeave={() => setHoveredIndex(-1)}
        />
      ))}
    </group>
  );
}

export default function SkillsConstellation() {
  return (
    <div className="relative w-full" style={{ height: "560px" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(112,66,248,0.15) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        dpr={[1, 2]}
        style={{ position: "relative", zIndex: 1 }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />

        <Constellation />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(3 * Math.PI) / 4}
        />
      </Canvas>
    </div>
  );
}
