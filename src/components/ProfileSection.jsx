import React, { useRef, useState } from 'react';
import yashImage from '../assets/yash.png';
import {
    SiPython,
    SiTypescript,
    SiReact,
    SiFastapi,
    SiPostgresql,
    SiDocker,
    SiOpentelemetry,
    SiLangchain,
    SiGithub,
    SiLeetcode,
    SiCodeforces,
    SiHackerrank,
} from "react-icons/si";
import { motion, AnimatePresence } from 'framer-motion';
import { MagicCard } from './magicui/MagicCard';
import { BorderBeam } from './magicui/BorderBeam';
import { NumberTicker } from './magicui/NumberTicker';
import AboutCardPeeker from './AboutCardPeeker';
import SectionRobloxCompanion from './SectionRobloxCompanion';

const ORBIT_SKILLS = [
    { icon: SiPython, name: 'Python', color: '#3776AB' },
    { icon: SiFastapi, name: 'FastAPI', color: '#009688' },
    { icon: SiLangchain, name: 'LangChain / LangGraph', color: '#22d3ee' },
    { icon: SiReact, name: 'React', color: '#61DAFB' },
    { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
    { icon: SiDocker, name: 'Docker', color: '#2496ED' },
    { icon: SiOpentelemetry, name: 'OpenTelemetry', color: '#F5A800' },
];

const EDUCATION = [
    {
        years: '2024–2028',
        title: 'B.Tech, Computer Science & Artificial Intelligence',
        institution: 'Newton School of Technology, Rishihood University',
        tag: 'Third Year · Class of 2028',
    },
    {
        years: '2022–2023',
        title: 'Higher Secondary',
        institution: 'DD Model School',
        tag: 'Science & Mathematics',
    },
    {
        years: '2020–2021',
        title: 'Secondary School',
        institution: 'Sunbeam School',
        tag: 'Foundation',
    },
];

const RECOGNITION = [
    {
        years: '2026',
        title: 'OSCI 2026 Contributor',
        institution: 'Open Source Contributor · Next.js & Web Ecosystem',
        tag: 'Program Selection',
    },
    {
        years: '2026',
        title: 'HPAIR 2026 Delegate',
        institution: 'Harvard Project for Asian and International Relations',
        tag: 'Delegate',
    },
    {
        years: '2025–2026',
        title: 'Research Consultant at WorldQuant BRAIN',
        institution: 'WorldQuant BRAIN – Gold Level · AMR Alpha (Sharpe 2.39, Fitness 1.11, Turnover 0.58 — research-platform metrics)',
        tag: 'Quantitative Research',
    },
    {
        years: '2025',
        title: 'DTU Sports Fest – Cricket Silver Medal & BOSM Team',
        institution: 'Inter-University Athletics',
        tag: 'Athletics',
    },
];

const ProfileSection = () => {
    const [activeTab, setActiveTab] = useState('recognition');
    const [hoverCard, setHoverCard] = useState(null); // 'about' | 'recognition' | 'cp' | null
    const recCardRef = useRef(null);

    const currentData = activeTab === 'education' ? EDUCATION : RECOGNITION;
    const companionMode =
        hoverCard === 'cp'
            ? 'cp'
            : activeTab === 'education'
                ? 'education'
                : hoverCard === 'recognition'
                    ? 'recognition'
                    : 'idle';

    return (
        <section className="py-24 px-4 md:px-8 relative z-30 bg-transparent">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">
                        01 — About Me
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold text-white">
                        Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Beyond Prototypes</span>
                    </h2>
                </div>

                {/* Top Grid: Orbit Avatar + About Narrative */}
                <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">

                    {/* Orbiting Tech Stack + Avatar */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="lg:col-span-5 flex items-center justify-center"
                    >
                        <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">
                            <div className="absolute inset-[15%] rounded-full border border-dashed border-white/10" />
                            <div className="absolute inset-[5%] rounded-full border border-dashed border-white/10" />

                            <div className="absolute inset-0 animate-spin-slow">
                                {ORBIT_SKILLS.map((skill, index) => {
                                    const Icon = skill.icon;
                                    const angle = (index / ORBIT_SKILLS.length) * 2 * Math.PI;
                                    const radius = 152;
                                    const x = 50 + (radius * Math.cos(angle)) / 4;
                                    const y = 50 + (radius * Math.sin(angle)) / 4;

                                    return (
                                        <div
                                            key={skill.name}
                                            className="absolute w-10 h-10 rounded-full flex items-center justify-center bg-[#1a1a1e] border border-white/10 shadow-lg hover:scale-110 transition-transform cursor-pointer animate-counter-spin"
                                            style={{
                                                top: `${y}%`,
                                                left: `${x}%`,
                                                transform: 'translate(-50%, -50%)',
                                                boxShadow: `0 0 14px ${skill.color}40`,
                                            }}
                                            title={skill.name}
                                        >
                                            <Icon size={20} color={skill.color} />
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="relative">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="w-[130px] h-[130px] md:w-[165px] md:h-[165px] rounded-full border-2 border-cyan-400 animate-ripple" />
                                </div>

                                <div className="relative w-[130px] h-[130px] md:w-[165px] md:h-[165px] rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-[3px]">
                                    <div className="w-full h-full rounded-full bg-[#0b0b0e] flex items-center justify-center overflow-hidden">
                                        <img
                                            src={yashImage}
                                            alt="Yash Raghubanshi"
                                            className="w-[105%] h-[105%] object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* About Narrative Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        onMouseEnter={() => setHoverCard('about')}
                        onMouseLeave={() => setHoverCard(null)}
                        className="lg:col-span-7 relative"
                    >
                        <AboutCardPeeker isHovered={hoverCard === 'about'} />
                        <MagicCard gradientColor="#22d3ee" gradientFrom="#22d3ee" gradientTo="#a855f7" className="relative z-10">
                            <BorderBeam size={160} duration={9} colorFrom="#22d3ee" colorTo="#a855f7" />
                            <div className="p-7 md:p-9 space-y-5">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                                        India · Newton School of Technology, Rishihood University
                                    </span>
                                </div>

                                <p className="text-white/85 text-base md:text-lg leading-relaxed">
                                    I&apos;m <strong className="text-white">Yash Raghubanshi</strong>, a third-year Computer Science and Artificial Intelligence undergraduate at Newton School of Technology, Rishihood University (Class of 2028).
                                </p>
                                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                                    I build practical AI systems, with a focus on Generative AI, LLM applications, agentic workflows, retrieval-augmented generation, machine learning, and backend engineering. My work spans production-oriented AI applications, evaluation infrastructure, data-driven ML systems, and open-source software.
                                </p>
                                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                                    I actively contribute to projects across the <span className="text-cyan-300 font-medium">Jupyter</span> and <span className="text-purple-300 font-medium">OpenTelemetry</span> ecosystems, working on real engineering problems involving reliability, testing, developer experience, and system instrumentation. I&apos;m focused on building AI systems that are measurable, reliable, and ready for real-world workloads.
                                </p>

                                <div className="pt-2 border-t border-white/10">
                                    <p className="text-[11px] uppercase tracking-widest text-white/40 mb-2.5 font-semibold">
                                        Target Roles
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "AI/ML Engineer Intern",
                                            "Generative AI Engineer",
                                            "Agentic AI / LLM Engineer",
                                            "Applied ML Engineer",
                                            "AI Infrastructure Engineer",
                                            "SWE – AI Systems",
                                        ].map((role) => (
                                            <span
                                                key={role}
                                                className="px-2.5 py-1 rounded-md text-xs bg-white/[0.04] border border-white/10 text-white/75"
                                            >
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </MagicCard>
                    </motion.div>
                </div>

                {/* Bottom Grid: Recognition & Education + Competitive Programming */}
                <div className="grid lg:grid-cols-12 gap-8">

                    {/* 06 — Experience & Recognition */}
                    <motion.div
                        ref={recCardRef}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        onMouseEnter={() => setHoverCard('recognition')}
                        onMouseLeave={() => setHoverCard(null)}
                        className="lg:col-span-7 relative"
                    >
                        <div className="pointer-events-none absolute -top-[88px] left-8 z-30 hidden sm:block">
                            <SectionRobloxCompanion stateMode={companionMode} cardRef={recCardRef} />
                        </div>
                        <MagicCard gradientColor="#a855f7" gradientFrom="#a855f7" gradientTo="#22d3ee">
                            <div className="p-6 md:p-8">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
                                    <div>
                                        <p className="text-[11px] uppercase tracking-[0.2em] text-purple-400 font-bold mb-1">
                                            06 — Experience &amp; Recognition
                                        </p>
                                        <h3 className="text-xl font-bold text-white">Programs, Honors &amp; Education</h3>
                                    </div>
                                    <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/10">
                                        <button
                                            onClick={() => setActiveTab('recognition')}
                                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                                activeTab === 'recognition'
                                                    ? 'bg-purple-500 text-white'
                                                    : 'text-white/60 hover:text-white'
                                            }`}
                                        >
                                            Recognition
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('education')}
                                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                                activeTab === 'education'
                                                    ? 'bg-cyan-500 text-black'
                                                    : 'text-white/60 hover:text-white'
                                            }`}
                                        >
                                            Education
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    <AnimatePresence mode="wait">
                                        {currentData.map((item, index) => (
                                            <motion.div
                                                key={`${activeTab}-${index}`}
                                                initial={{ opacity: 0, x: -24 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 24 }}
                                                transition={{ duration: 0.35, delay: index * 0.08 }}
                                                className="relative flex gap-4 items-start group"
                                            >
                                                <div className="flex flex-col items-center">
                                                    <div
                                                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm ${
                                                            activeTab === 'education'
                                                                ? 'bg-cyan-500/15 border border-cyan-500/50'
                                                                : 'bg-purple-500/15 border border-purple-500/50'
                                                        }`}
                                                    >
                                                        {activeTab === 'education' ? '🎓' : '🏆'}
                                                    </div>
                                                    {index < currentData.length - 1 && (
                                                        <div className="w-0.5 h-10 bg-white/10 mt-1.5" />
                                                    )}
                                                </div>

                                                <div className="pt-0.5">
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <span
                                                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                                                activeTab === 'education'
                                                                    ? 'bg-cyan-500/20 text-cyan-300'
                                                                    : 'bg-purple-500/20 text-purple-300'
                                                            }`}
                                                        >
                                                            {item.years}
                                                        </span>
                                                        <span className="text-white/45 text-xs">• {item.tag}</span>
                                                    </div>
                                                    <h4 className="font-bold text-white text-sm md:text-base group-hover:text-cyan-300 transition-colors">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-white/55 text-xs md:text-sm mt-0.5">{item.institution}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </MagicCard>
                    </motion.div>

                    {/* 07 — Competitive Programming & Profiles */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        onMouseEnter={() => setHoverCard('cp')}
                        onMouseLeave={() => setHoverCard(null)}
                        className="lg:col-span-5 space-y-6"
                    >
                        <MagicCard gradientColor="#22d3ee" gradientFrom="#22d3ee" gradientTo="#f97316" className="relative">
                            <BorderBeam size={120} duration={8} colorFrom="#22d3ee" colorTo="#f97316" />
                            <div className="p-6 md:p-7">
                                <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-1">
                                    07 — Competitive Programming
                                </p>
                                <h3 className="text-xl font-bold text-white mb-5">Problem Solving Profiles</h3>

                                <div className="space-y-3.5">
                                    <a
                                        href="https://leetcode.com/u/yash_ragh_08/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-orange-400/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <SiLeetcode className="text-2xl text-orange-400" />
                                            <div>
                                                <div className="font-semibold text-white group-hover:text-orange-300 transition-colors">
                                                    LeetCode
                                                </div>
                                                <div className="text-xs text-white/45">@yash_ragh_08</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-orange-400">
                                                <NumberTicker value={170} />+
                                            </div>
                                            <div className="text-[10px] text-white/40 uppercase">Problems (snapshot)</div>
                                        </div>
                                    </a>

                                    <a
                                        href="https://codeforces.com/profile/yash_900"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <SiCodeforces className="text-2xl text-cyan-400" />
                                            <div>
                                                <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                                                    Codeforces
                                                </div>
                                                <div className="text-xs text-white/45">@yash_900</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-cyan-400">
                                                <NumberTicker value={900} />+
                                            </div>
                                            <div className="text-[10px] text-white/40 uppercase">Rating (snapshot)</div>
                                        </div>
                                    </a>

                                    <a
                                        href="https://www.hackerrank.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-green-400/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <SiHackerrank className="text-2xl text-green-400" />
                                            <div>
                                                <div className="font-semibold text-white group-hover:text-green-300 transition-colors">
                                                    HackerRank
                                                </div>
                                                <div className="text-xs text-white/45">Python &amp; SQL Practice</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-bold text-green-400">5★ Python · 4★ SQL</div>
                                            <div className="text-[10px] text-white/40 uppercase">Badges (snapshot)</div>
                                        </div>
                                    </a>

                                    <a
                                        href="https://github.com/Yash990-bit"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-400/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <SiGithub className="text-2xl text-white" />
                                            <div>
                                                <div className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                                                    GitHub
                                                </div>
                                                <div className="text-xs text-white/45">@Yash990-bit</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-purple-400">
                                                <NumberTicker value={88} />
                                            </div>
                                            <div className="text-[10px] text-white/40 uppercase">Public Repos (snapshot)</div>
                                        </div>
                                    </a>
                                </div>

                                <p className="text-[11px] text-white/35 mt-4 leading-relaxed">
                                    Note: Displayed counts are previously reported profile snapshots; visit linked profiles for live figures.
                                </p>
                            </div>
                        </MagicCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProfileSection;
