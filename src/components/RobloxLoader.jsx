import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import CartoonCharacterMesh from './CartoonCharacterMesh';

const LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

const LETTER_FALL = [
  { dx: -65, rot: -46, delay: 0.0, dur: 0.95 },
  { dx: 24, rot: 36, delay: 0.05, dur: 1.02 },
  { dx: -34, rot: -62, delay: 0.1, dur: 0.9 },
  { dx: 44, rot: 52, delay: 0.03, dur: 1.05 },
  { dx: -18, rot: -32, delay: 0.13, dur: 0.96 },
  { dx: 52, rot: 68, delay: 0.07, dur: 1.0 },
  { dx: -44, rot: -48, delay: 0.16, dur: 0.92 },
  { dx: 30, rot: 40, delay: 0.04, dur: 1.03 },
  { dx: 64, rot: 56, delay: 0.11, dur: 0.97 },
];

// High-detail expressive Roblox face texture ('smile' | 'confused' | 'scared')
function createFaceTexture(mood = 'smile') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Warm skin gradient with subtle depth
  const skinGrad = ctx.createRadialGradient(256, 230, 40, 256, 256, 280);
  skinGrad.addColorStop(0, mood === 'scared' ? '#d99e7e' : '#dfa278');
  skinGrad.addColorStop(1, mood === 'scared' ? '#b87b5e' : '#c9865b');
  ctx.fillStyle = skinGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle nose bridge shadow
  ctx.fillStyle = 'rgba(130, 70, 40, 0.16)';
  ctx.beginPath();
  ctx.ellipse(256, 286, 14, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft cheek warmth (or sweat drop in scared)
  if (mood === 'scared') {
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.moveTo(418, 128);
    ctx.quadraticCurveTo(442, 175, 418, 192);
    ctx.quadraticCurveTo(394, 175, 418, 128);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(225, 110, 95, 0.18)';
    ctx.beginPath();
    ctx.ellipse(122, 296, 36, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(390, 296, 36, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expressive Eyebrows
  ctx.strokeStyle = '#1b1410';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';

  if (mood === 'confused') {
    ctx.beginPath();
    ctx.moveTo(120, 140);
    ctx.quadraticCurveTo(164, 102, 208, 136);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(304, 172);
    ctx.quadraticCurveTo(348, 160, 392, 182);
    ctx.stroke();
  } else if (mood === 'scared') {
    ctx.beginPath();
    ctx.moveTo(116, 138);
    ctx.quadraticCurveTo(164, 92, 212, 118);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(300, 118);
    ctx.quadraticCurveTo(348, 92, 396, 138);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(124, 162);
    ctx.quadraticCurveTo(166, 142, 208, 160);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(304, 160);
    ctx.quadraticCurveTo(346, 142, 388, 162);
    ctx.stroke();
  }

  // Detailed Eyes
  const drawEye = (cx, cy, rx, ry, lookX = 0, lookY = 0, tinyPupil = false) => {
    ctx.strokeStyle = 'rgba(110, 60, 35, 0.45)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy - 6, rx + 4, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.fillStyle = '#fafafa';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    const irisScale = tinyPupil ? 0.38 : 0.68;
    ctx.fillStyle = '#241812';
    ctx.beginPath();
    ctx.ellipse(cx + lookX, cy + lookY, rx * irisScale, ry * (tinyPupil ? 0.42 : 0.78), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#090909';
    ctx.beginPath();
    ctx.ellipse(cx + lookX, cy + lookY, rx * (tinyPupil ? 0.2 : 0.36), ry * (tinyPupil ? 0.24 : 0.44), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx + lookX - rx * 0.18, cy + lookY - ry * 0.2, tinyPupil ? 5 : 7, 0, Math.PI * 2);
    ctx.fill();
  };

  if (mood === 'confused') {
    drawEye(166, 222, 28, 30, 6, -4);
    drawEye(346, 226, 26, 24, 6, -2);
  } else if (mood === 'scared') {
    drawEye(166, 214, 38, 46, 0, -4, true);
    drawEye(346, 214, 38, 46, 0, -4, true);
  } else {
    drawEye(166, 224, 28, 30, 0, 0);
    drawEye(346, 224, 28, 30, 0, 0);
  }

  // Mouth
  if (mood === 'scared') {
    ctx.fillStyle = '#2e0f0e';
    ctx.beginPath();
    ctx.ellipse(256, 360, 44, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9534f';
    ctx.beginPath();
    ctx.ellipse(256, 388, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(228, 314, 56, 12);
  } else if (mood === 'confused') {
    ctx.strokeStyle = '#3a1d14';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(206, 352);
    ctx.quadraticCurveTo(238, 336, 262, 354);
    ctx.quadraticCurveTo(288, 370, 314, 344);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(180, 326);
    ctx.quadraticCurveTo(256, 338, 332, 326);
    ctx.quadraticCurveTo(318, 384, 256, 388);
    ctx.quadraticCurveTo(194, 384, 180, 326);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a1d14';
    ctx.lineWidth = 8;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural POLO sweatshirt chest texture
function createShirtTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Cream sweatshirt base
  ctx.fillStyle = '#e5dcc5';
  ctx.fillRect(0, 0, 256, 256);

  // Dark brown collar & placket
  ctx.fillStyle = '#4a2c1d';
  ctx.fillRect(108, 0, 40, 58);
  ctx.fillRect(72, 0, 112, 22);

  // Small red polo crest
  ctx.fillStyle = '#b91c1c';
  ctx.beginPath();
  ctx.arc(184, 72, 9, 0, Math.PI * 2);
  ctx.fill();

  // POLO text
  ctx.fillStyle = '#3b2417';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('POLO', 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const RobloxRig = ({ phaseRef, onHandScreenPos }) => {
  const { camera, size } = useThree();

  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftLegRef = useRef(null);
  const handTipRef = useRef(null);

  const [mood, setMood] = useState('smile');

  const walkStartRef = useRef(null);
  const warpVelRef = useRef(0);
  const vec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const phase = phaseRef.current;

    if (!rootRef.current) return;

    if (phase === 'walk') {
      if (walkStartRef.current === null) walkStartRef.current = t;
      // Smooth 3.2s walk across the screen
      const walkProgress = Math.min(1, (t - walkStartRef.current) / 3.2);
      const eased = walkProgress < 0.5
        ? 2 * walkProgress * walkProgress
        : 1 - Math.pow(-2 * walkProgress + 2, 2) / 2;

      // Walk from left (-4.8) to right (+2.8)
      rootRef.current.position.x = -4.8 + eased * 7.6;
      rootRef.current.position.y = -0.25 + Math.abs(Math.sin(t * 5.8)) * 0.08;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.PI / 2.4, 0.12);
      rootRef.current.rotation.z = 0;

      // Natural slower leg & arm swing
      const swing = Math.sin(t * 5.8) * 0.55;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.65;

      // Right arm holds the thread slightly behind while walking
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.65, 0.15);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.15, 0.15);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.1, 0.1);
      }
    } else if (phase === 'turn') {
      // Stop on right & turn to face the viewer
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, 2.8, 0.1);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.25, 0.1);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.12, 0.1);

      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.15);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.15);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.15);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.35, 0.12);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.25, 0.12);
      }
    } else if (phase === 'wave') {
      // Raise the SAME hand holding the thread to wave Hi to everyone!
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.1, 0.12);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.3, 0.18);
        rightArmRef.current.rotation.z = -2.35 + Math.sin(t * 14) * 0.35;
      }
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 4) * 0.08;
      }
    } else if (phase === 'confused') {
      if (mood !== 'confused') setMood('confused');
      // Bring hand up near chin + tilt head in confusion
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -1.75, 0.14);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.55, 0.14);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.18, 0.12);
      }
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.22, 0.1);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.15, 0.1);
      }
    } else if (phase === 'fall' || phase === 'reveal') {
      if (mood !== 'scared') setMood('scared');

      // Smooth exponential backward Z-warp into the center (x = 0)
      warpVelRef.current = Math.min(95, warpVelRef.current + (14 + warpVelRef.current * 2.6) * dt);
      rootRef.current.position.z -= warpVelRef.current * dt;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, 0, 1 - Math.exp(-5 * dt));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0.1, 1 - Math.exp(-4 * dt)) + Math.sin(t * 22) * 0.04;

      // Lean back & gentle spin as he warps backward
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, -0.5, 1 - Math.exp(-6 * dt));
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, Math.sin(t * 14) * 0.2, 1 - Math.exp(-8 * dt));
      rootRef.current.rotation.y += 1.2 * dt;

      // Panicked body movement: arms flailing up & legs kicking smoothly
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.35 + Math.sin(t * 20) * 0.6, 1 - Math.exp(-12 * dt));
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, Math.cos(t * 18) * 0.5, 1 - Math.exp(-12 * dt));
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.35 + Math.cos(t * 20) * 0.6, 1 - Math.exp(-12 * dt));
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.sin(t * 18) * 0.5, 1 - Math.exp(-12 * dt));
      }
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t * 22) * 0.85;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(t * 22) * 0.85;
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 18) * 0.3;
        headRef.current.rotation.z = Math.cos(t * 15) * 0.15;
      }

      const stretch = 1 + Math.min(0.4, warpVelRef.current * 0.008);
      rootRef.current.scale.set(0.42 / Math.sqrt(stretch), 0.42 / Math.sqrt(stretch), 0.42 * stretch);
    }

    // Project hand tip 3D position -> 2D screen coordinates for the thread
    if (handTipRef.current && onHandScreenPos) {
      handTipRef.current.getWorldPosition(vec);
      vec.project(camera);
      const sx = (vec.x * 0.5 + 0.5) * size.width;
      const sy = (-vec.y * 0.5 + 0.5) * size.height;
      onHandScreenPos(sx, sy);
    }
  });

  return (
    <group ref={rootRef} position={[-4.8, -0.25, 0]} scale={0.42}>
      <group ref={bodyRef}>
        <CartoonCharacterMesh
          mood={mood}
          headRef={headRef}
          rightArmRef={rightArmRef}
          leftArmRef={leftArmRef}
          rightLegRef={rightLegRef}
          leftLegRef={leftLegRef}
          handTipRef={handTipRef}
          showLegs={true}
        />
      </group>
    </group>
  );
};

const RobloxLoader = ({ onComplete }) => {
  // Phases: 'walk' (0..3.9s) -> 'turn' (3.9..4.6s) -> 'wave' (4.6..5.5s) -> 'confused' (5.5..6.8s) -> 'fall' (6.8..8.0s) -> 'reveal' (8.0..8.8s)
  const [phase, setPhase] = useState('walk');
  const [canvasReady, setCanvasReady] = useState(false);
  const phaseRef = useRef('walk');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const pathRef = useRef(null);
  const bannerRef = useRef(null);
  const releasedHandRef = useRef(null);

  phaseRef.current = phase;

  useEffect(() => {
    if (!canvasReady) return;
    const tTurn = setTimeout(() => setPhase('turn'), 3400);
    const tWave = setTimeout(() => setPhase('wave'), 4000);
    const tConfused = setTimeout(() => setPhase('confused'), 4900);
    const tFall = setTimeout(() => setPhase('fall'), 6100);
    const tReveal = setTimeout(() => setPhase('reveal'), 7200);
    const tDone = setTimeout(() => onCompleteRef.current?.(), 7900);

    return () => {
      clearTimeout(tTurn);
      clearTimeout(tWave);
      clearTimeout(tConfused);
      clearTimeout(tFall);
      clearTimeout(tReveal);
      clearTimeout(tDone);
    };
  }, [canvasReady]);

  // Update SVG thread + PORTFOLIO banner directly from the 3D hand's live screen coordinates
  const handleHandScreenPos = (hx, hy) => {
    const isReleased =
      phaseRef.current === 'wave' ||
      phaseRef.current === 'confused' ||
      phaseRef.current === 'fall' ||
      phaseRef.current === 'reveal';

    // Lock the end point when the hand lets go so it drops from where he waved!
    if (!isReleased) {
      releasedHandRef.current = { x: hx, y: hy };
    }
    const endX = releasedHandRef.current ? releasedHandRef.current.x : hx;
    const endY = releasedHandRef.current ? releasedHandRef.current.y : hy;

    const span = Math.min(460, window.innerWidth * 0.42);
    const startX = Math.max(24, endX - span);
    const startY = endY + 12;
    const midX = (startX + endX) / 2;
    const sagY = Math.max(startY, endY) + 34;

    if (pathRef.current) {
      pathRef.current.setAttribute('d', `M ${startX} ${startY} Q ${midX} ${sagY}, ${endX} ${endY}`);
    }
    if (bannerRef.current) {
      bannerRef.current.style.left = `${startX}px`;
      bannerRef.current.style.top = `${startY - 4}px`;
      bannerRef.current.style.width = `${Math.max(180, endX - startX)}px`;
    }
  };

  const isSnapped =
    phase === 'wave' ||
    phase === 'confused' ||
    phase === 'fall' ||
    phase === 'reveal';
  const isFalling = phase === 'fall' || phase === 'reveal';
  const isRevealing = phase === 'reveal';

  return (
    <motion.div
      initial={{ y: '0%' }}
      animate={isRevealing ? { y: '-100%' } : { y: '0%' }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 bg-[#0a0807] overflow-hidden select-none border-b border-[#e5dcc5]/30 shadow-[0_24px_90px_rgba(229,220,197,0.15)]"
    >
      {/* Subtle warm grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 55% 45%, rgba(212,149,106,0.16), transparent 60%), linear-gradient(to right, rgba(229,220,197,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,220,197,0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      {/* Skip button */}
      <button
        onClick={() => onComplete?.()}
        className="absolute top-6 right-6 z-40 px-4 py-1.5 rounded-full border border-[#e5dcc5]/20 bg-white/5 hover:bg-white/15 text-xs font-mono text-[#e5dcc5]/80 hover:text-white transition-colors cursor-pointer"
      >
        Skip →
      </button>

      {/* Real 3D Three.js Canvas (no CSS blur filter for smooth 60fps) */}
      <motion.div
        className="absolute inset-0 z-10 will-change-transform"
        animate={isFalling ? { scale: 1.04 } : { scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeIn' }}
      >
        <Canvas
          camera={{ position: [0, 0.2, 7.0], fov: 42 }}
          dpr={[1, 1.5]}
          onCreated={() => setCanvasReady(true)}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
          <directionalLight position={[-5, 2, -2]} intensity={0.7} color="#e5dcc5" />
          <pointLight position={[2, -1, 3]} intensity={0.5} color="#4b6fa5" />
          <RobloxRig phaseRef={phaseRef} onHandScreenPos={handleHandScreenPos} />
        </Canvas>
      </motion.div>

      {/* Centered Black & White Radial Speed Streaks during backward warp */}
      <AnimatePresence>
        {isFalling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
          >
            {Array.from({ length: 18 }).map((_, i) => {
              const angle = i * 20;
              return (
                <div
                  key={angle}
                  style={{ transform: `rotate(${angle}deg)` }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ x: 20, scaleX: 0.4, opacity: 0 }}
                    animate={{ x: '55vw', scaleX: 2.2, opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: 0.42 + (i % 3) * 0.1,
                      delay: (i % 5) * 0.04,
                      repeat: Infinity,
                      ease: 'easeIn',
                    }}
                    className="w-28 h-[2px] rounded-full bg-gradient-to-r from-white via-neutral-300 to-transparent blur-[0.8px]"
                  />
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wave / Confused speech bubble */}
      <AnimatePresence>
        {phase === 'wave' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="pointer-events-none absolute top-[26%] right-[16%] sm:right-[22%] z-30"
          >
            <div className="px-4 py-2 rounded-2xl bg-white text-black font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(34,211,238,0.3)] flex items-center gap-1.5">
              <span>Hi!</span>
              <span>👋</span>
            </div>
          </motion.div>
        )}
        {phase === 'confused' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="pointer-events-none absolute top-[25%] right-[16%] sm:right-[22%] z-30"
          >
            <div className="px-4 py-2 rounded-2xl bg-white text-black font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(168,85,247,0.35)] flex items-center gap-1.5">
              <span>🤔</span>
              <span>Uh oh...?</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Thread SVG synced to his 3D hand */}
      <motion.svg
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
        animate={isSnapped ? { y: '85vh', opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.55, 0.055, 0.675, 0.19] }}
      >
        <defs>
          <linearGradient id="liveThreadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="55%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M 100 300 Q 250 330, 400 300"
          fill="none"
          stroke="url(#liveThreadGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Big PORTFOLIO Letters hanging from the live thread */}
      <div
        ref={bannerRef}
        className="pointer-events-none absolute z-20 flex items-start justify-between"
        style={{ left: '100px', top: '300px', width: '320px' }}
      >
        {LETTERS.map((char, idx) => {
          const fall = LETTER_FALL[idx];
          return (
            <motion.div
              key={idx}
              initial={{ y: 0, rotate: idx % 2 === 0 ? -3 : 3, opacity: 1 }}
              animate={
                isSnapped
                  ? {
                      y: '85vh',
                      x: fall.dx,
                      rotate: fall.rot,
                      scaleY: 1.25,
                      opacity: 0,
                    }
                  : { y: 0, rotate: idx % 2 === 0 ? -3 : 3, scaleY: 1, opacity: 1 }
              }
              transition={
                isSnapped
                  ? {
                      duration: fall.dur,
                      delay: fall.delay,
                      ease: [0.55, 0.055, 0.675, 0.19],
                    }
                  : { duration: 0.2 }
              }
              className="flex flex-col items-center"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee] mb-1.5" />
              <span
                className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-none"
                style={{
                  textShadow: '0 6px 24px rgba(34,211,238,0.35), 0 2px 6px rgba(0,0,0,0.85)',
                }}
              >
                {char}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RobloxLoader;
