import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const PeekerRig = () => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const leftArmRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.z = -0.24 + Math.sin(t * 2) * 0.04;
      rootRef.current.rotation.y = -0.35;
      rootRef.current.position.y = -0.15 + Math.sin(t * 2.4) * 0.05;
    }
    if (headRef.current) {
      headRef.current.rotation.z = -0.08 + Math.sin(t * 2) * 0.05;
      headRef.current.rotation.y = -0.12;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 2.3 + Math.sin(t * 9) * 0.35;
      leftArmRef.current.rotation.x = -0.2;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.15, 0]} scale={0.7}>
      <CartoonCharacterMesh
        mood="smile"
        headRef={headRef}
        leftArmRef={leftArmRef}
        showLegs={false}
      />
    </group>
  );
};

const AboutCardPeeker = ({ isHovered = false }) => {
  return (
    <motion.div
      initial={{ x: -95, opacity: 0 }}
      animate={isHovered ? { x: 0, opacity: 1 } : { x: -95, opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute -right-24 bottom-6 z-0 w-40 h-48 hidden lg:block"
    >
      <Canvas camera={{ position: [0, 0.35, 4.3], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <PeekerRig />
      </Canvas>
    </motion.div>
  );
};

export default AboutCardPeeker;
