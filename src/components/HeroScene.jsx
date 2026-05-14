import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function CoreObject() {
  const mesh = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    mesh.current.rotation.x = t * 0.18;
    mesh.current.rotation.y = t * 0.32;
    mesh.current.position.x = state.pointer.x * 0.55;
    mesh.current.position.y = state.pointer.y * 0.28;
  });

  return (
    <Float speed={1.25} rotationIntensity={0.7} floatIntensity={0.95}>
      <mesh ref={mesh} scale={[1.55, 1.55, 1.55]}>
        <torusKnotGeometry args={[1, 0.28, 220, 32]} />
        <MeshDistortMaterial
          color="#a9c7ff"
          emissive="#5e6cff"
          emissiveIntensity={0.75}
          metalness={0.88}
          roughness={0.16}
          distort={0.18}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

function OrbitingPoints() {
  const ref = useRef(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i += 1) {
      const r = 2.8 + Math.random() * 4.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.035;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#dff7ff" transparent opacity={0.62} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 46 }} dpr={[1, 1.7]} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <color attach="background" args={["#030306"]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 5]} intensity={7} color="#6ee7ff" />
      <pointLight position={[-4, -2, 4]} intensity={4} color="#ffb86b" />
      <CoreObject />
      <OrbitingPoints />
      <Stars radius={80} depth={35} count={900} factor={4} saturation={0} fade speed={0.7} />
    </Canvas>
  );
}
