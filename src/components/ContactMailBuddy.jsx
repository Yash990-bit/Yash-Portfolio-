import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const MailCarrierRig = ({ stage }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);
  const carrierRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-10 * dt);

    if (!rootRef.current) return;

    const isRiding = stage === 'ride' || stage === 'gone';

    if (carrierRef.current) {
      const targetScale = isRiding ? 1 : 0.001;
      const nextS = THREE.MathUtils.lerp(carrierRef.current.scale.x, targetScale, smooth);
      carrierRef.current.scale.set(nextS, nextS, nextS);
      carrierRef.current.visible = nextS > 0.02;
      carrierRef.current.position.y = -0.56 + Math.sin(t * 7) * 0.025;
    }

    if (stage === 'yawn') {
      // Sleepy stretch & yawn while leaning near the form when nothing is filled
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.15, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.25, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -0.06, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, smooth);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.55, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.2, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.55, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.2, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.22, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.06, smooth);
      }
    } else if (stage === 'ride' || stage === 'gone') {
      // Seated on the sleek Mail Carrier hover-pod, waving bye as he loops around Contact!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.04 + Math.sin(t * 6) * 0.03, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.22, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -0.06, smooth);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -1.12, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -1.12, smooth);

      // Right arm waves bye!
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.35 + Math.sin(t * 14) * 0.38, smooth);
      }
      // Left arm holds onto the Mail Carrier
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.55, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.35, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 4) * 0.08, smooth);
      }
    } else {
      // Leaning stylishly against the left side of the Contact form box!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.16 + Math.sin(t * 2) * 0.015, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.3, smooth);
      // Lean his shoulder toward the form (+X)
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -0.22, smooth);

      // Relaxed crossed-leg lean
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -0.16, smooth);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0.16, smooth);

      // Left arm (form-side, +X) presses/rests against the box edge; right arm relaxed
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.2, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.62, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.18, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.24, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.08 + Math.sin(t * 1.6) * 0.04, smooth);
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.14, 0]} scale={0.68}>
      <CartoonCharacterMesh
        mood={stage === 'yawn' ? 'yawn' : 'smile'}
        headRef={headRef}
        rightArmRef={rightArmRef}
        leftArmRef={leftArmRef}
        rightLegRef={rightLegRef}
        leftLegRef={leftLegRef}
        showLegs={true}
      />

      {/* Sleek Rounded 3D Mail Carrier Hover-Cruiser with glowing trim & thruster fins */}
      <group ref={carrierRef} position={[0, -0.56, 0.08]} scale={0.001} visible={false}>
        {/* Main sleek body */}
        <RoundedBox args={[1.55, 0.22, 1.02]} radius={0.09} smoothness={4}>
          <meshStandardMaterial color="#0f172a" roughness={0.22} metalness={0.75} />
        </RoundedBox>
        {/* Glowing cyan top deck / envelope trim */}
        <RoundedBox args={[1.36, 0.06, 0.84]} radius={0.03} smoothness={3} position={[0, 0.11, 0]}>
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.85} roughness={0.2} />
        </RoundedBox>
        {/* Side hover fins */}
        <RoundedBox args={[0.32, 0.08, 0.56]} radius={0.03} smoothness={3} position={[-0.86, 0.02, 0]} rotation={[0, 0, 0.22]}>
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.65} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.08, 0.56]} radius={0.03} smoothness={3} position={[0.86, 0.02, 0]} rotation={[0, 0, -0.22]}>
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.65} roughness={0.25} />
        </RoundedBox>
        {/* Under-glow thruster ring */}
        <mesh position={[0, -0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.035, 12, 32]} />
          <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
};

const ContactMailBuddy = ({ stage = 'idle' }) => {
  return (
    <div className="w-28 h-36 sm:w-36 sm:h-44 shrink-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0.12, 4.7], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <MailCarrierRig stage={stage} />
      </Canvas>
    </div>
  );
};

export default ContactMailBuddy;
