import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { ModeId, siteConfig } from '../config/site';
import { createLabelTexture } from './createLabelTexture';
import { getPlasticBumpTexture } from './createNoiseBumpTexture';

interface Bottle1LProps {
  mode: ModeId;
}

export const Bottle1L: React.FC<Bottle1LProps> = ({ mode }) => {
  const { gl } = useThree();
  const [labelTex, setLabelTex] = useState<THREE.CanvasTexture | null>(null);
  const modeCfg = siteConfig.modes[mode];

  useEffect(() => {
    let active = true;
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    createLabelTexture('bottle-1l', mode, maxAniso).then((tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      setLabelTex((prev) => {
        prev?.dispose();
        return tex;
      });
    });
    return () => {
      active = false;
    };
  }, [mode, gl]);

  useEffect(() => {
    return () => {
      labelTex?.dispose();
    };
  }, [labelTex]);

  // Profil LatheGeometry botol 1 L: dasar membulat, badan silinder, bahu melengkung, leher
  const bottleGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.35),
      new THREE.Vector2(0.44, -1.35),
      new THREE.Vector2(0.55, -1.27),
      new THREE.Vector2(0.57, -1.14),
      new THREE.Vector2(0.57, 0.35),
      new THREE.Vector2(0.54, 0.56),
      new THREE.Vector2(0.42, 0.78),
      new THREE.Vector2(0.24, 0.94),
      new THREE.Vector2(0.22, 1.12),
      new THREE.Vector2(0.24, 1.15),
      new THREE.Vector2(0.21, 1.24),
      new THREE.Vector2(0.0, 1.24),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  // Label melengkung ~140 derajat di depan (+Z)
  const labelGeometry = useMemo(() => {
    const arc = (140 * Math.PI) / 180;
    return new THREE.CylinderGeometry(
      0.576,
      0.576,
      1.32,
      40,
      1,
      true,
      -arc / 2,
      arc
    );
  }, []);

  // Alur vertikal tutup botol (24 rusuk)
  const capRidges = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2);
  }, []);

  const bumpTex = useMemo(() => getPlasticBumpTexture(), []);

  return (
    <group name="Bottle1L">
      {/* Badan Botol Plastik Putih HDPE Realistis */}
      <mesh geometry={bottleGeometry} castShadow receiveShadow scale={[1.03, 1, 0.96]}>
        <meshPhysicalMaterial
          color="#F7F4EC"
          roughness={0.32}
          metalness={0.0}
          clearcoat={0.58}
          clearcoatRoughness={0.22}
          bumpMap={bumpTex}
          bumpScale={0.004}
          sheen={0.15}
          sheenColor="#FFFFFF"
        />
      </mesh>

      {/* Label Melengkung 140 deg */}
      {labelTex && (
        <mesh
          geometry={labelGeometry}
          position={[0, -0.38, 0]}
          scale={[1.03, 1, 0.96]}
        >
          <meshStandardMaterial
            map={labelTex}
            roughness={0.42}
            metalness={0.02}
            transparent
          />
        </mesh>
      )}

      {/* Tutup Hijau Tua + Cincin Segel + Alur Vertikal */}
      <group position={[0, 1.18, 0]}>
        {/* Cincin segel bawah */}
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.255, 0.255, 0.055, 36]} />
          <meshPhysicalMaterial
            color={modeCfg.capHex}
            roughness={0.36}
            clearcoat={0.35}
          />
        </mesh>

        {/* Badan tutup utama */}
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.245, 0.248, 0.24, 36]} />
          <meshPhysicalMaterial
            color={modeCfg.capHex}
            roughness={0.34}
            clearcoat={0.4}
          />
        </mesh>

        {/* Rusuk/alur vertikal bergerigi */}
        {capRidges.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.sin(angle) * 0.247, 0.02, Math.cos(angle) * 0.247]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.016, 0.21, 0.018]} />
            <meshPhysicalMaterial color={modeCfg.capHex} roughness={0.38} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
