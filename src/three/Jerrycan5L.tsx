import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { ModeId, siteConfig } from '../config/site';
import { createLabelTexture } from './createLabelTexture';
import { getPlasticBumpTexture } from './createNoiseBumpTexture';

interface Jerrycan5LProps {
  mode: ModeId;
}

export const Jerrycan5L: React.FC<Jerrycan5LProps> = ({ mode }) => {
  const { gl } = useThree();
  const [labelTex, setLabelTex] = useState<THREE.CanvasTexture | null>(null);
  const modeCfg = siteConfig.modes[mode];

  useEffect(() => {
    let active = true;
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    createLabelTexture('jerrycan-5l', mode, maxAniso).then((tex) => {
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

  // Gagang jerigen 5 L dari ExtrudeGeometry (Shape dengan lubang pegangan)
  const handleGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-0.08, 0.0);
    outer.lineTo(0.68, 0.0);
    outer.quadraticCurveTo(0.84, 0.0, 0.84, -0.18);
    outer.lineTo(0.84, -0.82);
    outer.quadraticCurveTo(0.84, -0.96, 0.68, -0.96);
    outer.lineTo(0.44, -0.96);
    outer.lineTo(0.44, -0.26);
    outer.lineTo(-0.08, -0.26);
    outer.closePath();

    const hole = new THREE.Path();
    hole.moveTo(0.18, -0.16);
    hole.lineTo(0.56, -0.16);
    hole.quadraticCurveTo(0.64, -0.16, 0.64, -0.26);
    hole.lineTo(0.64, -0.74);
    hole.quadraticCurveTo(0.64, -0.82, 0.54, -0.82);
    hole.lineTo(0.18, -0.82);
    hole.closePath();

    // Gunakan bentuk bingkai pegangan yang bersih (tanpa self-intersect)
    const grip = new THREE.Shape();
    grip.moveTo(0.0, 0.0);
    grip.lineTo(0.72, 0.0);
    grip.quadraticCurveTo(0.88, 0.0, 0.88, -0.16);
    grip.lineTo(0.88, -0.86);
    grip.quadraticCurveTo(0.88, -1.0, 0.72, -1.0);
    grip.lineTo(0.0, -1.0);
    grip.closePath();

    const gripHole = new THREE.Path();
    gripHole.moveTo(0.14, -0.2);
    gripHole.lineTo(0.58, -0.2);
    gripHole.quadraticCurveTo(0.66, -0.2, 0.66, -0.28);
    gripHole.lineTo(0.66, -0.72);
    gripHole.quadraticCurveTo(0.66, -0.8, 0.58, -0.8);
    gripHole.lineTo(0.14, -0.8);
    gripHole.closePath();
    grip.holes.push(gripHole);

    const geo = new THREE.ExtrudeGeometry(grip, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    geo.translate(0, 0, -0.17);
    return geo;
  }, []);

  // Label depan sedikit melengkung
  const frontLabelGeo = useMemo(() => {
    const arc = (28 * Math.PI) / 180;
    return new THREE.CylinderGeometry(2.6, 2.6, 1.32, 24, 1, true, -arc / 2, arc);
  }, []);

  const capRidges = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2);
  }, []);

  const bumpTex = useMemo(() => getPlasticBumpTexture(), []);

  return (
    <group name="Jerrycan5L" scale={0.9}>
      {/* Badan utama RoundedBox HDPE Realistis */}
      <RoundedBox
        args={[1.48, 2.15, 0.96]}
        radius={0.22}
        smoothness={6}
        position={[-0.08, -0.15, 0]}
        castShadow
        receiveShadow
      >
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
      </RoundedBox>

      {/* Bahu atas agak menyempit */}
      <RoundedBox
        args={[1.18, 0.36, 0.82]}
        radius={0.14}
        smoothness={4}
        position={[-0.18, 0.94, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#F7F4EC"
          roughness={0.35}
          clearcoat={0.5}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>

      {/* Gagang ExtrudeGeometry di sisi kanan atas */}
      <mesh
        geometry={handleGeometry}
        position={[0.28, 1.06, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#F7F4EC"
          roughness={0.35}
          clearcoat={0.5}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* Tutup hijau di sisi atas kiri */}
      <group position={[-0.45, 1.24, 0]}>
        <mesh position={[0, -0.12, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.06, 32]} />
          <meshPhysicalMaterial color={modeCfg.capHex} roughness={0.36} clearcoat={0.35} />
        </mesh>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.23, 0.235, 0.22, 32]} />
          <meshPhysicalMaterial color={modeCfg.capHex} roughness={0.34} clearcoat={0.4} />
        </mesh>
        {capRidges.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.sin(angle) * 0.232, 0.02, Math.cos(angle) * 0.232]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.016, 0.19, 0.018]} />
            <meshPhysicalMaterial color={modeCfg.capHex} roughness={0.38} />
          </mesh>
        ))}
      </group>

      {/* Label depan sedikit melengkung */}
      {labelTex && (
        <mesh geometry={frontLabelGeo} position={[-0.08, -0.2, -2.1]}>
          <meshStandardMaterial
            map={labelTex}
            roughness={0.42}
            metalness={0.02}
            transparent
          />
        </mesh>
      )}
    </group>
  );
};
