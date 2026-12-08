import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { MapPin } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { CanvasBoundary } from './CanvasBoundary';

function PinModel() {
  const pinRef = useRef();

  useFrame((_, delta) => {
    if (pinRef.current) {
      pinRef.current.rotation.y += delta * 0.7;
    }
  });

  return (
    <group>
      <Float speed={2.2} floatIntensity={0.45} rotationIntensity={0.1}>
        <group ref={pinRef} position={[0, 0.25, 0]}>
          {/* Top bulb of map pin */}
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.72, 24, 24]} />
            <meshStandardMaterial color="#FFC107" roughness={0.25} metalness={0.15} />
          </mesh>
          {/* White center cutout accent */}
          <mesh position={[0, 0.55, 0.62]}>
            <cylinderGeometry args={[0.26, 0.26, 0.14, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.55, -0.62]}>
            <cylinderGeometry args={[0.26, 0.26, 0.14, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          {/* Pin point */}
          <mesh position={[0, -0.32, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.62, 1.15, 24]} />
            <meshStandardMaterial color="#FFB300" roughness={0.28} metalness={0.15} />
          </mesh>
        </group>
      </Float>

      {/* Concentric ground rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <torusGeometry args={[1.05, 0.04, 12, 48]} />
        <meshStandardMaterial color="#FFC107" roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.12, 0]}>
        <torusGeometry args={[1.55, 0.025, 12, 48]} />
        <meshStandardMaterial color="#1F2937" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function PinFallback() {
  return (
    <div className="w-full h-56 rounded-3xl bg-brand-tint dark:bg-gray-900 flex flex-col items-center justify-center gap-3 border border-brand-yellow/30 dark:border-gray-800">
      <div className="w-16 h-16 rounded-2xl bg-yellow-gradient flex items-center justify-center shadow-glow animate-float-slow">
        <MapPin className="w-8 h-8 text-charcoal" />
      </div>
      <span className="text-xs font-semibold uppercase tracking-wider text-charcoal dark:text-gray-200">
        Visit Our Travel Studio
      </span>
    </div>
  );
}

export function LocationPinScene() {
  const { canRender3D } = useDeviceCapabilities();

  if (!canRender3D) {
    return <PinFallback />;
  }

  return (
    <div className="w-full h-64 rounded-3xl bg-gradient-to-br from-brand-tint via-white to-brand-tint/70 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 border border-brand-yellow/30 dark:border-gray-800 overflow-hidden relative shadow-soft">
      <CanvasBoundary fallback={<PinFallback />}>
        <Suspense fallback={<PinFallback />}>
          <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 4.1], fov: 40 }}>
            <ambientLight intensity={1.05} />
            <directionalLight position={[4, 6, 4]} intensity={1.3} />
            <pointLight position={[-3, 1, 2]} intensity={0.6} color="#FFC107" />
            <PinModel />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </Suspense>
      </CanvasBoundary>
    </div>
  );
}
