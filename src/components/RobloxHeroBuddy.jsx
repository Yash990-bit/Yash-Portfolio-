import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const HeroBuddyMesh = ({ isWaving, mouseRef }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-8 * dt);

    if (rootRef.current) {
      rootRef.current.position.y = -0.15 + Math.sin(t * 2.2) * 0.08;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.25 + mouseRef.current.x * 0.35,
        smooth
      );
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        mouseRef.current.x * 0.3,
        smooth
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        mouseRef.current.y * 0.2,
        smooth
      );
    }

    if (rightArmRef.current) {
      const targetZ = isWaving ? -2.35 + Math.sin(t * 14) * 0.35 : -0.15 + Math.sin(t * 2) * 0.06;
      const targetX = isWaving ? -0.25 : 0;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, targetZ, smooth);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, targetX, smooth);
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        0.15 - Math.sin(t * 2) * 0.06,
        smooth
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.15, 0]} scale={0.78}>
      <CartoonCharacterMesh
        mood="smile"
        headRef={headRef}
        rightArmRef={rightArmRef}
        leftArmRef={leftArmRef}
        showLegs={true}
      />
    </group>
  );
};

const RobloxHeroBuddy = () => {
  const [isWaving, setIsWaving] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsWaving(true)}
      onMouseLeave={() => {
        setIsWaving(false);
        mouseRef.current = { x: 0, y: 0 };
      }}
      onClick={() => setIsWaving((v) => !v)}
      className="relative w-[220px] h-[270px] sm:w-[260px] sm:h-[310px] cursor-pointer select-none"
      title="Hover or click to wave!"
    >
      <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/15 via-purple-500/10 to-transparent blur-2xl" />

      <AnimatePresence>
        {isWaving && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="pointer-events-none absolute -top-2 right-4 z-20 px-3 py-1.5 rounded-2xl bg-white text-black text-xs font-bold shadow-[0_8px_24px_rgba(34,211,238,0.35)]"
          >
            Hey! 👋
          </motion.div>
        )}
      </AnimatePresence>

      <Canvas camera={{ position: [0, 0.25, 4.4], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <pointLight position={[2, -1, 3]} intensity={0.45} color="#a855f7" />
        <HeroBuddyMesh isWaving={isWaving} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
};

export default RobloxHeroBuddy;
