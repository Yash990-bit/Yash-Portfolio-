import React from 'react';
import { SiJupyter, SiOpentelemetry, SiGithub } from 'react-icons/si';
import { FaExternalLinkAlt, FaCodeBranch } from 'react-icons/fa';
import { MagicCard } from './magicui/MagicCard';
import { BorderBeam } from './magicui/BorderBeam';
import { BlurFade } from './magicui/BlurFade';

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
        accent: 'text-cyan-400',
        gradient: '#22d3ee',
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

const OpenSourceSection = () => {
    return (
        <section className="py-24 px-4 md:px-8 relative z-20 bg-transparent">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">
                        03 — Open Source
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold text-white">
                        Ecosystem <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-cyan-400 to-purple-500">Contributions</span>
                    </h2>
                    <p className="mt-4 text-white/55 max-w-2xl mx-auto text-base md:text-lg">
                        Contributing to real-world developer tooling, testing, reliability, and observability SDKs across Jupyter and OpenTelemetry.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 mb-10">
                    {ECOSYSTEMS.map((eco, idx) => {
                        const Icon = eco.icon;
                        return (
                            <BlurFade key={eco.name} delay={idx * 0.1}>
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
