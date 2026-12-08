import { useEffect, useState } from 'react';

/**
 * Detects prefers-reduced-motion, WebGL support, and low-end / small-viewport
 * devices so heavy 3D canvases gracefully downgrade to a crisp static fallback.
 */
export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    prefersReducedMotion: false,
    canRender3D: true,
    isMobile: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    };

    const evaluate = () => {
      const prefersReduced = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      const cores = navigator.hardwareConcurrency || 4;
      const memory = navigator.deviceMemory || 4;
      const isLowEnd = cores <= 2 || memory <= 2;
      const hasWebGL = checkWebGL();

      setCapabilities({
        prefersReducedMotion: prefersReduced,
        isMobile,
        canRender3D: hasWebGL && !prefersReduced && !(isMobile && isLowEnd),
      });
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    mobileQuery.addEventListener('change', evaluate);
    return () => {
      motionQuery.removeEventListener('change', evaluate);
      mobileQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return capabilities;
}
