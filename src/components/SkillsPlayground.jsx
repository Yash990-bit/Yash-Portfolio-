import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Matter from 'matter-js';
import SkillsCannonBuddy from './SkillsCannonBuddy';
import {
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiPython,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiFirebase,
  SiVite,
  SiExpress,
  SiVercel,
  SiNetlify,
  SiJupyter,
  SiGooglescholar,
  SiStreamlit,
  SiMysql,
  SiKaggle,
  SiHuggingface,
  SiLangchain,
  SiPandas,
  SiNumpy,
  SiOpentelemetry,
  SiScikitlearn,
  SiPytorch
} from 'react-icons/si';
import { FaProjectDiagram, FaChartBar } from 'react-icons/fa';

const skills = [
  { name: 'Hugging Face', color: '#FFD21E', icon: SiHuggingface },
  { name: 'LangChain', color: '#2DD4BF', icon: SiLangchain },
  { name: 'LangGraph', color: '#22D3EE', icon: FaProjectDiagram },
  { name: 'ML', color: '#F7931E', icon: SiScikitlearn },
  { name: 'DL', color: '#EE4C2C', icon: SiPytorch },
  { name: 'Pandas', color: '#A78BFA', icon: SiPandas },
  { name: 'NumPy', color: '#4DABCF', icon: SiNumpy },
  { name: 'Matplotlib', color: '#38BDF8', icon: FaChartBar },
  { name: 'OpenTelemetry', color: '#F5A800', icon: SiOpentelemetry },
  { name: 'React', color: '#61DAFB', icon: SiReact },
  { name: 'Tailwind', color: '#38BDF8', icon: SiTailwindcss },
  { name: 'Node.js', color: '#339933', icon: SiNodedotjs },
  { name: 'Express', color: '#fff', icon: SiExpress },
  { name: 'JS', color: '#F7DF1E', icon: SiJavascript },
  { name: 'TS', color: '#3178C6', icon: SiTypescript },
  { name: 'HTML5', color: '#E34F26', icon: SiHtml5 },
  { name: 'CSS3', color: '#1572B6', icon: SiCss3 },
  { name: 'Python', color: '#3776AB', icon: SiPython },
  { name: 'Jupyter', color: '#F37626', icon: SiJupyter },
  { name: 'Colab', color: '#F9AB00', icon: SiGooglescholar },
  { name: 'Streamlit', color: '#FF4B4B', icon: SiStreamlit },
  { name: 'Kaggle', color: '#20BEFF', icon: SiKaggle },
  { name: 'MongoDB', color: '#47A248', icon: SiMongodb },
  { name: 'MySQL', color: '#4479A1', icon: SiMysql },
  { name: 'Git', color: '#F05032', icon: SiGit },
  { name: 'GitHub', color: '#fff', icon: SiGithub },
  { name: 'Firebase', color: '#FFCA28', icon: SiFirebase },
  { name: 'Vercel', color: '#fff', icon: SiVercel },
  { name: 'Netlify', color: '#00C7B7', icon: SiNetlify },
  { name: 'Figma', color: '#F24E1E', icon: SiFigma },
  { name: 'Vite', color: '#646CFF', icon: SiVite }
];

const SkillsPlayground = () => {
  const sceneRef = useRef(null);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);
  const itemsRef = useRef([]);
  const kickCooldownRef = useRef(new Map());
  const kickTimerRef = useRef(null);
  const superTimersRef = useRef([]);
  const resizeHandlerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [buddyAction, setBuddyAction] = useState('idle'); // 'idle' | 'kick-left' | 'kick-right' | 'push-up' | 'super-jump' | 'super-fall' | 'super-land'
  const [superBurstKey, setSuperBurstKey] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );

    if (sceneRef.current) observer.observe(sceneRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const container = sceneRef.current;
    if (!container) return;

    const setupPhysics = () => {
      const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (width === 0 || height === 0) return false;

      // 1. Setup Engine
      const engine = Engine.create();
      engineRef.current = engine;
      const world = engine.world;
      world.gravity.y = 0.8; // Slowed down from 1.2

      // 2. Create Boundaries
      const wallOptions = { isStatic: true, render: { visible: false } };
      const ground = Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions);
      const leftWall = Bodies.rectangle(-50, height / 2, 100, height, wallOptions);
      const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height, wallOptions);
      Composite.add(world, [ground, leftWall, rightWall]);

      // 3. Create Bodies
      const size = 108;
      const bodies = skills.map((_, i) => {
        const body = Bodies.rectangle(
          Math.random() * (width - size) + size / 2,
          -Math.random() * 1500 - 200, // Spawn high up
          size,
          size,
          {
            chamfer: { radius: 15 },
            restitution: 0.6,
            friction: 0.1,
            frictionAir: 0.03 // Increased from 0.01 for slower/smoother fall
          }
        );

        // Add subtle initial velocity and spin
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 3,
          y: Math.random() * 3
        });
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.1);

        return body;
      });
      bodiesRef.current = bodies;
      Composite.add(world, bodies);

      // 4. Mouse
      const mouse = Mouse.create(container);
      const mouseConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.2,
          damping: 0.1,
          render: { visible: false }
        }
      });
      Composite.add(world, mouseConstraint);

      // Prevent scrolling while interacting
      mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

      // 5. Runner
      const runner = Runner.create();
      Runner.run(runner, engine);

      // 6. Sync Loop + Roblox Skill Pusher/Bouncer collision check
      let animationFrameId;
      const sync = () => {
        const now = performance.now();
        const curW = container.clientWidth;
        const curH = container.clientHeight;
        const buddyX = curW / 2;
        const buddyY = curH - 72;

        bodies.forEach((body, i) => {
          const dom = itemsRef.current[i];
          if (dom) {
            const { x, y } = body.position;
            dom.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${body.angle}rad)`;
          }

          // When a skill block falls/rolls near Roblox at the bottom-center, kick/bounce it back up!
          const dx = body.position.x - buddyX;
          const dy = body.position.y - buddyY;
          if (Math.abs(dx) < 92 && dy > -65 && dy < 70 && body.velocity.y > -3) {
            const lastKick = kickCooldownRef.current.get(i) || 0;
            if (now - lastKick > 380) {
              kickCooldownRef.current.set(i, now);
              const dirX = dx === 0 ? (Math.random() > 0.5 ? 1 : -1) : Math.sign(dx);
              Matter.Body.setVelocity(body, {
                x: dirX * (4.5 + Math.random() * 5.5),
                y: -(13.5 + Math.random() * 6.5),
              });
              Matter.Body.setAngularVelocity(body, dirX * (0.14 + Math.random() * 0.14));

              const nextAct = Math.abs(dx) < 28 ? 'push-up' : dx < 0 ? 'kick-left' : 'kick-right';
              setBuddyAction(nextAct);
              if (kickTimerRef.current) clearTimeout(kickTimerRef.current);
              kickTimerRef.current = setTimeout(() => setBuddyAction('idle'), 320);
            }
          }
        });
        animationFrameId = requestAnimationFrame(sync);
      };
      sync();

      // 7. Cleanup & Resize handlers
      const handleResize = () => {
        const newW = container.clientWidth;
        const newH = container.clientHeight;
        Matter.Body.setPosition(ground, { x: newW / 2, y: newH + 50 });
        Matter.Body.setPosition(leftWall, { x: -50, y: newH / 2 });
        Matter.Body.setPosition(rightWall, { x: newW + 50, y: newH / 2 });
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        Runner.stop(runner);
        Engine.clear(engine);
        Composite.clear(world, false);
      };
    };

    let cleanupFn = setupPhysics();
    if (!cleanupFn) {
      const interval = setInterval(() => {
        cleanupFn = setupPhysics();
        if (cleanupFn) clearInterval(interval);
      }, 100);
      return () => {
        clearInterval(interval);
        if (cleanupFn) cleanupFn();
      };
    }

    return cleanupFn;
  }, [inView]);

  const handleSuperKick = () => {
    if (buddyAction === 'super-jump' || buddyAction === 'super-fall' || buddyAction === 'super-land') return;

    superTimersRef.current.forEach(clearTimeout);
    superTimersRef.current = [];
    if (kickTimerRef.current) clearTimeout(kickTimerRef.current);

    // 1. Leap up high
    setBuddyAction('super-jump');

    // 2. Slam back down
    const tFall = setTimeout(() => {
      setBuddyAction('super-fall');
    }, 380);

    // 3. Land on floor -> BLAST all blocks + shockwave!
    const tLand = setTimeout(() => {
      setBuddyAction('super-land');
      setSuperBurstKey((k) => k + 1);

      const container = sceneRef.current;
      const bodies = bodiesRef.current;
      if (container && bodies.length > 0) {
        const cx = container.clientWidth / 2;
        const cy = container.clientHeight - 70;
        bodies.forEach((body) => {
          const dx = body.position.x - cx;
          const dy = body.position.y - cy;
          const dist = Math.max(40, Math.hypot(dx, dy));
          const power = Math.max(12, 28 - dist * 0.022);
          Matter.Body.setVelocity(body, {
            x: (dx / dist) * power + (Math.random() - 0.5) * 8,
            y: -Math.abs(power * 1.05) - Math.random() * 8,
          });
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.35);
        });
      }
    }, 680);

    // 4. Return to idle
    const tIdle = setTimeout(() => {
      setBuddyAction('idle');
    }, 1080);

    superTimersRef.current = [tFall, tLand, tIdle];
  };

  return (
    <section className="py-24 bg-transparent text-white relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
        <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">
          04 — Technical Skills
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
          Stack &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Proficiency</span>
        </h2>
        <p className="text-white/45 mt-4 max-w-xl mx-auto text-sm">
          Drag, throw, and explore technical expertise
        </p>
      </div>

      <div className="relative">
        <div
          ref={sceneRef}
          className="relative w-full h-[600px] bg-black/50 border-y border-white/5 cursor-grab active:cursor-grabbing overflow-hidden"
        >
          {/* Super Kick Shockwave Ring */}
          <AnimatePresence>
            {superBurstKey > 0 && (
              <motion.div
                key={superBurstKey}
                initial={{ scale: 0.25, opacity: 0.95 }}
                animate={{ scale: 4.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-28 h-14 rounded-full border-2 border-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.85)]"
              />
            )}
          </AnimatePresence>

          {/* Skill Pusher / Bouncer Roblox: leaps up on click, then blasts all blocks when landing back down */}
          <motion.button
            type="button"
            onClick={handleSuperKick}
            onMouseDown={(e) => e.stopPropagation()}
            animate={
              buddyAction === 'super-jump'
                ? { y: -175, scale: 1.04 }
                : buddyAction === 'super-fall'
                  ? { y: 0, scale: 1 }
                  : buddyAction === 'super-land'
                    ? { y: 6, scale: 1.08 }
                    : { y: 0, scale: 1 }
            }
            transition={
              buddyAction === 'super-jump'
                ? { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                : buddyAction === 'super-fall'
                  ? { duration: 0.28, ease: [0.55, 0, 1, 0.45] }
                  : { duration: 0.16, ease: 'easeOut' }
            }
            className="absolute bottom-1 left-1/2 -translate-x-1/2 z-30 cursor-pointer pointer-events-auto focus:outline-none"
          >
            <SkillsCannonBuddy action={buddyAction === 'super-fall' ? 'super-jump' : buddyAction} />
          </motion.button>
        {skills.map((skill, i) => (
          <div
            key={i}
            ref={el => itemsRef.current[i] = el}
            className="absolute top-0 left-0 w-[108px] h-[108px] flex flex-col items-center justify-center p-3 rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 pointer-events-none select-none transition-shadow duration-300 text-center"
            style={{ boxShadow: `0 4px 12px ${skill.color}20` }}
          >
            <skill.icon className="text-3xl mb-2" style={{ color: skill.color }} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/75 leading-tight">{skill.name}</span>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsPlayground;
