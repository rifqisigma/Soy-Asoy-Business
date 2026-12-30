import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { ModeId, siteConfig } from '../config/site';

interface StudioLightsProps {
  mode: ModeId;
}

/**
 * Pencahayaan studio lokal hidup: Environment Lightformer statis (hemat GPU)
 * dipadukan rim light & accent light yang bergerak halus mengikuti waktu.
 */
export const StudioLights: React.FC<StudioLightsProps> = ({ mode }) => {
  const rimLightRef = useRef<THREE.PointLight>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);
  const modeCfg = siteConfig.modes[mode];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (rimLightRef.current) {
      rimLightRef.current.position.x = Math.sin(t * 0.45) * 3.8;
      rimLightRef.current.position.y = 2.4 + Math.cos(t * 0.35) * 0.8;
    }
    if (accentLightRef.current) {
      accentLightRef.current.intensity = 1.15 + Math.sin(t * 0.9) * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#FFF8EC" />
      <hemisphereLight args={['#FFFDF7', '#C9A877', 0.45]} />

      {/* Key Light utama */}
      <directionalLight
        position={[4.5, 6.5, 5.5]}
        intensity={1.55}
        color="#FFFDF7"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Fill Light dingin-hijau lembut di kiri */}
      <directionalLight position={[-5.5, 2.2, 2.0]} intensity={0.72} color="#E6F5DA" />

      {/* Rim Light bergerak halus untuk kilau clearcoat hidup */}
      <pointLight
        ref={rimLightRef}
        position={[0, 2.4, -3.6]}
        intensity={2.4}
        distance={14}
        color="#FFF3C4"
      />

      {/* Accent Light reaktif mode */}
      <pointLight
        ref={accentLightRef}
        position={[-2.8, -1.2, 3.2]}
        intensity={1.2}
        distance={10}
        color={modeCfg.softHex}
      />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFFFFF"
          position={[4, 3, 4]}
          scale={[6, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#F5EEDF"
          position={[-5, 2, 2]}
          scale={[5, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          color="#9BCB3B"
          position={[0, 5, -3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
      </Environment>
    </>
  );
};
