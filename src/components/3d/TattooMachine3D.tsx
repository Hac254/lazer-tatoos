import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TattooMachineProps {
  mousePosition: { x: number; y: number };
  isHovered?: boolean;
}

// Active Inking Tip Micro-Particles
function NeedleInkParticles({ count = 25 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.08;
      pos[i * 3 + 1] = -2.55 - Math.random() * 0.25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
      
      spd[i * 3] = (Math.random() - 0.5) * 0.02;
      spd[i * 3 + 1] = -(Math.random() * 0.06 + 0.04);
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return [pos, spd];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const posArr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += speeds[i * 3 + 1];
      posArr[i * 3] += speeds[i * 3];
      posArr[i * 3 + 2] += speeds[i * 3 + 2];

      // Reset particle to needle tip when it falls past threshold
      if (posArr[i * 3 + 1] < -2.95) {
        posArr[i * 3] = (Math.random() - 0.5) * 0.06;
        posArr[i * 3 + 1] = -2.55;
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 0.06;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#111115"
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

// Precision Mechanical 3D Tattoo Machine with Active Working Animation
export const TattooMachine3D: React.FC<TattooMachineProps> = ({ mousePosition }) => {
  const machineGroupRef = useRef<THREE.Group>(null);
  const armatureBarRef = useRef<THREE.Group>(null);
  const needleAssemblyRef = useRef<THREE.Group>(null);
  const rotaryMotorRef = useRef<THREE.Group>(null);
  const springFlexRef = useRef<THREE.Mesh>(null);

  // High quality realistic materials
  const gunmetalSteel = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#121316',
    metalness: 0.95,
    roughness: 0.22,
    envMapIntensity: 1.5,
  }), []);

  const satinGold = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e7e0d3',
    metalness: 0.9,
    roughness: 0.18,
    envMapIntensity: 2.0,
  }), []);

  const pureCopperCoil = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#c26233',
    metalness: 0.92,
    roughness: 0.28,
  }), []);

  const brushedChrome = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.98,
    roughness: 0.1,
  }), []);

  const knurledBlackAluminum = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#18181d',
    metalness: 0.88,
    roughness: 0.45,
  }), []);

  const medicalClearCartridge = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#333742',
    transparent: true,
    opacity: 0.65,
    roughness: 0.15,
    transmission: 0.7,
    thickness: 0.5,
  }), []);

  const blackInkTipMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#08080a',
    roughness: 0.1,
    metalness: 0.4,
  }), []);

  useFrame((state, delta) => {
    if (!machineGroupRef.current) return;

    const time = state.clock.getElapsedTime();

    // 1. Interactive Cursor Orientation & Studio Parallax (Smooth & Physical)
    const targetRotY = (mousePosition.x * 0.45) + Math.sin(time * 0.5) * 0.08 - 0.25;
    const targetRotX = (-mousePosition.y * 0.35) + Math.cos(time * 0.4) * 0.06 + 0.12;
    const targetRotZ = (mousePosition.x * 0.12);

    machineGroupRef.current.rotation.y = THREE.MathUtils.damp(machineGroupRef.current.rotation.y, targetRotY, 5, delta);
    machineGroupRef.current.rotation.x = THREE.MathUtils.damp(machineGroupRef.current.rotation.x, targetRotX, 5, delta);
    machineGroupRef.current.rotation.z = THREE.MathUtils.damp(machineGroupRef.current.rotation.z, targetRotZ, 5, delta);

    // 2. ACTIVE WORKING TATTOOING ANIMATION (Continuous High-Frequency Cycle ~35Hz)
    const strokeFreq = 38.0; // High speed mechanical reciprocating stroke
    const strokeProgress = Math.sin(time * strokeFreq);
    const strokeDisplacement = strokeProgress * 0.075; // Needle in-and-out depth

    // Rapid Needle Assembly Stroke
    if (needleAssemblyRef.current) {
      needleAssemblyRef.current.position.y = -2.32 + strokeDisplacement;
    }

    // Armature Bar & Contact Spring Flex Oscillation
    if (armatureBarRef.current) {
      armatureBarRef.current.rotation.x = (strokeProgress * 0.045);
      armatureBarRef.current.position.y = 1.38 + (strokeProgress * 0.015);
    }

    if (springFlexRef.current) {
      springFlexRef.current.scale.y = 1.0 + (strokeProgress * 0.08);
    }

    // Direct Rotary Motor Eccentric Cam Rotation
    if (rotaryMotorRef.current) {
      rotaryMotorRef.current.rotation.z += delta * 45;
    }

    // 3. Micro Mechanical Vibration of Entire Machine Body
    const microVibe = (Math.sin(time * 80) * 0.003);
    machineGroupRef.current.position.y = 0.18 + Math.sin(time * 1.5) * 0.04 + microVibe;
    machineGroupRef.current.position.x = microVibe * 0.5;
  });

  return (
    <group ref={machineGroupRef} scale={[1.15, 1.15, 1.15]} position={[0, 0.2, 0]}>
      
      {/* 1. Main Cast Damascus Steel Frame */}
      <mesh material={gunmetalSteel} position={[0, 0.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 1.45, 0.45]} />
      </mesh>

      {/* Frame Gold Inlay Trim */}
      <mesh material={satinGold} position={[0, 0.65, 0.24]}>
        <boxGeometry args={[0.62, 1.25, 0.04]} />
      </mesh>

      {/* Laser Engraved ARUN Brand Medallion */}
      <group position={[0, 0.65, 0.27]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh material={satinGold}>
          <cylinderGeometry args={[0.2, 0.2, 0.03, 32]} />
        </mesh>
        <mesh material={gunmetalSteel} position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.02, 32]} />
        </mesh>
      </group>

      {/* 2. Dual Electromagnetic Coils (Pure Heavy Copper Wire) */}
      <group position={[0, 0.65, -0.38]}>
        {/* Front Coil Assembly */}
        <mesh material={pureCopperCoil} position={[0, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.46, 32]} />
        </mesh>
        <mesh material={satinGold} position={[0, 0.63, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 32]} />
        </mesh>
        <mesh material={satinGold} position={[0, 0.13, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 32]} />
        </mesh>

        {/* Rear Coil Assembly */}
        <mesh material={pureCopperCoil} position={[0, -0.22, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.46, 32]} />
        </mesh>
        <mesh material={satinGold} position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 32]} />
        </mesh>
        <mesh material={satinGold} position={[0, -0.47, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 32]} />
        </mesh>
      </group>

      {/* 3. Armature Bar Assembly (Actively Oscillating) */}
      <group ref={armatureBarRef} position={[0, 1.38, -0.12]}>
        <mesh material={brushedChrome}>
          <boxGeometry args={[0.3, 0.12, 0.92]} />
        </mesh>
        {/* Contact Spring Plate */}
        <mesh ref={springFlexRef} material={satinGold} position={[0, 0.1, 0.15]}>
          <boxGeometry args={[0.18, 0.03, 0.5]} />
        </mesh>
        {/* Top Contact Thumbscrew */}
        <mesh material={satinGold} position={[0, 0.28, 0.15]}>
          <cylinderGeometry args={[0.08, 0.08, 0.28, 16]} />
        </mesh>
        <mesh material={satinGold} position={[0, 0.42, 0.15]}>
          <cylinderGeometry args={[0.16, 0.16, 0.06, 24]} />
        </mesh>
      </group>

      {/* 4. Rotary Cam & Direct Drive Motor Unit */}
      <group ref={rotaryMotorRef} position={[0, 0.65, -0.85]}>
        <mesh material={gunmetalSteel} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.5, 32]} />
        </mesh>
        {/* Eccentric Bearing & Pin */}
        <mesh material={satinGold} position={[0.08, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.06, 24]} />
        </mesh>
      </group>

      {/* 5. Precision Vise Clamp & Collet */}
      <mesh material={gunmetalSteel} position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.3, 0.28, 0.38, 32]} />
      </mesh>
      <mesh material={satinGold} position={[0.3, -0.22, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.32, 16]} />
      </mesh>
      <mesh material={satinGold} position={[0.48, -0.22, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 24]} />
      </mesh>

      {/* 6. Ergonomic Knurled Aircraft Aluminum Grip */}
      <group position={[0, -1.05, 0]}>
        <mesh material={knurledBlackAluminum} castShadow>
          <cylinderGeometry args={[0.32, 0.29, 1.15, 32]} />
        </mesh>
        {/* Precision Grip Grooves */}
        <mesh material={satinGold} position={[0, 0.46, 0]}>
          <torusGeometry args={[0.32, 0.018, 16, 32]} />
        </mesh>
        <mesh material={satinGold} position={[0, -0.46, 0]}>
          <torusGeometry args={[0.3, 0.018, 16, 32]} />
        </mesh>
        <mesh material={brushedChrome} position={[0, 0, 0]}>
          <torusGeometry args={[0.325, 0.014, 16, 32]} />
        </mesh>
      </group>

      {/* 7. Medical-Grade Transparent Cartridge Housing */}
      <mesh material={medicalClearCartridge} position={[0, -1.82, 0]}>
        <cylinderGeometry args={[0.19, 0.08, 0.72, 32]} />
      </mesh>

      {/* 8. RAPID ACTIVE NEEDLE ASSEMBLY (In-and-Out Working Stroke) */}
      <group ref={needleAssemblyRef} position={[0, -2.32, 0]}>
        {/* 316L Surgical Stainless Steel Needle Bar */}
        <mesh material={brushedChrome}>
          <cylinderGeometry args={[0.018, 0.006, 0.55, 16]} />
        </mesh>
        {/* Precision Micro-Needle Cluster (3RL/5RL) */}
        <mesh material={brushedChrome} position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.005, 0.001, 0.12, 12]} />
        </mesh>
        {/* Ink Reservoir Drop at Tip */}
        <mesh material={blackInkTipMat} position={[0, -0.22, 0]}>
          <sphereGeometry args={[0.026, 16, 16]} />
        </mesh>
      </group>

      {/* Microscopic Inking Mist Particles emitting from working tip */}
      <NeedleInkParticles count={24} />

      {/* 9. RCA Power Connector & Cable */}
      <group position={[0, -0.05, -0.92]}>
        <mesh material={satinGold} rotation={[Math.PI / 4, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.42, 16]} />
        </mesh>
        <mesh material={knurledBlackAluminum} position={[0, -0.22, -0.22]} rotation={[Math.PI / 4, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.38, 16]} />
        </mesh>
      </group>

      {/* Direct Contact Ink Specular Highlight */}
      <pointLight position={[0, -2.6, 0.2]} intensity={1.2} color="#ffffff" distance={1.8} />
      <pointLight position={[0, -2.6, -0.2]} intensity={0.8} color="#e7e0d3" distance={1.5} />
    </group>
  );
};
