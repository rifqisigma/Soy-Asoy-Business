import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ModeId, siteConfig } from '../config/site';

interface CompanionObjectsProps {
  mode: ModeId;
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const RIBBON_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.2);
    float wave = 0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * 2.1 + vUv.y * 6.28);
    vec3 baseCol = mix(uColorA, uColorB, wave * 0.65 + fresnel * 0.35);
    vec3 finalCol = baseCol + vec3(0.28, 0.34, 0.18) * fresnel;
    float alpha = clamp(uOpacity * (0.55 + fresnel * 0.5 + wave * 0.18), 0.18, 0.96);
    gl_FragColor = vec4(finalCol, alpha);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.7 + aPhase) * 0.16;
    pos.x += cos(uTime * 0.5 + aPhase * 1.3) * 0.12;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (300.0 / -mvPos.z);
    vAlpha = 0.45 + 0.35 * sin(uTime * 1.4 + aPhase);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uMasterOpacity;
  varying float vAlpha;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(uColor, soft * vAlpha * uMasterOpacity);
  }
`;

export const CompanionObjects: React.FC<CompanionObjectsProps> = ({
  mode,
  isMobile,
  scrollProgressRef,
  pointerRef,
}) => {
  const soyCount = isMobile ? 28 : 60;
  const soyMeshRef = useRef<THREE.InstancedMesh>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const ribbonMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const formulaGroupRef = useRef<THREE.Group>(null);
  const foliageGroupRef = useRef<THREE.Group>(null);

  const modeCfg = siteConfig.modes[mode];

  // Seeded pseudo-random positions untuk biji kedelai
  const soyData = useMemo(() => {
    const items: {
      pos: [number, number, number];
      rot: [number, number, number];
      scale: number;
      color: THREE.Color;
    }[] = [];
    const baseColors = ['#C9A877', '#D6B889', '#B99460', '#DFC69B'];

    for (let i = 0; i < soyCount; i += 1) {
      const t = (i / soyCount) * Math.PI * 2;
      const radius = 2.0 + ((i * 37) % 100) / 36;
      const x = Math.cos(t * 2.3 + i) * radius;
      const y = (((i * 53) % 100) / 100 - 0.5) * 4.4;
      const z = Math.sin(t * 1.7 + i) * 1.6 - 0.7;
      const scale = 0.75 + ((i * 19) % 45) / 100;
      const color = new THREE.Color(baseColors[i % baseColors.length]);
      items.push({
        pos: [x, y, z],
        rot: [i * 0.6, i * 1.1, i * 0.3],
        scale,
        color,
      });
    }
    return items;
  }, [soyCount]);

  useEffect(() => {
    const mesh = soyMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    soyData.forEach((item, idx) => {
      dummy.position.set(...item.pos);
      dummy.rotation.set(...item.rot);
      dummy.scale.set(item.scale * 1.25, item.scale * 0.9, item.scale * 0.98);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, item.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [soyData]);

  // Pita Alginat (TubeGeometry sepanjang CatmullRomCurve3)
  const ribbonGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.4, -1.6, -1.5),
      new THREE.Vector3(-1.6, -0.5, -0.9),
      new THREE.Vector3(0.4, 0.9, -1.4),
      new THREE.Vector3(2.2, 0.1, -0.7),
      new THREE.Vector3(1.1, -1.3, -1.2),
      new THREE.Vector3(-1.2, -1.9, -1.6),
      new THREE.Vector3(-3.2, -0.6, -1.3),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.085, 16, false);
  }, []);

  const ribbonUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(modeCfg.ribbonHex) },
      uColorB: { value: new THREE.Color(modeCfg.softHex) },
      uOpacity: { value: isMobile ? 0.78 : 0.9 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Partikel butiran lembut dengan custom GLSL point sprite
  const particleGeometry = useMemo(() => {
    const count = isMobile ? 48 : 110;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 9;
      positions[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.5) * 6;
      positions[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 4 - 1;
      phases[i] = i * 0.45;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [isMobile]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: isMobile ? 0.22 : 0.28 },
      uColor: { value: new THREE.Color('#E5C547') },
      uMasterOpacity: { value: 0.75 },
    }),
    [isMobile]
  );

  // Geometri daun kedelai 3D melengkung organik
  const leafGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.18, 0.12, 0.22, 0.42, 0, 0.65);
    shape.bezierCurveTo(-0.22, 0.42, -0.18, 0.12, 0, 0);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.015,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
      curveSegments: 16,
    });

    // Lengkungkan daun secara alami sepanjang sumbu Y
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const arch = Math.sin((y / 0.65) * Math.PI) * 0.08;
      const cup = Math.abs(x) * 0.25;
      pos.setZ(i, z - arch + cup);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Batang tunas kedelai melengkung
  const stemGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.55, 0),
      new THREE.Vector3(0.05, -0.2, 0.04),
      new THREE.Vector3(-0.03, 0.18, 0.02),
      new THREE.Vector3(0.02, 0.42, 0),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.022, 10, false);
  }, []);

  // Smoothly tween shader colors saat mode berganti
  const targetColorA = useMemo(() => new THREE.Color(modeCfg.ribbonHex), [modeCfg.ribbonHex]);
  const targetColorB = useMemo(() => new THREE.Color(modeCfg.softHex), [modeCfg.softHex]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const p = scrollProgressRef.current;
    const ptr = pointerRef.current;

    if (ribbonMatRef.current) {
      ribbonMatRef.current.uniforms.uTime.value = t;
      ribbonMatRef.current.uniforms.uColorA.value.lerp(targetColorA, Math.min(1, delta * 4));
      ribbonMatRef.current.uniforms.uColorB.value.lerp(targetColorB, Math.min(1, delta * 4));
    }

    if (ribbonRef.current) {
      ribbonRef.current.position.y = Math.sin(t * 0.55) * 0.12 - (p - 0.2) * 1.4 + ptr.y * 0.08;
      ribbonRef.current.position.x = ptr.x * 0.1;
      ribbonRef.current.rotation.z = Math.sin(t * 0.35) * 0.06 + p * 0.45;
      ribbonRef.current.rotation.y = p * 0.35 + ptr.x * 0.08;
    }

    if (foliageGroupRef.current) {
      foliageGroupRef.current.position.y = Math.sin(t * 0.65) * 0.08 + ptr.y * 0.1;
      foliageGroupRef.current.position.x = ptr.x * 0.12;
      foliageGroupRef.current.rotation.z = Math.sin(t * 0.45) * 0.04;
      foliageGroupRef.current.rotation.y = p * 0.6 + ptr.x * 0.12;
    }

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value = t;
      particleMatRef.current.uniforms.uMasterOpacity.value = Math.max(0, 0.85 * (1 - p * 3.0));
    }

    if (formulaGroupRef.current) {
      const formulaVisibility = Math.max(0, 1 - Math.abs(p - 0.3) / 0.14);
      formulaGroupRef.current.visible = formulaVisibility > 0.02;
      formulaGroupRef.current.scale.setScalar(0.4 + formulaVisibility * 0.6);
      formulaGroupRef.current.rotation.y = t * 0.35;
    }
  });

  return (
    <group>
      {/* Biji Kedelai InstancedMesh */}
      <instancedMesh
        ref={soyMeshRef}
        args={[undefined, undefined, soyCount]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshStandardMaterial roughness={0.6} metalness={0.06} />
      </instancedMesh>

      {/* Pita Alginat dengan GLSL Fresnel + Wave Shader */}
      <mesh ref={ribbonRef} geometry={ribbonGeometry}>
        <shaderMaterial
          ref={ribbonMatRef}
          vertexShader={RIBBON_VERTEX_SHADER}
          fragmentShader={RIBBON_FRAGMENT_SHADER}
          uniforms={ribbonUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Partikel butiran bercahaya lembut */}
      <points geometry={particleGeometry}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={PARTICLE_VERTEX_SHADER}
          fragmentShader={PARTICLE_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
        />
      </points>

      {/* Ornamen Daun & Tunas Kedelai 3D */}
      <group ref={foliageGroupRef}>
        {/* Rumpun tunas kedelai kiri bawah */}
        <group position={[-2.15, -1.05, -0.6]} rotation={[0.15, 0.35, -0.18]} scale={0.95}>
          <mesh geometry={stemGeometry} castShadow>
            <meshPhysicalMaterial color="#3F8E24" roughness={0.48} clearcoat={0.2} />
          </mesh>
          <mesh
            geometry={leafGeometry}
            position={[0.02, 0.38, 0.02]}
            rotation={[0.55, 0.15, -0.55]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#4CA81F"
              roughness={0.38}
              clearcoat={0.35}
              sheen={0.7}
              sheenColor="#9BCB3B"
            />
          </mesh>
          <mesh
            geometry={leafGeometry}
            position={[-0.02, 0.35, 0.02]}
            rotation={[0.45, -0.25, 0.65]}
            scale={0.88}
            castShadow
          >
            <meshPhysicalMaterial
              color="#3D941C"
              roughness={0.4}
              clearcoat={0.35}
              sheen={0.7}
              sheenColor="#9BCB3B"
            />
          </mesh>
          <mesh
            geometry={leafGeometry}
            position={[0.01, 0.42, 0.0]}
            rotation={[0.8, 0.0, 0.05]}
            scale={0.95}
            castShadow
          >
            <meshPhysicalMaterial
              color="#5BB82A"
              roughness={0.36}
              clearcoat={0.35}
              sheen={0.75}
              sheenColor="#C4E86B"
            />
          </mesh>
        </group>

        {/* Daun melayang kanan atas */}
        <mesh
          geometry={leafGeometry}
          position={[2.35, 1.25, -0.8]}
          rotation={[0.6, -0.5, 0.85]}
          scale={0.85}
          castShadow
        >
          <meshPhysicalMaterial
            color="#4CA81F"
            roughness={0.38}
            clearcoat={0.35}
            sheen={0.7}
            sheenColor="#9BCB3B"
          />
        </mesh>

        {/* Daun melayang kiri atas */}
        <mesh
          geometry={leafGeometry}
          position={[-2.4, 1.35, -1.1]}
          rotation={[-0.4, 0.6, -0.95]}
          scale={0.72}
          castShadow
        >
          <meshPhysicalMaterial
            color="#0F6B2C"
            roughness={0.42}
            clearcoat={0.3}
            sheen={0.6}
            sheenColor="#9BCB3B"
          />
        </mesh>

        {/* Daun melayang kanan bawah */}
        {!isMobile && (
          <mesh
            geometry={leafGeometry}
            position={[2.45, -1.25, -0.55]}
            rotation={[0.45, 0.4, -0.65]}
            scale={0.78}
            castShadow
          >
            <meshPhysicalMaterial
              color="#63BF32"
              roughness={0.38}
              clearcoat={0.35}
              sheen={0.7}
              sheenColor="#D4F084"
            />
          </mesh>
        )}
      </group>

      {/* 3 Bentuk Lembut Bab Formula */}
      <group ref={formulaGroupRef} position={[-1.4, 0.2, 0.4]} visible={false}>
        <mesh position={[-0.45, 0.75, 0.1]} rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[0.22, 0.075, 16, 36]} />
          <meshPhysicalMaterial color="#4CA81F" roughness={0.25} clearcoat={0.6} />
        </mesh>
        <mesh position={[0.25, 0.1, 0.3]}>
          <icosahedronGeometry args={[0.2, 2]} />
          <meshPhysicalMaterial color="#E5C547" roughness={0.3} clearcoat={0.5} />
        </mesh>
        <mesh position={[-0.25, -0.65, 0.2]} rotation={[0.3, 0.2, 0.8]}>
          <capsuleGeometry args={[0.1, 0.28, 12, 20]} />
          <meshPhysicalMaterial color="#0F6B2C" roughness={0.28} clearcoat={0.65} />
        </mesh>
      </group>
    </group>
  );
};
