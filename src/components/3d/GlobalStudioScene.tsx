import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';
import { TattooMachine3D } from './TattooMachine3D';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

// Studio Atmospheric Floating Embers & Dust
function StudioAtmosphereParticles({ count = 60 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      sz[i] = Math.random() * 2 + 1;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime() * 0.035;
    pointsRef.current.rotation.y = time;
    pointsRef.current.rotation.x = time * 0.35;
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
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// 3D Workstation Station Tray & Ink Wells
function WorkstationStation() {
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#16171c',
    metalness: 0.94,
    roughness: 0.22,
  }), []);

  const glossyBlackInk = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#020203',
    roughness: 0.05,
    metalness: 0.5,
  }), []);

  const goldRim = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e7e0d3',
    metalness: 0.88,
    roughness: 0.25,
  }), []);

  return (
    <group position={[0, -2.5, 0]}>
      {/* Surgical Steel Tray Surface */}
      <mesh material={steelMat} position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[4.2, 4.3, 0.1, 48]} />
      </mesh>
      
      {/* Gold Rim Inlay */}
      <mesh material={goldRim} position={[0, 0.015, 0]}>
        <torusGeometry args={[4.15, 0.02, 16, 48]} />
      </mesh>

      {/* Triple Ink Cap Wells */}
      <group position={[-1.9, 0.08, 0.9]}>
        <mesh material={steelMat} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.18, 0.15, 20]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
        </mesh>

        <mesh material={steelMat} position={[0.45, 0, 0.1]}>
          <cylinderGeometry args={[0.2, 0.18, 0.15, 20]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[0.45, 0.08, 0.1]}>
          <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
        </mesh>

        <mesh material={steelMat} position={[0.9, 0, 0.2]}>
          <cylinderGeometry args={[0.2, 0.18, 0.15, 20]} />
        </mesh>
        <mesh material={glossyBlackInk} position={[0.9, 0.08, 0.2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
        </mesh>
      </group>
    </group>
  );
}

// Route-Aware Camera Choreographer & Lighting Rig
function StudioCameraAndLighting({
  pathname,
  mousePos
}: {
  pathname: string;
  mousePos: { x: number; y: number };
}) {
  const spotLightRef = useRef<THREE.SpotLight>(null);

  useFrame((state, delta) => {
    // Determine Target Camera Position & LookAt by Active Route
    let targetCamX = 0;
    let targetCamY = 0.3;
    let targetCamZ = 6.2;
    let targetLookX = 0;
    let targetLookY = 0;
    let targetLookZ = 0;

    switch (pathname) {
      case '/gallery':
        targetCamX = 1.8;
        targetCamY = 0.6;
        targetCamZ = 7.0;
        targetLookX = 0.5;
        targetLookY = 0.2;
        break;
      case '/services':
        targetCamX = -1.6;
        targetCamY = 0.4;
        targetCamZ = 6.8;
        targetLookX = -0.4;
        targetLookY = 0.1;
        break;
      case '/about':
        targetCamX = 0;
        targetCamY = 1.2;
        targetCamZ = 7.5;
        targetLookX = 0;
        targetLookY = 0.3;
        break;
      case '/booking':
        targetCamX = 0.8;
        targetCamY = -0.2;
        targetCamZ = 6.4;
        targetLookX = 0.2;
        targetLookY = -0.1;
        break;
      case '/contact':
        targetCamX = -0.9;
        targetCamY = 0.2;
        targetCamZ = 6.6;
        targetLookX = -0.2;
        targetLookY = 0;
        break;
      default: // '/'
        targetCamX = 0;
        targetCamY = 0.3;
        targetCamZ = 6.2;
        targetLookX = 0;
        targetLookY = 0;
        break;
    }

    // Add Parallax from Mouse Position
    const mouseShiftX = mousePos.x * 0.45;
    const mouseShiftY = mousePos.y * 0.35;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetCamX + mouseShiftX, 2.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetCamY + mouseShiftY, 2.5, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetCamZ, 2.5, delta);

    state.camera.lookAt(targetLookX, targetLookY, targetLookZ);

    // Dynamic Spotlight following cursor
    if (spotLightRef.current) {
      const spotTargetX = 4 + mousePos.x * 2.5;
      const spotTargetY = 8 + mousePos.y * 1.5;
      spotLightRef.current.position.x = THREE.MathUtils.damp(spotLightRef.current.position.x, spotTargetX, 3.5, delta);
      spotLightRef.current.position.y = THREE.MathUtils.damp(spotLightRef.current.position.y, spotTargetY, 3.5, delta);
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} color="#334155" />

      {/* Main Overhead Surgical Spotlight with Dynamic Parallax */}
      <spotLight
        ref={spotLightRef}
        position={[4, 8, 5]}
        intensity={2.8}
        color="#ffffff"
        angle={0.65}
        penumbra={0.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Warm Golden Rim Light */}
      <spotLight
        position={[-6, 4, -4]}
        intensity={3.8}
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

      {/* Cool Platinum Fill */}
      <directionalLight
        position={[-5, -2, 4]}
        intensity={0.8}
        color="#cbd5e1"
      />
    </>
  );
}

// Global 3D Studio Canvas Wrapper
export const GlobalStudioScene: React.FC = () => {
  const location = useLocation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (webglSupported === false) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Background Volumetric Halo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
        <div className="w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] rounded-full bg-gold/5 blur-[160px] animate-pulse-slow" />
        <div className="absolute w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-crimson/5 blur-[130px]" />
      </div>

      <WebGLErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0.3, 6.2], fov: 42 }}
        dpr={isMobile ? [1, 1.2] : [1, 1.8]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        className="w-full h-full"
      >
        <StudioCameraAndLighting pathname={location.pathname} mousePos={mousePos} />
        <StudioAtmosphereParticles count={isMobile ? 30 : 65} />
        <WorkstationStation />

        <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.3}>
          <TattooMachine3D mousePosition={mousePos} isHovered={false} />
        </Float>

        {/* Soft Metallic Workstation Shadow */}
        <ContactShadows
          position={[0, -2.48, 0]}
          opacity={0.65}
          scale={6.5}
          blur={2.2}
          far={4.2}
          color="#000000"
        />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
