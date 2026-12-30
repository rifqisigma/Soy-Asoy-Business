import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { ModeId, VariantId } from '../config/site';
import { Bottle1L } from './Bottle1L';
import { Jerrycan5L } from './Jerrycan5L';
import { StudioLights } from './StudioLights';
import { CompanionObjects } from './CompanionObjects';

export interface SceneStageTarget {
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  camZ: number;
}

interface SceneCanvasProps {
  variant: VariantId;
  mode: ModeId;
  isMobile: boolean;
  isTurntableActive: boolean;
  hotspotCameraTarget: [number, number, number] | null;
  scrollProgressRef: React.MutableRefObject<number>;
  stageTargetRef: React.MutableRefObject<SceneStageTarget>;
  onCanvasReady: () => void;
  onWebGLError: () => void;
}

const ProductDirector: React.FC<{
  variant: VariantId;
  mode: ModeId;
  isTurntableActive: boolean;
  hotspotCameraTarget: [number, number, number] | null;
  stageTargetRef: React.MutableRefObject<SceneStageTarget>;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({
  variant,
  mode,
  isTurntableActive,
  hotspotCameraTarget,
  stageTargetRef,
  scrollProgressRef,
  pointerRef,
}) => {
  const productGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const lastScrollValRef = useRef<number>(0);
  const lastScrollTimeRef = useRef<number>(0);

  useFrame(({ clock }, delta) => {
    const group = productGroupRef.current;
    if (!group) return;

    const target = stageTargetRef.current;
    const lerpSpeed = Math.min(1, delta * 5.5);

    // Deteksi apakah sedang di-scroll untuk goyangan halus melayang saat diam
    const now = clock.getElapsedTime();
    if (Math.abs(scrollProgressRef.current - lastScrollValRef.current) > 0.0005) {
      lastScrollValRef.current = scrollProgressRef.current;
      lastScrollTimeRef.current = now;
    }
    const isIdle = now - lastScrollTimeRef.current > 0.18;
    const floatY = isIdle && !isTurntableActive ? Math.sin(now * 1.4) * 0.06 : 0;
    const floatRotZ = isIdle && !isTurntableActive ? Math.sin(now * 1.05) * 0.025 : 0;

    // Interaksi hover mouse halus pada objek 3D
    const ptr = pointerRef.current;
    const hoverPosX = !isTurntableActive ? ptr.x * 0.09 : 0;
    const hoverPosY = !isTurntableActive ? ptr.y * 0.06 : 0;
    const hoverRotY = !isTurntableActive ? ptr.x * 0.16 : 0;
    const hoverRotX = !isTurntableActive ? -ptr.y * 0.1 : 0;

    group.position.x = THREE.MathUtils.lerp(group.position.x, target.posX + hoverPosX, lerpSpeed);
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      target.posY + floatY + hoverPosY,
      lerpSpeed
    );
    group.position.z = THREE.MathUtils.lerp(group.position.z, target.posZ, lerpSpeed);
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, target.scale, lerpSpeed));

    if (!isTurntableActive) {
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.rotX + hoverRotX, lerpSpeed);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, target.rotY + hoverRotY, lerpSpeed);
      group.rotation.z = THREE.MathUtils.lerp(
        group.rotation.z,
        target.rotZ + floatRotZ,
        lerpSpeed
      );
    }

    // Kamera: saat turntable + hotspot aktif, fokus ke hotspot; jika tidak, ikuti target bab
    if (isTurntableActive && hotspotCameraTarget) {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, hotspotCameraTarget[0], lerpSpeed);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, hotspotCameraTarget[1], lerpSpeed);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, hotspotCameraTarget[2], lerpSpeed);
    } else {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, lerpSpeed);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.1, lerpSpeed);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, target.camZ, lerpSpeed);
    }
    camera.lookAt(target.posX, target.posY, 0);
  });

  return (
    <group ref={productGroupRef}>
      {variant === 'bottle-1l' ? <Bottle1L mode={mode} /> : <Jerrycan5L mode={mode} />}
    </group>
  );
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  variant,
  mode,
  isMobile,
  isTurntableActive,
  hotspotCameraTarget,
  scrollProgressRef,
  stageTargetRef,
  onCanvasReady,
  onWebGLError,
}) => {
  const [isTabVisible, setIsTabVisible] = React.useState(true);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState !== 'hidden');
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-10 ${
        isTurntableActive ? 'pointer-events-auto touch-pan-y' : 'pointer-events-none'
      }`}
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={isTabVisible ? 'always' : 'never'}
        camera={{ position: [0, 0.1, 5.2], fov: 38, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onWebGLError();
          });
          onCanvasReady();
        }}
      >
        <StudioLights mode={mode} />

        <CompanionObjects
          mode={mode}
          isMobile={isMobile}
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
        />

        <ProductDirector
          variant={variant}
          mode={mode}
          isTurntableActive={isTurntableActive}
          hotspotCameraTarget={hotspotCameraTarget}
          stageTargetRef={stageTargetRef}
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
        />

        {/* ContactShadows di bab bawah (studio / turntable / varian) */}
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.34}
          scale={7.5}
          blur={2.2}
          far={3.5}
          color="#5B3F26"
        />

        {/* OrbitControls dibatasi saat bab 04 Turntable */}
        {isTurntableActive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.07}
            minPolarAngle={Math.PI / 2 - 0.12}
            maxPolarAngle={Math.PI / 2 + 0.12}
          />
        )}
      </Canvas>
    </div>
  );
};
