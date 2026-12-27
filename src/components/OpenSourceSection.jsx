import React, { useEffect, useRef, useState } from 'react';
import { SiJupyter, SiOpentelemetry, SiGithub } from 'react-icons/si';
import { FaExternalLinkAlt, FaCodeBranch } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { MagicCard } from './magicui/MagicCard';
import { BorderBeam } from './magicui/BorderBeam';
import { BlurFade } from './magicui/BlurFade';
import OpenSourceStageBuddy from './OpenSourceStageBuddy';

const ECOSYSTEMS = [
    {
        name: 'JupyterLab Ecosystem',
        subtitle: 'Python · TypeScript · Developer Tooling',
        icon: SiJupyter,
        accent: 'text-orange-400',
        gradient: '#f97316',
        repos: [
            'JupyterLab',
            'Jupyter Notebook',
            'Jupyter AI',
            'Jupyter Builder',
            'Jupyter ESLint plugin',
        ],
        work: [
            'File browser and document management fixes',
            'Table of Contents and notebook behavior improvements',
            'Extension management & Jupyter AI completion behavior',
            'Build tooling and package validation',
        ],
        links: [
            {
                label: 'JupyterLab PRs',
                href: 'https://github.com/jupyterlab/jupyterlab/pulls?q=is:pr+author:Yash990-bit',
            },
            {
                label: 'Jupyter AI PRs',
                href: 'https://github.com/jupyterlab/jupyter-ai/pulls?q=is:pr+author:Yash990-bit',
            },
        ],
    },
    {
        name: 'OpenTelemetry',
        subtitle: 'Observability · Instrumentation · SDK Engineering',
        icon: SiOpentelemetry,
        accent: 'text-[#7db3f5]',
        gradient: '#4b6fa5',
        repos: [
            'OpenTelemetry Android',
            'OpenTelemetry Zig',
        ],
        work: [
            'Android instrumentation and lifecycle fixes',
            'Span attributes and propagator behavior',
            'Metrics SDK improvements',
            'Profiling signal exploration & memory profiling SDK infrastructure',
        ],
        links: [
            {
                label: 'Android PRs',
                href: 'https://github.com/open-telemetry/opentelemetry-android/pulls?q=is:pr+author:Yash990-bit',
            },
            {
                label: 'Zig PRs',
                href: 'https://github.com/open-telemetry/opentelemetry-zig/pulls?q=is:pr+author:Yash990-bit',
            },
        ],
    },
];

const HIGHLIGHTS = [
    {
        name: 'Jupyter Chat',
        description: 'Jupyter AI / chat extension contributions.',
        href: 'https://github.com/jupyterlab/jupyter-chat',
    },
    {
        name: 'SpanTruth',
        description: 'Open-source AI observability ecosystem.',
        href: 'https://github.com/Yash990-bit/spantruth',
    },
    {
        name: 'Honed Skills',
        description: 'Skills and engineering learning workflows.',
        href: 'https://github.com/Yash990-bit/honed-skills',
    },
    {
        name: 'NST Open Source Tracker',
        description: 'Public contributor record across JupyterLab & OpenTelemetry.',
        href: 'https://os.nstsdc.org/contributors/Yash990-bit?org=jupyterlab&period=all',
    },
];

const ECO_WORD = 'Ecosystem '.split('');
const CONTRIB_WORD = 'Contributions'.split('');

const OpenSourceSection = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const h2Ref = useRef(null);
    const buddyWrapRef = useRef(null);
    const canvasWrapRef = useRef(null);
    const [arrived, setArrived] = useState(false);
    const [stage, setStage] = useState('wave'); // 'wave' -> 'pull' -> 'hop' -> 'sit'
    const [pullDist, setPullDist] = useState(420);
    const [sitOffset, setSitOffset] = useState({ x: 420, y: 118 });

    useEffect(() => {
        const updateDist = () => {
            const halfW = h2Ref.current ? h2Ref.current.offsetWidth / 2 : Math.min(340, window.innerWidth * 0.34);
            setPullDist(Math.round(halfW + 145));
        };
        updateDist();
        window.addEventListener('resize', updateDist);
        return () => window.removeEventListener('resize', updateDist);
    }, []);

    useEffect(() => {
        const el = headingRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setArrived(true);
                } else if (entry.boundingClientRect.top > window.innerHeight) {
                    setArrived(false);
                }
            },
            { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!arrived) {
            setStage('wave');
            return;
        }
        setStage('wave');
        const tPull = setTimeout(() => {
            if (h2Ref.current) {
                setPullDist(Math.round(h2Ref.current.offsetWidth / 2 + 145));
            }
            setStage('pull');
        }, 1400);

        const tHop = setTimeout(() => {
            const otelEl = document.getElementById('opentelemetry-card');
            const canvasEl = canvasWrapRef.current;
            if (otelEl && canvasEl) {
                const otelRect = otelEl.getBoundingClientRect();
                const canvasRect = canvasEl.getBoundingClientRect();
                const targetCenterX = otelRect.right - 88;
                const targetHipY = otelRect.top + 6;
                const currentCenterX = canvasRect.left + canvasRect.width / 2;
                const currentHipY = canvasRect.top + canvasRect.height * 0.74;
                const currentPullX = h2Ref.current ? Math.round(h2Ref.current.offsetWidth / 2 + 145) : pullDist;
                setSitOffset({
                    x: currentPullX + (targetCenterX - currentCenterX),
                    y: targetHipY - currentHipY,
                });
            }
            setStage('hop');
        }, 6500);

        const tSit = setTimeout(() => setStage('sit'), 7150);
        return () => {
            clearTimeout(tPull);
            clearTimeout(tHop);
            clearTimeout(tSit);
        };
    }, [arrived]);

    return (
        <section ref={sectionRef} className="py-24 px-4 md:px-8 relative z-20 bg-transparent overflow-x-clip">
            <div className="max-w-7xl mx-auto relative">
                <div ref={headingRef} className="text-center mb-16 relative">
                    <p className="text-xs font-bold tracking-[0.25em] text-[#d4956a] uppercase mb-3">
                        03 — Open Source
                    </p>

                    {/* Center Hi! Wave -> Slow Thread Pull from Left to Center -> Hop & Sit on OpenTelemetry Card */}
                    <div className="relative flex items-center justify-center min-h-[120px]">
                        {/* Heading pulled from -pullDist to 0 (center) during pull/hop/sit */}
                        <motion.div
                            initial={{ x: -pullDist, opacity: 0 }}
                            animate={
                                !arrived || stage === 'wave'
                                    ? { x: -pullDist, opacity: 0 }
                                    : { x: 0, opacity: 1 }
                            }
                            transition={{
                                x: { duration: 5.0, ease: 'linear' },
                                opacity: { duration: 0.25, ease: 'easeOut' },
                            }}
                            className="relative inline-flex items-center"
                        >
                            <h2
                                ref={h2Ref}
                                className="text-2xl sm:text-4xl md:text-6xl font-bold text-white flex flex-nowrap justify-center items-baseline whitespace-nowrap"
                            >
                                <span className="inline-flex">
                                    {ECO_WORD.map((ch, i) => (
                                        <motion.span
                                            key={`eco-${i}`}
                                            animate={
                                                stage === 'pull'
                                                    ? {
                                                        y: (i % 2 === 0 ? -1 : 1) * (7 + (i % 3) * 4),
                                                        rotate: (i % 2 === 0 ? -1 : 1) * (5 + (i % 4) * 2),
                                                    }
                                                    : {
                                                        y: (i % 2 === 0 ? -3 : 3),
                                                        rotate: (i % 2 === 0 ? -2 : 2),
                                                    }
                                            }
                                            transition={{ duration: 0.45, ease: 'easeOut' }}
                                            className="inline-block"
                                        >
                                            {ch === ' ' ? '\u00A0' : ch}
                                        </motion.span>
                                    ))}
                                </span>
                                <span className="inline-flex text-[#e5dcc5]">
                                    {CONTRIB_WORD.map((ch, i) => (
                                        <motion.span
                                            key={`con-${i}`}
                                            animate={
                                                stage === 'pull'
                                                    ? {
                                                        y: (i % 2 === 0 ? 1 : -1) * (7 + (i % 3) * 4),
                                                        rotate: (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 2),
                                                    }
                                                    : {
                                                        y: (i % 2 === 0 ? 3 : -3),
                                                        rotate: (i % 2 === 0 ? 2 : -2),
                                                    }
                                            }
                                            transition={{ duration: 0.45, ease: 'easeOut' }}
                                            className="inline-block"
                                        >
                                            {ch}
                                        </motion.span>
                                    ))}
                                </span>
                            </h2>

                            {/* Curved SVG Thread anchored directly to the right edge of "Contributions" -> Roblox's hands */}
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-1 pointer-events-none">
                                <motion.svg
                                    viewBox="0 0 124 44"
                                    animate={{ opacity: stage === 'pull' ? 1 : 0, scaleX: stage === 'pull' ? 1 : 0 }}
                                    transition={{ duration: 0.25 }}
                                    style={{ transformOrigin: 'left center' }}
                                    className="w-[124px] h-11 overflow-visible"
                                >
                                    <defs>
                                        <linearGradient id="os-thread-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#d4956a" />
                                            <stop offset="50%" stopColor="#e5dcc5" />
                                            <stop offset="100%" stopColor="#4b6fa5" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M 0 22 Q 62 36, 122 29"
                                        fill="none"
                                        stroke="url(#os-thread-grad)"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        style={{ filter: 'drop-shadow(0 0 8px rgba(34, 211, 238, 0.85))' }}
                                    />
                                    <circle cx="0" cy="22" r="3.5" fill="#fb923c" />
                                </motion.svg>
                            </div>
                        </motion.div>

                        {/* Roblox Character: starts in center waving "Hi!", then pulls thread right by +pullDist, then hops onto OpenTelemetry card */}
                        <motion.div
                            ref={buddyWrapRef}
                            initial={{ x: 0, y: 0 }}
                            animate={
                                !arrived || stage === 'wave'
                                    ? { x: 0, y: 0 }
                                    : stage === 'pull'
                                        ? { x: pullDist, y: 0 }
                                        : stage === 'hop'
                                            ? { x: (pullDist + sitOffset.x) * 0.5, y: sitOffset.y * 0.4 - 28 }
                                            : { x: sitOffset.x, y: sitOffset.y }
                            }
                            transition={
                                stage === 'pull'
                                    ? { duration: 5.0, ease: 'linear' }
                                    : { duration: 0.65, ease: 'easeOut' }
                            }
                            className="flex items-center absolute z-30 pointer-events-none"
                        >
                            {/* "Hi!" Speech Bubble during wave */}
                            {stage === 'wave' && arrived && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6, scale: 0.85 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute -top-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-black text-xs font-extrabold tracking-wide shadow-[0_6px_20px_rgba(34,211,238,0.45)] whitespace-nowrap"
                                >
                                    Hi!
                                </motion.div>
                            )}

                            <div ref={canvasWrapRef} className="shrink-0">
                                <OpenSourceStageBuddy stage={stage} />
                            </div>
                        </motion.div>
                    </div>
                    <p className="mt-4 text-white/55 max-w-2xl mx-auto text-base md:text-lg">
                        Contributing to real-world developer tooling, testing, reliability, and observability SDKs across Jupyter and OpenTelemetry.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 mb-10">
                    {ECOSYSTEMS.map((eco, idx) => {
                        const Icon = eco.icon;
                        return (
                            <BlurFade key={eco.name} delay={idx * 0.1}>
                                <div id={eco.name === 'OpenTelemetry' ? 'opentelemetry-card' : undefined} className="h-full">
                                <MagicCard gradientColor={eco.gradient} gradientFrom={eco.gradient} gradientTo="#a855f7" className="relative h-full">
                                    <BorderBeam size={150} duration={9} delay={idx * 2} colorFrom={eco.gradient} colorTo="#a855f7" />
                                    <div className="p-7 md:p-8 flex flex-col justify-between h-full space-y-6">
                                        <div className="space-y-5">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex items-center gap-3.5">
                                                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                                                        <Icon className={`text-2xl ${eco.accent}`} />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-2xl font-bold text-white">{eco.name}</h3>
                                                        <p className="text-xs text-white/50 mt-0.5">{eco.subtitle}</p>
                                                    </div>
                                                </div>
                                                <FaCodeBranch className="text-white/25 text-lg mt-1" />
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                {eco.repos.map((repo) => (
                                                    <span
                                                        key={repo}
                                                        className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-white/80"
                                                    >
                                                        {repo}
                                                    </span>
                                                ))}
                                            </div>

                                            <ul className="space-y-2.5 text-sm text-white/70">
                                                {eco.work.map((item) => (
                                                    <li key={item} className="flex items-start gap-2.5">
                                                        <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${eco.accent.replace('text-', 'bg-')}`} />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                                            {eco.links.map((link) => (
                                                <a
                                                    key={link.label}
                                                    href={link.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white transition-all"
                                                >
                                                    <SiGithub />
                                                    <span>{link.label}</span>
                                                    <FaExternalLinkAlt className="text-[10px] text-white/50" />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </MagicCard>
                                </div>
                            </BlurFade>
                        );
                    })}
                </div>

                {/* Other Contribution Highlights */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {HIGHLIGHTS.map((item, idx) => (
                        <BlurFade key={item.name} delay={0.15 + idx * 0.05}>
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block h-full"
                            >
                                <MagicCard gradientColor="#22d3ee" className="h-full">
                                    <div className="p-5 flex flex-col justify-between h-full">
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <h4 className="font-bold text-white text-sm">{item.name}</h4>
                                                <FaExternalLinkAlt className="text-[11px] text-white/40" />
                                            </div>
                                            <p className="text-xs text-white/60 leading-relaxed">{item.description}</p>
                                        </div>
                                    </div>
                                </MagicCard>
                            </a>
                        </BlurFade>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OpenSourceSection;
