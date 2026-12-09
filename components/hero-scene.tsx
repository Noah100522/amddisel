"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";
function Gear() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * 0.12; });
  return <mesh ref={ref} rotation={[0.45, 0.2, 0]}><torusGeometry args={[1.2, 0.22, 12, 12]} /><meshStandardMaterial color="#ffbf00" metalness={0.9} roughness={0.22} /></mesh>;
}
function Scene() {
  return <Canvas camera={{ position: [0, 0, 5], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.2} /><directionalLight position={[3, 4, 5]} intensity={2.2} color="#dcecff" /><pointLight position={[-3, 1, 2]} intensity={8} color="#ffbf00" />
    <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.25}><Gear /><mesh position={[0, 0, -0.2]}><torusGeometry args={[1.75, 0.025, 8, 96]} /><meshBasicMaterial color="#1e78ff" /></mesh></Float>
  </Canvas>;
}
export default function HeroScene() { return <div aria-hidden="true" className="hero-orbit"><Scene /></div>; }