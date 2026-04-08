"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Users } from "lucide-react";

export default function InvestorLandingPage() {
    return (
        <div className="min-h-screen bg-light-gray text-navy selection:bg-mint selection:text-navy">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">R</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight text-navy">ReVenture</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider hidden sm:block">Investor Portal</span>
                        <Link href="/investor/login" className="text-sm font-semibold hover:text-navy/80 px-4 py-2">
                            Log In
                        </Link>
                        <Link
                            href="/investor/apply"
                            className="bg-navy text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-navy-hover transition-all shadow-lg shadow-navy/20"
                        >
                            Request Access
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-24 pb-16">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 lg:py-28">
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint/20 text-navy/80 text-xs font-bold uppercase tracking-wide mb-6">
                                <span className="w-2 h-2 rounded-full bg-electric-green animate-pulse"></span>
                                For Accredited Investors & VCs
                            </div>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-navy mb-6">
                                Discover early-stage startups that <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy to-electric-green">survived through collaboration.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-navy/70 max-w-2xl leading-relaxed mb-10">
                                ReVenture curates verified founders, real problems, and collaboration-driven startups — without the pitch noise.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/investor/apply"
                                    className="inline-flex items-center justify-center gap-2 bg-navy text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-navy-hover transition-all shadow-xl shadow-navy/20 group"
                                >
                                    Request Investor Access
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/investor/insights"
                                    className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-navy text-base font-semibold px-8 py-4 rounded-full hover:bg-gray-50 transition-all"
                                >
                                    Explore Public Insights
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Introduction Section */}
                <section className="bg-white py-24 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-navy mb-6">Why Collaboration-Based Startups Are Stronger</h2>
                                <div className="space-y-6 text-navy/80">
                                    <p className="leading-relaxed">
                                        Most startups fail in isolation. ReVenture startups survive by sharing resources, validating problems together, and building unified solutions.
                                    </p>
                                    <p className="leading-relaxed">
                                        We track "Collaborative Equity"—a metric that proves a founder's ability to execute, pivot, and work within an ecosystem. You don't just see a pitch deck; you see resilience in action.
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {/* Metrics Placeholders */}
                                <div className="p-6 rounded-2xl bg-light-gray border border-gray-100 flex flex-col items-start gap-3">
                                    <Users className="w-8 h-8 text-navy/60" />
                                    <div>
                                        <div className="text-3xl font-bold text-navy">120+</div>
                                        <div className="text-sm text-navy/60 font-medium">Verified Startups</div>
                                    </div>
                                </div>
                                <div className="p-6 rounded-2xl bg-navy text-white flex flex-col items-start gap-3 shadow-xl shadow-navy/10 transform md:translate-y-8">
                                    <ShieldCheck className="w-8 h-8 text-mint" />
                                    <div>
                                        <div className="text-3xl font-bold">85%</div>
                                        <div className="text-sm text-white/80 font-medium">Survival Rate</div>
                                    </div>
                                </div>
                                <div className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-start gap-3 shadow-lg transform md:-translate-y-4">
                                    <BarChart3 className="w-8 h-8 text-electric-green" />
                                    <div>
                                        <div className="text-3xl font-bold text-navy">12</div>
                                        <div className="text-sm text-navy/60 font-medium">Active Sectors</div>
                                    </div>
                                </div>
                                <div className="p-6 rounded-2xl bg-light-gray border border-gray-100 flex flex-col items-center justify-center text-center gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-navy/40">Powered by ReVenture</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-24 max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold text-navy mb-16">How Investor Access Works</h2>
                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-gray-200 via-mint to-gray-200 -z-10"></div>

                        {[
                            { title: "Apply", desc: "Submit your investor credentials for review.", icon: "1" },
                            { title: "Verified", desc: "Our team vets every profile to ensure ecosystem quality.", icon: "2" },
                            { title: "Explore", desc: "Access verified deal flow and collaboration signals.", icon: "3" }
                        ].map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-4 bg-light-gray/50 md:bg-transparent p-6 rounded-2xl md:p-0">
                                <div className="w-12 h-12 rounded-full bus-emerald-100 bg-white border-4 border-light-gray shadow-sm flex items-center justify-center text-lg font-bold text-navy">
                                    {step.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-navy mb-2">{step.title}</h3>
                                    <p className="text-sm text-navy/60 max-w-[250px] mx-auto">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer CTA */}
                <section className="py-20 bg-navy text-white text-center px-6">
                    <h2 className="text-3xl font-bold mb-6">Ready to see what’s real?</h2>
                    <p className="text-white/60 mb-8 max-w-xl mx-auto">Join the exclusive network of investors backing the next generation of collaborative founders.</p>
                    <Link
                        href="/investor/apply"
                        className="inline-flex items-center justify-center gap-2 bg-mint text-navy text-base font-bold px-8 py-3.5 rounded-full hover:bg-electric-green transition-all"
                    >
                        Request Access
                    </Link>
                </section>
            </main>

            {/* Simple Footer */}
            <footer className="bg-white py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-navy/40">
                    <div>&copy; {new Date().getFullYear()} ReVenture Inc.</div>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-navy">Privacy Policy</Link>
                        <Link href="#" className="hover:text-navy">Terms of Service</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
