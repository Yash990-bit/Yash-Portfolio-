import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const CompanionRig = ({ stateMode, stageRef, hopStartRef }) => {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);
  const [stage, setStage] = useState('sit'); // 'sit' | 'fall' | 'sad' | 'happy'

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-10 * dt);
    const cur = stageRef.current;

    if (cur !== stage) {
      setStage(cur);
    }

    if (!rootRef.current) return;

    if (cur === 'fall') {
      // Falling through the air from Card 06 down to Projects!
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0.3, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, Math.sin(t * 10) * 0.22, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.2 + Math.sin(t * 5) * 0.25, smooth);

      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -2.2 + Math.sin(t * 18) * 0.5, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.4, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -2.2 - Math.sin(t * 18) * 0.5, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.4, smooth);
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, Math.sin(t * 20) * 0.75, smooth);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -Math.sin(t * 20) * 0.75, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 14) * 0.22;
        headRef.current.rotation.z = Math.cos(t * 12) * 0.12;
      }
      return;
    }

    // Reset fall tilt when seated on either Card 06 or Projects card
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth);
    rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth);

    if (leftLegRef.current && rightLegRef.current) {
      const legSpeed = cur === 'happy' ? 4.2 : 3.0;
      const legAmp = cur === 'sad' ? 0.04 : 0.15;
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        -1.25 + Math.sin(t * legSpeed) * legAmp,
        smooth
      );
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        -1.25 - Math.sin(t * legSpeed) * legAmp,
        smooth
      );
    }

    if (cur === 'sad') {
      // Just landed on Projects card: holds/rubs his head with ONE hand sadly!
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.28, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.18, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.22, smooth);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -0.1 + Math.sin(t * 6) * 0.06, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -2.55 + Math.sin(t * 8) * 0.12, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.55, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.18, smooth);
      }
      return;
    }

    if (cur === 'happy') {
      // Acting like he's about to fall when project switches, then catches himself & sits back!
      const slipElapsed = hopStartRef.current ? t - hopStartRef.current : 999;
      if (slipElapsed >= 0 && slipElapsed < 1.1) {
        if (slipElapsed < 0.55) {
          // Phase A: Slip forward & act like falling!
          const p = slipElapsed / 0.55;
          const ease = Math.sin(p * Math.PI * 0.5);
          rootRef.current.position.y = -0.25 - ease * 0.42;
          rootRef.current.rotation.x = ease * 0.55;
          rootRef.current.rotation.z = Math.sin(slipElapsed * 22) * 0.16;
          if (rightArmRef.current) {
            rightArmRef.current.rotation.x = -2.35 + Math.sin(slipElapsed * 24) * 0.4;
            rightArmRef.current.rotation.z = -0.45;
          }
          if (leftArmRef.current) {
            leftArmRef.current.rotation.x = -2.35 - Math.sin(slipElapsed * 24) * 0.4;
            leftArmRef.current.rotation.z = 0.45;
          }
          if (leftLegRef.current && rightLegRef.current) {
            leftLegRef.current.rotation.x = -0.4 + Math.sin(slipElapsed * 20) * 0.4;
            rightLegRef.current.rotation.x = -0.4 - Math.sin(slipElapsed * 20) * 0.4;
          }
        } else {
          // Phase B: Catches himself & sits right back up!
          rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25, smooth * 1.3);
          rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, smooth * 1.3);
          rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, smooth * 1.3);
          if (rightArmRef.current) {
            rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
            rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
          }
          if (leftArmRef.current) {
            leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
            leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, smooth);
          }
        }
        return;
      }

      // Normal happy sitting on Projects card: smiles & waves Hi!
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.25 + Math.abs(Math.sin(t * 3.5)) * 0.05,
        smooth
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.15, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.04, smooth);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 2.5) * 0.06, smooth);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.35, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, smooth);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.25, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.3 + Math.sin(t * 10) * 0.35, smooth);
      }
      return;
    }

    // Sitting on Card 06 (reacting to Recognition / Education / CP)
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

  const [isSlipping, setIsSlipping] = useState(false);

  // Sync scared face during fake-slip acting!
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const slipElapsed = hopStartRef.current ? t - hopStartRef.current : 999;
    const acting = stage === 'happy' && slipElapsed >= 0 && slipElapsed < 0.65;
    if (acting !== isSlipping) setIsSlipping(acting);
  });

  const mood =
    stage === 'fall' || isSlipping
      ? 'scared'
      : stage === 'sad' || (stage === 'sit' && stateMode === 'cp')
        ? 'confused'
        : 'smile';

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

      {stateMode === 'education' && stage === 'sit' && (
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

const SectionRobloxCompanion = ({ stateMode = 'idle', cardRef }) => {
  const stageRef = useRef('sit');
  const hopStartRef = useRef(null);
  const clockRef = useRef(0);
  const [dropped, setDropped] = useState(false);
  const [dropDist, setDropDist] = useState(650);
  const timersRef = useRef([]);

  useEffect(() => {
    const onProjectChange = () => {
      if (dropped) {
        stageRef.current = 'happy';
        hopStartRef.current = performance.now() / 1000 - clockRef.current;
      }
    };
    window.addEventListener('project-change', onProjectChange);
    return () => window.removeEventListener('project-change', onProjectChange);
  }, [dropped]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    const checkScroll = () => {
      if (!cardRef?.current) return;
      const cardRect = cardRef.current.getBoundingClientRect();
      const projEl = document.getElementById('projects-landing-anchor');
      if (projEl) {
        const dist = Math.max(300, projEl.getBoundingClientRect().top - cardRect.top);
        setDropDist(dist);
      }

      const triggerLine = window.innerHeight * 0.2;
      const past = triggerLine - cardRect.top;

      if (past > 40 && !dropped) {
        setDropped(true);
      } else if (past < -80 && dropped) {
        setDropped(false);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [cardRef, dropped]);

  useEffect(() => {
    clearTimers();
    if (!dropped) {
      stageRef.current = 'sit';
      return;
    }

    // Automatic one-shot fall -> land (sad head rub) -> happy smile + wave!
    stageRef.current = 'fall';
    const tLand = setTimeout(() => {
      stageRef.current = 'sad';
    }, 800);
    const tHappy = setTimeout(() => {
      stageRef.current = 'happy';
    }, 2500);
    timersRef.current = [tLand, tHappy];

    return clearTimers;
  }, [dropped]);

  return (
    <motion.div
      initial={false}
      animate={
        dropped
          ? { y: dropDist, rotate: [0, -14, 0] }
          : { y: 0, rotate: 0 }
      }
      transition={{
        duration: dropped ? 0.8 : 0.45,
        ease: dropped ? [0.45, 0.05, 0.85, 0.55] : 'easeOut',
      }}
      className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-visible pointer-events-none"
    >
      <Canvas
        camera={{ position: [0, 0.25, 4.7], fov: 40 }}
        dpr={[1, 2]}
        onCreated={({ clock }) => {
          clockRef.current = performance.now() / 1000 - clock.elapsedTime;
        }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#22d3ee" />
        <CompanionRig stateMode={stateMode} stageRef={stageRef} hopStartRef={hopStartRef} />
      </Canvas>
    </motion.div>
  );
};

export default SectionRobloxCompanion;
