import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

export const OpenSourceRig = ({ stage }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-10 * dt);

    if (!rootRef.current) return;

    if (stage === 'wave') {
      // Standing in the center, facing forward and waving "Hi!"
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.18 + Math.sin(t * 2.5) * 0.03, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.1, smooth);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.35 + Math.sin(t * 12) * 0.35, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.3, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 4) * 0.08, smooth);
      }
    } else if (stage === 'pull') {
      // Slow, effortful walk leaning forward (+X) while gripping the thread behind (-X)
      const swing = Math.sin(t * 3.8) * 0.5;
      rootRef.current.position.y = -0.2 + Math.abs(Math.sin(t * 3.8)) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.PI / 2.4, smooth);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -0.22, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.85 + Math.sin(t * 3.8) * 0.08, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.78 - Math.sin(t * 3.8) * 0.08, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.1, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, smooth);
      }
    } else if (stage === 'hop') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0.12, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.25, smooth);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);
      if (rightArmRef.current) rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.5, smooth);
      if (leftArmRef.current) leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 1.5, smooth);
    } else {
      // Seated happily on top of the OpenTelemetry card!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25 + Math.sin(t * 2) * 0.03, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.2, smooth);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
          leftLegRef.current.rotation.x,
          -1.25 + Math.sin(t * 3.4) * 0.15,
          smooth
        );
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
          rightLegRef.current.rotation.x,
          -1.25 - Math.sin(t * 3.4) * 0.15,
          smooth
        );
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 2) * 0.05, smooth);
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.2, 0]} scale={0.72}>
      <CartoonCharacterMesh
        mood={stage === 'pull' ? 'effort' : 'smile'}
        headRef={headRef}
        rightArmRef={rightArmRef}
        leftArmRef={leftArmRef}
        rightLegRef={rightLegRef}
        leftLegRef={leftLegRef}
        showLegs={true}
      />
    </group>
  );
};

const OpenSourceStageBuddy = ({ stage }) => {
  return (
    <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0.2, 4.5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <OpenSourceRig stage={stage} />
      </Canvas>
    </div>
  );
};

export default OpenSourceStageBuddy;
