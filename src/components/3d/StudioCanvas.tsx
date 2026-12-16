import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { TattooMachine3D } from './TattooMachine3D';
import { WebGLFallback } from './WebGLFallback';

// Studio Ambient Dust & Micro Embers
function StudioAtmosphere({ count = 60 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sz[i] = Math.random() * 2 + 1;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime() * 0.04;
    pointsRef.current.rotation.y = time;
    pointsRef.current.rotation.x = time * 0.4;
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
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#e7e0d3"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Studio Workstation Elements (Surgical Steel Tray, Ink Wells, Clip Cord)
function StudioWorkstation() {
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1b20',
    metalness: 0.95,
    roughness: 0.2,
  }), []);

  const glossyBlackInk = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#030304',
    roughness: 0.05,
    metalness: 0.6,
  }), []);

  const goldRim = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e7e0d3',
    metalness: 0.9,
    roughness: 0.2,
  }), []);

  return (
    <group position={[0, -2.6, 0]}>
      {/* Surgical Stainless Steel Tray Surface */}
      <mesh material={steelMat} position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[3.8, 3.9, 0.1, 48]} />
      </mesh>
      
      {/* Tray Edge Bevel */}
      <mesh material={goldRim} position={[0, 0.02, 0]}>
        <torusGeometry args={[3.8, 0.025, 16, 48]} />
      </mesh>

      {/* Triple Ink Cap Wells */}
      <group position={[-1.8, 0.08, 0.8]}>
        {/* Ink Cap 1 (Black Onyx) */}
        <mesh material={steelMat} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.2, 0.16, 24]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[0, 0.085, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
        </mesh>

        {/* Ink Cap 2 (Dark Charcoal) */}
        <mesh material={steelMat} position={[0.5, 0, 0.1]}>
          <cylinderGeometry args={[0.22, 0.2, 0.16, 24]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[0.5, 0.085, 0.1]}>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
        </mesh>

        {/* Ink Cap 3 (Crimson Accent Ink) */}
        <mesh material={steelMat} position={[1.0, 0, 0.2]}>
          <cylinderGeometry args={[0.22, 0.2, 0.16, 24]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[1.0, 0.085, 0.2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
        </mesh>
      </group>
    </group>
  );
}

// Studio Lighting Rig
function StudioLightingRig({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const spotLightRef = useRef<THREE.SpotLight>(null);

  useFrame((_, delta) => {
    if (spotLightRef.current) {
      const targetX = mousePosition.x * 3.5;
      const targetY = 7 + mousePosition.y * 1.5;
      spotLightRef.current.position.x = THREE.MathUtils.damp(spotLightRef.current.position.x, 3.5 + targetX, 4, delta);
      spotLightRef.current.position.y = THREE.MathUtils.damp(spotLightRef.current.position.y, targetY, 4, delta);
    }
  });

  return (
    <>
      {/* Studio Ambient Atmosphere */}
      <ambientLight intensity={0.65} color="#334155" />

      {/* Main Overhead Surgical Spotlight with Mouse Reaction */}
      <spotLight
        ref={spotLightRef}
        position={[4, 8, 5]}
        intensity={3.0}
        color="#ffffff"
        angle={0.65}
        penumbra={0.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Warm Golden Rim Specular Light */}
      <spotLight
        position={[-6, 4, -4]}
        intensity={4.2}
        color="#f2ece3"
        angle={0.75}
        penumbra={0.9}
      />

      {/* Subtle Studio Fill Accent */}
      <pointLight
        position={[2, -2, -2]}
        intensity={1.2}
        color="#e11d48"
        distance={8}
      />

      {/* Cool Metal Fill */}
      <directionalLight
        position={[-5, -2, 4]}
        intensity={0.9}
        color="#cbd5e1"
      />
    </>
  );
}

class StudioCanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? <WebGLFallback /> : this.props.children;
  }
}

// Main 3D Studio Canvas
export const StudioCanvas: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setWebglSupported(!!gl);
    } catch {
      setWebglSupported(false);
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setMousePos({ x, y });
  };

  if (webglSupported === false) {
    return <WebGLFallback />;
  }

  return (
    <div
      className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] lg:h-[640px] select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
    >
      {/* Background Volumetric Halo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-56 sm:w-80 md:w-[450px] h-56 sm:h-80 md:h-[450px] rounded-full bg-gold/10 blur-[90px] md:blur-[120px] animate-pulse-slow" />
        <div className="absolute w-40 sm:w-60 md:w-72 h-40 sm:h-60 md:h-72 rounded-full bg-crimson/15 blur-[60px] md:blur-[80px]" />
      </div>

      <StudioCanvasErrorBoundary>
        <Canvas
        camera={{ position: isMobile ? [0, 0.2, 6.4] : [0, 0.35, 5.8], fov: isMobile ? 46 : 42 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        className="w-full h-full"
      >
        <StudioLightingRig mousePosition={mousePos} />
        <StudioAtmosphere count={isMobile ? 30 : 60} />
        <StudioWorkstation />

        <Float speed={1.3} rotationIntensity={0.18} floatIntensity={0.3}>
          <TattooMachine3D mousePosition={mousePos} isHovered={isHovered} />
        </Float>

        {/* Soft Metallic Workstation Shadow */}
        <ContactShadows
          position={[0, -2.55, 0]}
          opacity={0.7}
          scale={isMobile ? 5.5 : 6.5}
          blur={2.2}
          far={4.2}
          color="#000000"
        />
        </Canvas>
      </StudioCanvasErrorBoundary>

      {/* Interactive Hint */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/12 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-metal-400 pointer-events-none font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
        Interactive Studio Machine
      </div>
    </div>
  );
};
