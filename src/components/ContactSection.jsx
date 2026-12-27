import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BorderBeam } from './magicui/BorderBeam';
import { ShimmerButton } from './magicui/ShimmerButton';
import ContactMailBuddy from './ContactMailBuddy';
import StaggeredHeading from './StaggeredHeading';

const ContactSection = () => {
    const sectionRef = useRef(null);
    const buddyFlightRef = useRef(null);
    const flightRafRef = useRef(null);
    const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
    const [mailStage, setMailStage] = useState('idle'); // 'idle' | 'ride' | 'gone'
    const mailTimersRef = useRef([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
    });

    useEffect(() => {
        return () => {
            mailTimersRef.current.forEach(clearTimeout);
            if (flightRafRef.current) cancelAnimationFrame(flightRafRef.current);
        };
    }, []);

    const triggerMailCarrier = () => {
        if (mailStage === 'ride') return;
        mailTimersRef.current.forEach(clearTimeout);
        mailTimersRef.current = [];
        setMailStage('ride');

        // Ultra-smooth continuous trigonometric loop around Contact, then seamless upward exit
        const duration = 4800;
        const start = performance.now();
        const w = Math.min(window.innerWidth * 0.72, 920);

        const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            // Smooth cosine ease-in-out
            const u = 0.5 - 0.5 * Math.cos(p * Math.PI);

            // Parametric full loop starting at exact (0, 0) + smoothstep upward exit after 72%
            const theta = u * Math.PI * 2;
            let x = (1 - Math.cos(theta)) * (w * 0.48);
            let y = Math.sin(theta) * 150 - (1 - Math.cos(theta)) * 120;

            if (p > 0.72) {
                const exitP = (p - 0.72) / 0.28;
                const exitEase = exitP * exitP * (3 - 2 * exitP);
                x += exitEase * 260;
                y -= exitEase * 420;
            }

            const scale = p > 0.78 ? 1 - ((p - 0.78) / 0.22) * 0.35 : 1;
            const opacity = p > 0.85 ? Math.max(0, 1 - (p - 0.85) / 0.15) : 1;

            if (buddyFlightRef.current) {
                buddyFlightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
                buddyFlightRef.current.style.opacity = String(opacity);
            }

            if (p < 1) {
                flightRafRef.current = requestAnimationFrame(step);
            } else {
                if (buddyFlightRef.current) {
                    buddyFlightRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
                    buddyFlightRef.current.style.opacity = '1';
                }
                setMailStage('idle');
            }
        };

        flightRafRef.current = requestAnimationFrame(step);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('sending');
        triggerMailCarrier();

        // Web3Forms API Endpoint
        // Note: You should replace 'YOUR_ACCESS_KEY_HERE' with your actual Web3Forms Access Key
        const accessKey = "f95a47a1-3f38-4fd5-881e-3973d26befea";

        const data = {
            ...formData,
            access_key: accessKey,
            from_name: "Portfolio Contact Form",
            subject: `New Message from ${formData.name}: ${formData.subject}`
        };

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            if (result.success) {
                setFormStatus('success');
                setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                setTimeout(() => setFormStatus('idle'), 5000);
            } else {
                setFormStatus('error');
                setTimeout(() => setFormStatus('idle'), 5000);
            }
        } catch (error) {
            console.error("Form submission error:", error);
            setFormStatus('error');
            setTimeout(() => setFormStatus('idle'), 5000);
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="min-h-screen w-full relative flex items-center justify-center overflow-x-clip py-20 bg-transparent">

            <div className="container mx-auto px-4 z-10 w-full max-w-5xl relative">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <p className="text-xs font-bold tracking-[0.25em] text-[#d4956a] uppercase mb-3">
                        05 — Contact
                    </p>
                    <StaggeredHeading
                        primary="Let's build something "
                        accent="reliable together."
                        className="text-4xl md:text-6xl font-bold text-white leading-tight"
                    />
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs font-semibold">
                        <a href="https://github.com/Yash990-bit" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/75 hover:text-white hover:border-white/30 transition-all">
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/yash-raghubanshi-ba9ba630b/" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/75 hover:text-cyan-300 hover:border-cyan-400/40 transition-all">
                            LinkedIn
                        </a>
                        <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/75 hover:text-purple-300 hover:border-purple-400/40 transition-all">
                            Resume
                        </a>
                    </div>
                </motion.div>

                {/* Glass Form (Roblox pre-warmed behind card until Submit, then rides Mail Carrier out in a smooth loop!) */}
                <div className="relative">
                    <div
                        className={`pointer-events-none absolute left-8 bottom-8 ${
                            mailStage === 'ride' ? 'z-40 opacity-100' : 'z-0 opacity-0'
                        }`}
                    >
                        <div
                            ref={buddyFlightRef}
                            className="pointer-events-none relative will-change-transform"
                        >
                            {mailStage === 'ride' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-black text-xs font-extrabold shadow-[0_6px_20px_rgba(34,211,238,0.5)] whitespace-nowrap"
                                >
                                    Bye!
                                </motion.div>
                            )}
                            <ContactMailBuddy stage={mailStage} />
                        </div>
                    </div>

                <motion.form
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                staggerChildren: 0.1,
                                delayChildren: 0.2
                            }
                        }
                    }}
                    onSubmit={handleSubmit}
                    className="relative z-10 w-full space-y-6 glass p-8 rounded-3xl shadow-2xl overflow-hidden"
                >
                    <BorderBeam size={200} duration={10} colorFrom="#22d3ee" colorTo="#a855f7" />
                    {/* Top Row: 3 Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Dropdown */}
                        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="relative group">
                            <select
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full bg-[#0d1117]/90 border border-white/10 rounded-xl px-4 py-4 text-white/85 focus:text-white focus:border-cyan-500/50 focus:outline-none appearance-none cursor-pointer transition-all backdrop-blur-sm"
                            >
                                <option value="General Inquiry" className="bg-[#0d1117] text-white">General Inquiry</option>
                                <option value="Internship / Role Opportunity" className="bg-[#0d1117] text-white">Internship / Role Opportunity</option>
                                <option value="AI / ML Project Collaboration" className="bg-[#0d1117] text-white">AI / ML Project Collaboration</option>
                                <option value="Open Source" className="bg-[#0d1117] text-white">Open Source</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </motion.div>

                        {/* Name Input */}
                        <motion.input
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-gray-500 focus:border-cyan-500/50 focus:outline-none transition-all backdrop-blur-sm"
                        />

                        {/* Email Input */}
                        <motion.input
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                            type="email"
                            name="email"
                            placeholder="Your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-gray-500 focus:border-cyan-500/50 focus:outline-none transition-all backdrop-blur-sm"
                        />
                    </div>

                    {/* Message Area */}
                    <motion.textarea
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                        rows="6"
                        name="message"
                        placeholder="Your message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-gray-500 focus:border-cyan-500/50 focus:outline-none transition-all backdrop-blur-sm resize-none"
                    ></motion.textarea>

                    {/* Privacy Checkbox */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="privacy"
                            required
                            className="w-5 h-5 rounded border border-white/20 bg-[#111] text-accent-cyan focus:ring-offset-0 focus:ring-0 checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="privacy" className="text-gray-400 text-sm cursor-pointer select-none hover:text-white transition-colors">
                            I agree to the Privacy Policy
                        </label>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                        {formStatus === 'success' || formStatus === 'error' ? (
                            <button
                                type="submit"
                                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                                    formStatus === 'success'
                                        ? 'bg-gradient-to-r from-[#e5dcc5] to-[#d4956a] text-[#1a120d] shadow-[0_0_24px_rgba(229,220,197,0.3)]'
                                        : 'bg-red-500/90 text-white'
                                }`}
                            >
                                {formStatus === 'success' ? 'Message Sent Successfully!' : 'Error Sending Message'}
                            </button>
                        ) : (
                            <ShimmerButton
                                type="submit"
                                disabled={formStatus === 'sending'}
                                shimmerColor="#22d3ee"
                                borderRadius="0.75rem"
                                background="rgba(255, 255, 255, 0.96)"
                                className="w-full py-4 font-bold !text-black disabled:opacity-50 disabled:cursor-wait"
                            >
                                {formStatus === 'sending' ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </span>
                                ) : (
                                    'Submit'
                                )}
                            </ShimmerButton>
                        )}
                    </motion.div>

                </motion.form>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;
