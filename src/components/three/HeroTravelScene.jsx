import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Plane, Backpack, Compass } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { CanvasBoundary } from './CanvasBoundary';

function AnimatedBackpack() {
  const groupRef = useRef();
  const tagRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.48 + t * 0.25;
      groupRef.current.position.y = Math.sin(t * 1.6) * 0.14;
      groupRef.current.rotation.z = Math.sin(t * 1.2) * 0.05;
    }
    if (tagRef.current) {
      tagRef.current.rotation.z = Math.sin(t * 2.6) * 0.16;
    }
  });

  return (
    <group ref={groupRef} scale={1.15}>
      {/* Main Backpack Body */}
      <RoundedBox args={[1.55, 1.95, 0.88]} radius={0.28} smoothness={4}>
        <meshStandardMaterial color="#FFC107" roughness={0.35} metalness={0.05} />
      </RoundedBox>

      {/* Crisp White Top Flap */}
      <RoundedBox
        args={[1.5, 0.68, 0.94]}
        radius={0.22}
        smoothness={4}
        position={[0, 0.68, 0.02]}
      >
        <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
      </RoundedBox>

      {/* Two Vertical Front Buckles / Straps */}
      {[-0.4, 0.4].map((x, idx) => (
        <group key={idx} position={[x, 0.35, 0.48]}>
          <RoundedBox args={[0.14, 0.52, 0.06]} radius={0.02}>
            <meshStandardMaterial color="#1F2937" roughness={0.45} />
          </RoundedBox>
          <RoundedBox
            args={[0.18, 0.12, 0.08]}
            radius={0.02}
            position={[0, -0.14, 0.01]}
          >
            <meshStandardMaterial color="#FFB300" roughness={0.25} metalness={0.3} />
          </RoundedBox>
        </group>
      ))}

      {/* Front Utility Pocket */}
      <RoundedBox
        args={[1.15, 0.78, 0.26]}
        radius={0.14}
        smoothness={3}
        position={[0, -0.38, 0.46]}
      >
        <meshStandardMaterial color="#FFF8E1" roughness={0.4} />
      </RoundedBox>

      {/* Zipper Trim on Front Pocket */}
      <RoundedBox
        args={[0.96, 0.06, 0.05]}
        radius={0.02}
        position={[0, -0.14, 0.59]}
      >
        <meshStandardMaterial color="#1F2937" roughness={0.5} />
      </RoundedBox>

      {/* Brand Emblem Patch on Flap */}
      <mesh position={[0, 0.72, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.04, 24]} />
        <meshStandardMaterial color="#FFC107" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Top Carry Handle */}
      <mesh position={[0, 1.06, -0.08]}>
        <torusGeometry args={[0.26, 0.055, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#1F2937" roughness={0.5} />
      </mesh>

      {/* Padded Shoulder Straps on Back */}
      {[-0.45, 0.45].map((x, idx) => (
        <RoundedBox
          key={idx}
          args={[0.24, 1.45, 0.14]}
          radius={0.06}
          position={[x, -0.05, -0.49]}
          rotation={[0.06, 0, 0]}
        >
          <meshStandardMaterial color="#1F2937" roughness={0.6} />
        </RoundedBox>
      ))}

      {/* Side Pocket + Travel Water Bottle */}
      <RoundedBox
        args={[0.18, 0.65, 0.52]}
        radius={0.08}
        position={[0.82, -0.42, 0]}
      >
        <meshStandardMaterial color="#FFB300" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0.85, 0.06, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.56, 16]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.15} />
      </mesh>
      <mesh position={[0.85, 0.38, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 0.1, 16]} />
        <meshStandardMaterial color="#1F2937" roughness={0.4} />
      </mesh>

      {/* Left Side Pocket + Swinging Luggage Tag */}
      <RoundedBox
        args={[0.18, 0.65, 0.52]}
        radius={0.08}
        position={[-0.82, -0.42, 0]}
      >
        <meshStandardMaterial color="#FFB300" roughness={0.4} />
      </RoundedBox>
      <group ref={tagRef} position={[-0.84, 0.42, 0.2]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.04, 0.34, 0.22]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.05, 0.14, 0.14]} />
          <meshStandardMaterial color="#FFC107" roughness={0.35} />
        </mesh>
      </group>

      {/* Rolled Travel Blanket Strapped Under Base */}
      <mesh position={[0, -1.14, -0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 1.35, 18]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
      </mesh>
      {[-0.42, 0.42].map((x, idx) => (
        <mesh key={idx} position={[x, -1.14, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.215, 0.215, 0.1, 18]} />
          <meshStandardMaterial color="#1F2937" roughness={0.5} />
        </mesh>
      ))}

      {/* Golden Orbital Ring */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.025, 12, 72]} />
        <meshStandardMaterial color="#FFB300" roughness={0.3} metalness={0.2} />
      </mesh>
    </group>
  );
}

function OrbitingAirplane() {
  const pivotRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.7;
    if (pivotRef.current) {
      pivotRef.current.rotation.y = t;
      pivotRef.current.position.y = 0.25 + Math.sin(t * 2) * 0.14;
    }
  });

  return (
    <group ref={pivotRef} rotation={[0.28, 0, 0.12]}>
      <group position={[2.25, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.36}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.22, 1.15, 6, 12]} />
          <meshStandardMaterial color="#FFC107" roughness={0.25} metalness={0.15} />
        </mesh>
        <mesh position={[0.75, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.21, 0.4, 12]} />
          <meshStandardMaterial color="#1F2937" roughness={0.4} />
        </mesh>
        <mesh position={[0.05, 0, 0]}>
          <boxGeometry args={[0.45, 0.06, 2.2]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </mesh>
        <mesh position={[-0.62, 0.28, 0]} rotation={[0, 0, 0.25]}>
          <boxGeometry args={[0.32, 0.45, 0.06]} />
          <meshStandardMaterial color="#FFB300" roughness={0.3} />
        </mesh>
        <mesh position={[-0.64, 0.05, 0]}>
          <boxGeometry args={[0.24, 0.05, 0.85]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function HotAirBalloon({ position = [-2.25, 1.05, 0.35] }) {
  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.55}>
      <group position={position} scale={0.5}>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.78, 12, 10]} />
          <meshStandardMaterial color="#FFC107" roughness={0.35} flatShading />
        </mesh>
        <mesh position={[0, 0.5, 0]} scale={[1.02, 0.45, 1.02]}>
          <sphereGeometry args={[0.78, 12, 8]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} flatShading />
        </mesh>
        <mesh position={[0, -0.58, 0]}>
          <boxGeometry args={[0.42, 0.34, 0.42]} />
          <meshStandardMaterial color="#1F2937" roughness={0.6} />
        </mesh>
        {[
          [-0.16, -0.25, -0.16],
          [0.16, -0.25, -0.16],
          [-0.16, -0.25, 0.16],
          [0.16, -0.25, 0.16],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <cylinderGeometry args={[0.015, 0.015, 0.45, 6]} />
            <meshStandardMaterial color="#9CA3AF" />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Cloud({ position, scale = 1 }) {
  return (
    <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.3}>
      <group position={position} scale={scale}>
        <mesh position={[0, 0, 0]}>
          <dodecahedronGeometry args={[0.35, 1]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.8} flatShading />
        </mesh>
        <mesh position={[0.3, -0.05, 0.05]}>
          <dodecahedronGeometry args={[0.26, 1]} />
          <meshStandardMaterial color="#FFF8E1" roughness={0.8} flatShading />
        </mesh>
        <mesh position={[-0.28, -0.06, -0.04]}>
          <dodecahedronGeometry args={[0.24, 1]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.8} flatShading />
        </mesh>
      </group>
    </Float>
  );
}

function ParallaxRig({ children }) {
  const rigRef = useRef();

  useFrame((state) => {
    if (!rigRef.current) return;
    const targetX = state.pointer.x * 0.25;
    const targetY = state.pointer.y * 0.18;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetX,
      0.06
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      -targetY,
      0.06
    );
  });

  return <group ref={rigRef}>{children}</group>;
}

function HeroFallback() {
  return (
    <div className="relative w-full h-full min-h-[340px] flex items-center justify-center">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-brand-tint dark:bg-gray-900 border-2 border-brand-yellow/40 flex items-center justify-center shadow-soft">
        <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white dark:bg-gray-800 border border-brand-yellow/50 flex items-center justify-center shadow-sm">
          <Backpack className="w-24 h-24 text-brand-yellow stroke-[1.5]" />
        </div>
        <div className="absolute -top-3 right-10 bg-brand-yellow text-charcoal p-3 rounded-2xl shadow-glow animate-float-slow">
          <Plane className="w-6 h-6" />
        </div>
        <div
          className="absolute bottom-6 -left-3 bg-white dark:bg-gray-800 border border-brand-yellow/40 text-charcoal dark:text-brand-yellow p-3 rounded-2xl shadow-soft animate-float-slow"
          style={{ animationDelay: '1.5s' }}
        >
          <Compass className="w-6 h-6 text-brand-yellow-hover" />
        </div>
      </div>
    </div>
  );
}

export function HeroTravelScene() {
  const { canRender3D } = useDeviceCapabilities();

  if (!canRender3D) {
    return <HeroFallback />;
  }

  return (
    <div className="w-full h-[360px] sm:h-[440px] lg:h-[500px] relative">
      <CanvasBoundary fallback={<HeroFallback />}>
        <Suspense fallback={<HeroFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.35, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={1.0} />
            <hemisphereLight args={['#FFFDF5', '#FFE082', 0.85]} />
            <directionalLight position={[5, 6, 5]} intensity={1.4} color="#FFFDF5" />
            <pointLight position={[-4, -2, 3]} intensity={0.75} color="#FFC107" />

            <ParallaxRig>
              <AnimatedBackpack />
              <OrbitingAirplane />
              <HotAirBalloon />
              <Cloud position={[-2.15, -1.1, -0.7]} scale={0.85} />
              <Cloud position={[2.25, 1.25, -0.8]} scale={0.75} />
            </ParallaxRig>
          </Canvas>
        </Suspense>
      </CanvasBoundary>
    </div>
  );
}
