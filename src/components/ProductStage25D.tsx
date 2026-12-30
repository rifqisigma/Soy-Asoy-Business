import React, { useEffect, useRef, useState } from 'react';
import { siteConfig, VariantId } from '../config/site';

interface ProductStage25DProps {
  variant: VariantId;
  scrollProgress: number; // 0..1
  zoomFactor?: number;
  reducedMotion: boolean;
  onReady?: () => void;
}

export const ProductStage25D: React.FC<ProductStage25DProps> = ({
  variant,
  scrollProgress,
  zoomFactor = 1,
  reducedMotion,
  onReady,
}) => {
  const variantCfg = siteConfig.variants[variant];
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, isHovering: false });
  const [gyroTilt, setGyroTilt] = useState({ rx: 0, ry: 0 });

  // Notify parent when static image is ready (or cached)
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      onReady?.();
    }
  }, [variant, onReady]);

  // Mobile gyroscope listener (gentle, optional)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      const clampedGamma = Math.max(-25, Math.min(25, e.gamma));
      const clampedBeta = Math.max(-25, Math.min(25, e.beta - 35));
      setGyroTilt({
        ry: (clampedGamma / 25) * 6,
        rx: -(clampedBeta / 25) * 5,
      });
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
      isHovering: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, isHovering: false });
  };

  // Scroll-driven subtle tilt & sheen sweep
  const scrollTiltY = reducedMotion ? 0 : Math.sin(scrollProgress * Math.PI * 2) * 4;
  const scrollTiltX = reducedMotion ? 0 : Math.cos(scrollProgress * Math.PI) * 2.5;
  const finalRx = reducedMotion ? 0 : tilt.rx + gyroTilt.rx + scrollTiltX;
  const finalRy = reducedMotion ? 0 : tilt.ry + gyroTilt.ry + scrollTiltY;

  const hoverScale = !reducedMotion && tilt.isHovering ? 1.035 : 1;
  const finalScale = reducedMotion ? 1 : hoverScale * zoomFactor;

  // Highlight sheen position sweeps from -40% to 140% based on scrollProgress
  const sheenPos = reducedMotion ? 35 : -35 + scrollProgress * 170;

  // Floor shadow shifts opposite to tilt
  const shadowOffsetX = reducedMotion ? 0 : -finalRy * 1.6;
  const shadowOffsetY = reducedMotion ? 0 : finalRx * 0.8;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-full w-full items-center justify-center select-none"
      style={{ perspective: '1000px' }}
    >
      {/* Bayangan elips lembut di lantai */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[7%] h-10 w-[56%] max-w-[290px] rounded-[100%] bg-roasted-soy/28 blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${shadowOffsetX}px, ${shadowOffsetY}px, 0) scale(${
            0.96 + (zoomFactor - 1) * 0.35
          })`,
        }}
      />

      {/* Kontainer produk 2.5D */}
      <div
        className="relative flex max-h-[82%] max-w-[82%] items-center justify-center transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${finalRx.toFixed(2)}deg) rotateY(${finalRy.toFixed(
            2
          )}deg) scale(${finalScale.toFixed(3)})`,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          ref={imgRef}
          src={variantCfg.fallbackImage}
          alt={`${siteConfig.brandName} kemasan ${variantCfg.label}`}
          onLoad={() => onReady?.()}
          onError={() => onReady?.()}
          draggable={false}
          className="max-h-[420px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(91,63,38,0.22)] sm:max-h-[500px] lg:max-h-[540px]"
        />

        {/* Kilau cahaya (highlight gradient) yang menyapu badan produk mengikuti scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          style={{
            background: `linear-gradient(115deg, transparent ${sheenPos - 18}%, rgba(255,255,255,0.34) ${sheenPos}%, transparent ${sheenPos + 18}%)`,
            mixBlendMode: 'soft-light',
          }}
        />
      </div>
    </div>
  );
};
