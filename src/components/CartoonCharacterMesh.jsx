import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function createRobloxFaceTexture(mood = 'smile') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const skinGrad = ctx.createRadialGradient(256, 230, 40, 256, 256, 280);
  skinGrad.addColorStop(0, mood === 'scared' ? '#d99e7e' : '#dfa278');
  skinGrad.addColorStop(1, mood === 'scared' ? '#b87b5e' : '#c9865b');
  ctx.fillStyle = skinGrad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(130, 70, 40, 0.16)';
  ctx.beginPath();
  ctx.ellipse(256, 286, 14, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  if (mood === 'scared' || mood === 'effort') {
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.moveTo(418, 128);
    ctx.quadraticCurveTo(442, 175, 418, 192);
    ctx.quadraticCurveTo(394, 175, 418, 128);
    ctx.fill();
  }
  if (mood !== 'scared') {
    ctx.fillStyle = 'rgba(225, 110, 95, 0.18)';
    ctx.beginPath();
    ctx.ellipse(122, 296, 36, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(390, 296, 36, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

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
  } else if (mood === 'effort') {
    ctx.beginPath();
    ctx.moveTo(122, 144);
    ctx.lineTo(208, 170);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(390, 144);
    ctx.lineTo(304, 170);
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
  } else if (mood === 'effort') {
    drawEye(166, 226, 28, 20, 4, 2);
    drawEye(346, 226, 28, 20, 4, 2);
  } else if (mood === 'scared') {
    drawEye(166, 214, 38, 46, 0, -4, true);
    drawEye(346, 214, 38, 46, 0, -4, true);
  } else {
    drawEye(166, 224, 28, 30, 0, 0);
    drawEye(346, 224, 28, 30, 0, 0);
  }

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
  } else if (mood === 'effort') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(190, 336, 132, 40, 14);
    ctx.fill();
    ctx.strokeStyle = '#3a1d14';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(196, 356);
    ctx.lineTo(316, 356);
    ctx.lineWidth = 4;
    ctx.stroke();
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

function createRobloxShirtTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e5dcc5';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#4a2c1d';
  ctx.fillRect(108, 0, 40, 58);
  ctx.fillRect(72, 0, 112, 22);

  ctx.fillStyle = '#b91c1c';
  ctx.beginPath();
  ctx.arc(184, 72, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3b2417';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('POLO', 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const RobloxCharacterMesh = ({
  mood = 'smile',
  headRef,
  rightArmRef,
  leftArmRef,
  rightLegRef,
  leftLegRef,
  handTipRef,
  showLegs = true,
}) => {
  const smileTex = useMemo(() => createRobloxFaceTexture('smile'), []);
  const confusedTex = useMemo(() => createRobloxFaceTexture('confused'), []);
  const scaredTex = useMemo(() => createRobloxFaceTexture('scared'), []);
  const effortTex = useMemo(() => createRobloxFaceTexture('effort'), []);
  const shirtTex = useMemo(() => createRobloxShirtTexture(), []);

  const skinColor = '#d4956a';
  const sleeveColor = '#4a2c1d';
  const jeansColor = '#4b6fa5';
  const shoeColor = '#4a2c1d';
  const hairColor = '#1a1716';

  return (
    <group>
      {/* TORSO */}
      <RoundedBox args={[1.1, 1.25, 0.62]} radius={0.08} smoothness={4} position={[0, 0.4, 0]}>
        <meshStandardMaterial map={shirtTex} roughness={0.45} />
      </RoundedBox>

      {/* HEAD */}
      <group ref={headRef} position={[0, 1.42, 0]}>
        <RoundedBox args={[0.78, 0.78, 0.78]} radius={0.14} smoothness={4}>
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, 0.395]}>
          <planeGeometry args={[0.66, 0.66]} />
          <meshStandardMaterial
            map={
              mood === 'scared'
                ? scaredTex
                : mood === 'effort'
                  ? effortTex
                  : mood === 'confused'
                    ? confusedTex
                    : smileTex
            }
            roughness={0.4}
          />
        </mesh>
        <RoundedBox args={[0.84, 0.28, 0.84]} radius={0.1} position={[0, 0.35, -0.02]}>
          <meshStandardMaterial color={hairColor} roughness={0.7} />
        </RoundedBox>
        <mesh position={[-0.24, 0.42, 0.22]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color={hairColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.02, 0.45, 0.24]}>
          <sphereGeometry args={[0.19, 12, 12]} />
          <meshStandardMaterial color={hairColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.25, 0.41, 0.21]}>
          <sphereGeometry args={[0.17, 12, 12]} />
          <meshStandardMaterial color={hairColor} roughness={0.7} />
        </mesh>
        <RoundedBox args={[0.84, 0.46, 0.22]} radius={0.06} position={[0, 0.16, -0.34]}>
          <meshStandardMaterial color={hairColor} roughness={0.7} />
        </RoundedBox>
      </group>

      {/* RIGHT ARM */}
      <group ref={rightArmRef} position={[-0.78, 0.9, 0]}>
        <RoundedBox args={[0.42, 1.0, 0.44]} radius={0.08} position={[0, -0.45, 0]}>
          <meshStandardMaterial color={sleeveColor} roughness={0.5} />
        </RoundedBox>
        <RoundedBox ref={handTipRef} args={[0.36, 0.32, 0.36]} radius={0.1} position={[0, -1.02, 0]}>
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </RoundedBox>
      </group>

      {/* LEFT ARM */}
      <group ref={leftArmRef} position={[0.78, 0.9, 0]}>
        <RoundedBox args={[0.42, 1.0, 0.44]} radius={0.08} position={[0, -0.45, 0]}>
          <meshStandardMaterial color={sleeveColor} roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[0.36, 0.32, 0.36]} radius={0.1} position={[0, -1.02, 0]}>
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </RoundedBox>
      </group>

      {/* LEGS */}
      {showLegs && (
        <>
          <group ref={rightLegRef} position={[-0.28, -0.25, 0]}>
            <RoundedBox args={[0.48, 0.95, 0.5]} radius={0.07} position={[0, -0.48, 0]}>
              <meshStandardMaterial color={jeansColor} roughness={0.6} />
            </RoundedBox>
            <RoundedBox args={[0.5, 0.28, 0.58]} radius={0.06} position={[0, -1.04, 0.04]}>
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </RoundedBox>
            <RoundedBox args={[0.51, 0.1, 0.6]} radius={0.03} position={[0, -1.16, 0.04]}>
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </RoundedBox>
          </group>

          <group ref={leftLegRef} position={[0.28, -0.25, 0]}>
            <RoundedBox args={[0.48, 0.95, 0.5]} radius={0.07} position={[0, -0.48, 0]}>
              <meshStandardMaterial color={jeansColor} roughness={0.6} />
            </RoundedBox>
            <RoundedBox args={[0.5, 0.28, 0.58]} radius={0.06} position={[0, -1.04, 0.04]}>
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </RoundedBox>
            <RoundedBox args={[0.51, 0.1, 0.6]} radius={0.03} position={[0, -1.16, 0.04]}>
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </RoundedBox>
          </group>
        </>
      )}
    </group>
  );
};

export default RobloxCharacterMesh;
