import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedBackground from './AnimatedBackground';
import ProfileSection from './ProfileSection';
import ProjectsSection from './ProjectsSection';
import OpenSourceSection from './OpenSourceSection';
import SkillsPlayground from './SkillsPlayground';
import ContactSection from './ContactSection';
import { ScrollProgress } from './magicui/ScrollProgress';
import { AnimatedShinyText } from './magicui/AnimatedShinyText';
import { ShimmerButton } from './magicui/ShimmerButton';
import { Dock, DockIcon } from './magicui/Dock';
import { BlurFade } from './magicui/BlurFade';
import RobloxHeroBuddy from './RobloxHeroBuddy';
import { SiGithub, SiLinkedin, SiLeetcode, SiCodeforces } from 'react-icons/si';

const ROLES = [
    "AI/ML Engineer",
    "Agentic Systems Builder",
    "Open Source Contributor",
    "Backend & AI Infra Engineer",
];

const FOCUS_AREAS = [
    "Generative AI",
    "Agentic Systems",
    "Machine Learning",
    "Open Source",
];

const HomePage = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(120);

    useEffect(() => {
        let pauseTimer;
        const handleTyping = () => {
            const i = loopNum % ROLES.length;
            const fullText = ROLES[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 50 : 120);

            if (!isDeleting && text === fullText) {
                pauseTimer = setTimeout(() => setIsDeleting(true), 1800);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum((prev) => prev + 1);
                setTypingSpeed(400);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => {
            clearTimeout(timer);
            if (pauseTimer) clearTimeout(pauseTimer);
        };
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <div className="min-h-screen bg-transparent text-white selection:bg-cyan-500/30 selection:text-white relative font-sans overflow-x-hidden">
            <ScrollProgress />
            <AnimatedBackground />

            <nav className="fixed top-0 w-full z-50 px-6 md:px-10 py-4 flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-white/5">
                <div
                    className="text-xl font-bold tracking-tight cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <span className="text-cyan-400">Yash</span>{' '}
                    <span className="text-purple-500">Raghubanshi</span>
                </div>

                <div className="hidden lg:flex space-x-8 text-[11px] font-semibold text-white/60 uppercase tracking-widest">
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#open-source" className="hover:text-white transition-colors">Open Source</a>
                    <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>

                <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#1a1a1e] border border-white/10 py-2 px-5 rounded-2xl flex items-center gap-3 group hover:bg-[#25252b] hover:border-cyan-400/40 transition-all cursor-pointer"
                >
                    <div className="w-6 h-6 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-400 font-bold group-hover:scale-110 transition-transform">
                        <span className="rotate-[-45deg] leading-none">→</span>
                    </div>
                    <span className="text-[13px] font-bold text-gray-200">Let&apos;s Talk</span>
                </button>
            </nav>

            <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-10 z-10 pt-24 pb-16">
                <div className="relative max-w-7xl w-full mx-auto grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8 text-center lg:text-left">
                        <BlurFade delay={0.05} inView={false}>
                            <div className="mb-6 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
                                <AnimatedShinyText className="inline-flex items-center gap-2 text-xs md:text-sm font-medium">
                                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                                    <span>AI Engineer · Open Source Contributor · CS &amp; AI Undergraduate</span>
                                </AnimatedShinyText>
                            </div>
                        </BlurFade>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[0.92] mb-6"
                        >
                            Yash Raghubanshi
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="text-base sm:text-xl md:text-2xl text-white/75 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                        >
                            Building intelligent systems at the intersection of{' '}
                            <span className="text-cyan-400 font-medium">AI</span>,{' '}
                            <span className="text-white font-medium">software engineering</span>, and{' '}
                            <span className="text-purple-400 font-medium">open source</span>.
                        </motion.p>

                        <motion.h2
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.25 }}
                            className="text-xl md:text-3xl text-white/90 font-medium tracking-tight mt-5 h-[40px]"
                        >
                            <span className="text-cyan-400">{text}</span>
                            <span className="w-0.5 h-6 md:h-8 bg-cyan-400 ml-1.5 inline-block animate-pulse align-middle" />
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.35 }}
                            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-7"
                        >
                            {FOCUS_AREAS.map((area) => (
                                <span
                                    key={area}
                                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-white/75 backdrop-blur-sm"
                                >
                                    {area}
                                </span>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.45 }}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-9"
                        >
                            <ShimmerButton
                                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                                shimmerColor="#22d3ee"
                                background="rgba(255, 255, 255, 0.96)"
                                className="px-10 py-3.5 text-sm font-bold uppercase tracking-wider !text-black shadow-[0_10px_40px_rgba(34,211,238,0.18)]"
                            >
                                View Featured Work
                            </ShimmerButton>
                            <a
                                href="/resume.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/[0.03] px-10 py-3.5 rounded-full font-bold hover:bg-white/10 transition-all text-sm uppercase tracking-wider backdrop-blur-sm ring-1 ring-white/20 hover:ring-cyan-400/50 flex items-center justify-center cursor-pointer"
                            >
                                My Resume
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.55 }}
                            className="flex items-center justify-center lg:justify-start mt-9"
                        >
                            <Dock iconSize={42} iconMagnification={58} iconDistance={120} className="mx-0">
                                <DockIcon className="bg-white/5 hover:bg-white/15 border border-white/10">
                                    <a
                                        href="https://github.com/Yash990-bit"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub"
                                        title="GitHub"
                                        className="flex h-full w-full items-center justify-center text-white/75 hover:text-white transition-colors"
                                    >
                                        <SiGithub className="text-lg" />
                                    </a>
                                </DockIcon>
                                <DockIcon className="bg-white/5 hover:bg-cyan-500/20 border border-white/10">
                                    <a
                                        href="https://www.linkedin.com/in/yash-raghubanshi-ba9ba630b/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        title="LinkedIn"
                                        className="flex h-full w-full items-center justify-center text-white/75 hover:text-cyan-300 transition-colors"
                                    >
                                        <SiLinkedin className="text-lg" />
                                    </a>
                                </DockIcon>
                                <DockIcon className="bg-white/5 hover:bg-orange-500/20 border border-white/10">
                                    <a
                                        href="https://leetcode.com/u/yash_ragh_08/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LeetCode"
                                        title="LeetCode"
                                        className="flex h-full w-full items-center justify-center text-white/75 hover:text-orange-400 transition-colors"
                                    >
                                        <SiLeetcode className="text-lg" />
                                    </a>
                                </DockIcon>
                                <DockIcon className="bg-white/5 hover:bg-purple-500/20 border border-white/10">
                                    <a
                                        href="https://codeforces.com/profile/yash_900"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Codeforces"
                                        title="Codeforces"
                                        className="flex h-full w-full items-center justify-center text-white/75 hover:text-purple-300 transition-colors"
                                    >
                                        <SiCodeforces className="text-lg" />
                                    </a>
                                </DockIcon>
                            </Dock>
                        </motion.div>
                    </div>

                    {/* Interactive 3D Roblox Character in Hero */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                        className="lg:col-span-4 flex flex-col items-center justify-center"
                    >
                        <RobloxHeroBuddy />
                        <span className="text-[11px] font-mono text-white/35 mt-1">
                            Hover to wave
                        </span>
                    </motion.div>
                </div>

                <button
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-12 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                    aria-label="Scroll to About"
                >
                    <div className="w-[22px] h-[36px] border-2 border-white/30 rounded-full flex justify-center p-1.5 backdrop-blur-sm">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-scroll-dot" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-white font-bold">Scroll</span>
                </button>
            </section>

            <section id="about">
                <ProfileSection />
            </section>

            <section id="projects">
                <ProjectsSection />
            </section>

            <section id="open-source">
                <OpenSourceSection />
            </section>

            <section id="skills">
                <SkillsPlayground />
            </section>

            <ContactSection />
        </div>
    );
};

export default HomePage;
