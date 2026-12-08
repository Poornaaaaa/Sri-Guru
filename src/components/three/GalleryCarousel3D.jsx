import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, RoundedBox } from '@react-three/drei';
import { Camera } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { CanvasBoundary } from './CanvasBoundary';

const cardPalette = [
  '#FFC107',
  '#FFD54F',
  '#FFB300',
  '#FFF8E1',
  '#FFC107',
  '#FFE082',
];

function RotatingRing() {
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.28;
    }
  });

  const radius = 2.55;
  const count = cardPalette.length;

  return (
    <group ref={ringRef}>
      {cardPalette.map((accent, idx) => {
        const angle = (idx / count) * Math.PI * 2;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        return (
          <Float
            key={idx}
            speed={1.5 + idx * 0.1}
            floatIntensity={0.22}
            rotationIntensity={0.08}
          >
            <group position={[x, 0, z]} rotation={[0, angle, 0]}>
              {/* White postcard frame */}
              <RoundedBox args={[1.35, 1.65, 0.1]} radius={0.1} smoothness={3}>
                <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
              </RoundedBox>
              {/* Warm yellow inner photo block */}
              <RoundedBox
                args={[1.12, 1.05, 0.12]}
                radius={0.06}
                position={[0, 0.14, 0.02]}
              >
                <meshStandardMaterial color={accent} roughness={0.4} />
              </RoundedBox>
              {/* Charcoal caption bar */}
              <RoundedBox
                args={[0.85, 0.12, 0.12]}
                radius={0.04}
                position={[-0.1, -0.58, 0.02]}
              >
                <meshStandardMaterial color="#1F2937" roughness={0.5} />
              </RoundedBox>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

function Gallery3DFallback() {
  return (
    <div className="w-full h-56 rounded-3xl bg-brand-tint/80 dark:bg-gray-900 border border-brand-yellow/30 dark:border-gray-800 flex flex-col items-center justify-center gap-2 text-center px-6">
      <div className="w-12 h-12 rounded-2xl bg-brand-yellow text-charcoal flex items-center justify-center shadow-sm">
        <Camera className="w-6 h-6" />
      </div>
      <p className="font-heading font-semibold text-charcoal dark:text-white">
        Curated Postcard Highlights
      </p>
      <p className="text-sm text-muted dark:text-gray-400 max-w-md">
        Explore sunlit destinations below — tap any photograph to open our fullscreen interactive viewer.
      </p>
    </div>
  );
}

export function GalleryCarousel3D() {
  const { canRender3D } = useDeviceCapabilities();

  if (!canRender3D) {
    return <Gallery3DFallback />;
  }

  return (
    <div className="w-full h-72 sm:h-80 rounded-3xl bg-gradient-to-br from-brand-tint via-white to-brand-tint/60 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 border border-brand-yellow/30 dark:border-gray-800 overflow-hidden relative shadow-soft">
      <div className="absolute top-4 left-5 z-10 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-charcoal shadow-sm border border-gray-100">
          3D Interactive Showcase — Drag to Spin
        </span>
      </div>
      <CanvasBoundary fallback={<Gallery3DFallback />}>
        <Suspense fallback={<Gallery3DFallback />}>
          <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.75, 5.4], fov: 42 }}>
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 6, 4]} intensity={1.2} />
            <pointLight position={[-4, 2, -2]} intensity={0.6} color="#FFC107" />
            <RotatingRing />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
          </Canvas>
        </Suspense>
      </CanvasBoundary>
    </div>
  );
}
