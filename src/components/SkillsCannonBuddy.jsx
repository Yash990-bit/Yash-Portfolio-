import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const BouncerRig = ({ action }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-14 * dt);

    if (!rootRef.current) return;

    if (action === 'kick-right') {
      // Energetic right-leg kick + arms up for balance
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.1, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.35, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0.14, smooth);

      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -1.45, smooth);
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0.25, smooth);
      if (rightArmRef.current) rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.35, smooth);
      if (leftArmRef.current) leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 1.35, smooth);
      if (headRef.current) headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -0.1, smooth);
    } else if (action === 'kick-left') {
      // Energetic left-leg kick + arms up for balance
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.1, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.35, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -0.14, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -1.45, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0.25, smooth);
      if (rightArmRef.current) rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.35, smooth);
      if (leftArmRef.current) leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 1.35, smooth);
      if (headRef.current) headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.1, smooth);
    } else if (action === 'push-up') {
      // Double-hand upward toss!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.06, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.55, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.25, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.55, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.25, smooth);
      }
    } else if (action === 'super-jump') {
      // Leaping high into the air!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0.15, smooth * 1.4);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.15, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -0.85, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.85, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.5, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.25, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.5, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.25, smooth);
      }
    } else if (action === 'super-land') {
      // Slamming down on the floor — impact blast!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.34, smooth * 1.5);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -0.45, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.45, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.65, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 1.65, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, smooth);
      }
    } else {
      // Standing ready inside the bottom of the playground with a light bounce
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.2 + Math.abs(Math.sin(t * 3.2)) * 0.04, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 1.4) * 0.18, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.25 + Math.sin(t * 3.2) * 0.08, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.25 - Math.sin(t * 3.2) * 0.08, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.15, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 2) * 0.06, smooth);
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.2, 0]} scale={0.78}>
      <CartoonCharacterMesh
        mood={action === 'idle' ? 'smile' : 'effort'}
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

const SkillsCannonBuddy = ({ action = 'idle' }) => {
  return (
    <div className="w-28 h-32 sm:w-32 sm:h-36 shrink-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0.15, 4.4], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <BouncerRig action={action} />
      </Canvas>
    </div>
  );
};

export default SkillsCannonBuddy;
