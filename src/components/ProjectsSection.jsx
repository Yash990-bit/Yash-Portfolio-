import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { BorderBeam } from './magicui/BorderBeam';
import { MagicCard } from './magicui/MagicCard';

const projects = [
    {
        id: "expertdesk-ai",
        number: "01",
        title: "ExpertDesk AI",
        subtitle: "Agentic Motor Insurance Claims Decision-Support System",
        category: "Agentic AI / Hybrid RAG",
        description:
            "Automates document understanding and motor insurance claim analysis using multi-step agentic workflows, hybrid dense + BM25 retrieval with Reciprocal Rank Fusion (RRF), conflict detection across submitted documents, and human-in-the-loop review with role-based access.",
        image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
        features: [
            "Agentic workflows for multi-step claim assessment & document understanding",
            "Hybrid retrieval (Dense + BM25) with Reciprocal Rank Fusion (RRF)",
            "Cross-document conflict detection with human-in-the-loop & RBAC",
            "Decision-support architecture — not an automatic approval/rejection engine",
        ],
        metrics: [
            { label: "FastAPI Endpoints", value: "42" },
            { label: "Hybrid MRR", value: "1.000" },
            { label: "Dense MRR", value: "0.905" },
            { label: "Hybrid Hit@5", value: "100%" },
            { label: "Conflict Detection", value: "10/10" },
            { label: "Backend Tests", value: "45" },
        ],
        metricNote: "Project-reported evaluation results (not independently audited production benchmarks).",
        techStack: [
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "LangGraph",
            "Docling",
            "Qdrant",
            "BM25 + RRF",
            "PostgreSQL",
        ],
        githubLink: "https://github.com/Yash990-bit/expert_desk-ai",
        liveLink: null,
        color: "purple",
    },
    {
        id: "energicore",
        number: "02",
        title: "EnergiCore",
        subtitle: "Intelligent Electricity Forecasting & Observability Platform",
        category: "Time-Series ML / Observability",
        description:
            "End-to-end electricity demand forecasting platform combining traditional gradient boosting (LightGBM) with time-series foundation models (TimesFM 2.5), containerized services, and full OpenTelemetry + Prometheus + Grafana observability.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        features: [
            "Electricity demand forecasting combining LightGBM and TimesFM 2.5",
            "Modular forecasting pipeline engineering & containerized FastAPI service",
            "End-to-end monitoring with OpenTelemetry, Prometheus, and Grafana",
            "Comprehensive automated test suite with 88% coverage",
        ],
        metrics: [
            { label: "Tests", value: "139" },
            { label: "Test Coverage", value: "88%" },
            { label: "API Port", value: "8001" },
            { label: "Models", value: "LightGBM + TimesFM 2.5" },
        ],
        metricNote: "Project-reported metrics; not validated on live 600 MW facility telemetry.",
        techStack: [
            "Python",
            "LightGBM",
            "TimesFM 2.5",
            "Docker",
            "OpenTelemetry",
            "Prometheus",
            "Grafana",
        ],
        githubLink: "https://github.com/Yash990-bit/energicore",
        liveLink: null,
        color: "cyan",
    },
    {
        id: "newssnap-ai",
        number: "03",
        title: "NewsSnap AI",
        subtitle: "AI-Powered Personalized News Intelligence Platform",
        category: "Generative AI / Data Pipeline",
        description:
            "Personalized news intelligence pipeline that automates scraping, article clustering, duplicate detection, and multilingual translation using LangGraph workflows, Groq LLMs, PostgreSQL, and Redis caching.",
        image:
            "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop",
        features: [
            "Automated news scraping, clustering, and duplicate detection",
            "Multilingual translation and LLM-powered content processing via Groq",
            "Stateful LangGraph orchestration for personalized news feeds",
            "PostgreSQL persistence paired with Redis-based caching",
        ],
        metrics: [],
        metricNote: null,
        techStack: [
            "FastAPI",
            "LangGraph",
            "Groq LLMs",
            "PostgreSQL",
            "Redis",
            "Python",
        ],
        githubLink: "https://github.com/Yash990-bit",
        liveLink: null,
        color: "orange",
    },
];

const THEME_MAP = {
    purple: {
        badge: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
        text: 'text-purple-400',
        button: 'bg-purple-500 hover:bg-purple-400 text-white',
        glow: 'from-purple-500/30 to-cyan-500/20',
        dot: 'bg-purple-500',
    },
    cyan: {
        badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
        text: 'text-cyan-400',
        button: 'bg-cyan-400 hover:bg-cyan-300 text-black',
        glow: 'from-cyan-500/30 to-purple-500/20',
        dot: 'bg-cyan-400',
    },
    orange: {
        badge: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
        text: 'text-orange-400',
        button: 'bg-orange-400 hover:bg-orange-300 text-black',
        glow: 'from-orange-500/30 to-purple-500/20',
        dot: 'bg-orange-400',
    },
    green: {
        badge: 'border-green-500/30 bg-green-500/10 text-green-300',
        text: 'text-green-400',
        button: 'bg-green-400 hover:bg-green-300 text-black',
        glow: 'from-green-500/30 to-cyan-500/20',
        dot: 'bg-green-400',
    },
};

const ProjectsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextProject = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
    const prevProject = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

    const currentProject = projects[currentIndex];
    const theme = THEME_MAP[currentProject.color] || THEME_MAP.cyan;

    return (
        <section className="py-24 bg-transparent relative z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">
                        02 — Featured Projects
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold text-white">
                        Measurable <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">AI Systems</span>
                    </h2>
                    <p className="mt-4 text-white/55 max-w-2xl mx-auto text-base md:text-lg">
                        Production-oriented AI applications, hybrid retrieval pipelines, and time-series forecasting.
                    </p>
                </div>

                {/* Quick Project Selector Tabs */}
                <div className="flex flex-wrap justify-center gap-2.5 mb-12">
                    {projects.map((proj, idx) => (
                        <button
                            key={proj.id}
                            onClick={() => setCurrentIndex(idx)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                                idx === currentIndex
                                    ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                    : 'bg-white/[0.03] text-white/60 border-white/10 hover:text-white hover:border-white/30'
                            }`}
                        >
                            {proj.number}. {proj.title}
                        </button>
                    ))}
                </div>

                <div className="relative min-h-[540px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentProject.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.35 }}
                            className="grid lg:grid-cols-12 gap-10 items-start"
                        >
                            {/* LEFT: Visual + Engineering Metrics */}
                            <div className="lg:col-span-6 space-y-6">
                                <div className="relative group">
                                    <div className={`absolute -inset-3 bg-gradient-to-r ${theme.glow} rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
                                    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#111113] aspect-video shadow-2xl">
                                        <BorderBeam size={180} duration={7} colorFrom="#22d3ee" colorTo="#a855f7" />
                                        <img
                                            src={currentProject.image}
                                            alt={currentProject.title}
                                            className="w-full h-full object-cover object-center"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                        <div className="absolute top-4 left-4 bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-1 rounded-full text-xs font-mono text-cyan-300">
                                            Project {currentProject.number}
                                        </div>

                                        <button
                                            onClick={prevProject}
                                            aria-label="Previous project"
                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-black/80 transition-all z-20"
                                        >
                                            <FaChevronLeft />
                                        </button>
                                        <button
                                            onClick={nextProject}
                                            aria-label="Next project"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-black/80 transition-all z-20"
                                        >
                                            <FaChevronRight />
                                        </button>
                                    </div>
                                </div>

                                {currentProject.metrics.length > 0 && (
                                    <MagicCard gradientColor="#22d3ee" gradientFrom="#22d3ee" gradientTo="#a855f7">
                                        <div className="p-5">
                                            <div className="text-[11px] uppercase tracking-widest text-white/45 font-bold mb-3">
                                                Engineering Metrics
                                            </div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                {currentProject.metrics.map((m) => (
                                                    <div
                                                        key={m.label}
                                                        className="p-3 rounded-xl bg-white/[0.03] border border-white/10"
                                                    >
                                                        <div className={`text-base md:text-lg font-bold ${theme.text}`}>
                                                            {m.value}
                                                        </div>
                                                        <div className="text-[11px] text-white/50 mt-0.5">{m.label}</div>
                                                    </div>
                                                ))}
                                            </div>
                                            {currentProject.metricNote && (
                                                <p className="text-[11px] text-white/40 mt-3 italic">
                                                    {currentProject.metricNote}
                                                </p>
                                            )}
                                        </div>
                                    </MagicCard>
                                )}
                            </div>

                            {/* RIGHT: Details */}
                            <div className="lg:col-span-6 space-y-6">
                                <div>
                                    <span className={`inline-block px-3.5 py-1.5 rounded-full border ${theme.badge} text-xs font-bold tracking-wider uppercase mb-3`}>
                                        {currentProject.category}
                                    </span>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                        {currentProject.title}
                                    </h3>
                                    <p className={`text-sm md:text-base font-medium mt-1 ${theme.text}`}>
                                        {currentProject.subtitle}
                                    </p>
                                    <p className="text-white/70 leading-relaxed text-sm md:text-base mt-4">
                                        {currentProject.description}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">
                                        Key Engineering Highlights
                                    </h4>
                                    <div className="space-y-2.5">
                                        {currentProject.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-start gap-3 text-white/80">
                                                <FaCheckCircle className={`shrink-0 mt-1 ${theme.text}`} />
                                                <span className="text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">
                                        Tech Stack
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {currentProject.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 hover:border-white/30 transition-colors"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 pt-2">
                                    <a
                                        href={currentProject.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex-1 min-w-[160px] ${theme.button} font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02]`}
                                    >
                                        <FaGithub size={18} /> View on GitHub
                                    </a>
                                    {currentProject.liveLink && (
                                        <a
                                            href={currentProject.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 min-w-[160px] bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                                        >
                                            <FaExternalLinkAlt size={14} /> Live Preview
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Pagination Dots */}
                <div className="flex flex-col items-center justify-center mt-14 gap-3">
                    <div className="flex gap-2">
                        {projects.map((proj, idx) => (
                            <button
                                key={proj.id}
                                onClick={() => setCurrentIndex(idx)}
                                aria-label={`Select ${proj.title}`}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    idx === currentIndex
                                        ? `w-12 ${THEME_MAP[proj.color]?.dot || 'bg-cyan-400'}`
                                        : 'w-2 bg-white/20 hover:bg-white/40'
                                }`}
                            />
                        ))}
                    </div>
                    <div className="font-mono text-white/40 text-xs tracking-widest">
                        0{currentIndex + 1} <span className="text-white/20">/</span> 0{projects.length}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
