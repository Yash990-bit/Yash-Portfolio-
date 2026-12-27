import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const CompanionRig = ({ stateMode }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-9 * dt);

    if (!rootRef.current) return;

    // Sitting pose: legs bent forward & gentle idle swing
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        -1.25 + Math.sin(t * 3.2) * 0.14,
        smooth
      );
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        -1.25 - Math.sin(t * 3.2) * 0.14,
        smooth
      );
    }

    if (stateMode === 'cp') {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.55, smooth);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25, smooth);
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.35, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.12, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -1.65, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.45, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.3, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
      }
    } else if (stateMode === 'recognition') {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.12, smooth);
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.25 + Math.abs(Math.sin(t * 7)) * 0.08,
        smooth
      );
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5) * 0.08, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -2.1 + Math.sin(t * 9) * 0.3, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.25, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.4, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.2, smooth);
      }
    } else if (stateMode === 'education') {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.12, smooth);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25, smooth);
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.1 + Math.sin(t * 3.5) * 0.12, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
      }
    } else {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.15, smooth);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25 + Math.sin(t * 2) * 0.03, smooth);
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.04, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
      }
    }
  });

  const mood = stateMode === 'cp' ? 'confused' : 'smile';

  return (
    <group ref={rootRef} position={[0, -0.25, 0]} scale={0.7}>
      <CartoonCharacterMesh
        mood={mood}
        headRef={headRef}
        rightArmRef={rightArmRef}
        leftArmRef={leftArmRef}
        rightLegRef={rightLegRef}
        leftLegRef={leftLegRef}
        showLegs={true}
      />

      {/* Graduation Cap on Education tab */}
      {stateMode === 'education' && (
        <group position={[0, 1.98, 0]} rotation={[0.06, 0.35, 0]}>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.36, 0.38, 0.16, 16]} />
            <meshStandardMaterial color="#111827" roughness={0.5} />
          </mesh>
          <RoundedBox args={[1.05, 0.06, 1.05]} radius={0.02} position={[0, 0.06, 0]}>
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0.42, -0.06, 0.42]} rotation={[0, 0, -0.2]}>
            <cylinderGeometry args={[0.025, 0.035, 0.32, 8]} />
            <meshStandardMaterial color="#facc15" metalness={0.4} roughness={0.3} />
          </mesh>
        </group>
      )}
    </group>
  );
};

const SectionRobloxCompanion = ({ stateMode = 'idle' }) => {
  return (
    <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-visible pointer-events-none">
      <Canvas camera={{ position: [0, 0.25, 4.7], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <CompanionRig stateMode={stateMode} />
      </Canvas>
    </div>
  );
};

export default SectionRobloxCompanion;

