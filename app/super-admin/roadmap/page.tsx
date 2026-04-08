"use client";

import { motion } from "framer-motion";
import { ClipboardList, Star, FastForward, Snowflake, Archive, Plus, Share2, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const roadmapItems = [
    { id: 1, quarter: "Q1 2026", title: "Institutional Liquidity Bridge", status: "Accelerated", priority: "Critical", desc: "Enable large-scale secondary transactions for verified institutional nodes." },
    { id: 2, quarter: "Q1 2026", title: "Predictive Success Modeling", status: "Active", priority: "High", desc: "AI-driven matching based on historical collaboration success ratios." },
    { id: 3, quarter: "Q2 2026", title: "Global Compliance Nodes", status: "Scheduled", priority: "Medium", desc: "Automated regional regulatory filing for cross-border investments." },
    { id: 4, quarter: "Q3 2026", title: "Ecosystem-wide Tokenization", status: "Frozen", priority: "Low", desc: "Exploration of equity tokenization for early-stage startups." },
];

export default function StrategicRoadmap() {
    return (
        <div className="space-y-10">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Roadmap & Vision</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Define the platform's long-term trajectory and govern feature lifecycle.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Share2 className="w-4 h-4" />
                        Announce Changes
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        New Initiative
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Vision Statement */}
                <div className="lg:col-span-3">
                    <div className="bg-zinc-900/10 border border-zinc-800/50 p-10 rounded-3xl relative overflow-hidden group">
                        <div className="relative z-10 max-w-4xl">
                            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.4em] mb-6">Current Platform Vision</h3>
                            <h4 className="text-4xl font-bold text-white tracking-tighter leading-[1.1] mb-8 italic">
                                "To build the world's most trusted, non-bypassable tissue for high-integrity startup collaboration and capital velocity."
                            </h4>
                            <div className="flex gap-4">
                                <button className="px-6 py-3 bg-white text-black rounded-xl text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                                    Update Vision Statement
                                </button>
                                <button className="px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-xl text-xs font-bold hover:text-white transition-all uppercase tracking-widest">
                                    Strategic Alignment Audit
                                </button>
                            </div>
                        </div>
                        <div className="absolute top-1/2 right-20 -translate-y-1/2">
                            <Star className="w-48 h-48 text-zinc-800/20 group-hover:text-zinc-500 transition-colors duration-1000" />
                        </div>
                    </div>
                </div>

                {/* Roadmap List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between px-2 mb-4">
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest">Strategic Initiatives</h3>
                        <div className="flex gap-2">
                            {['All', 'Active', 'Scheduled', 'Frozen'].map(f => (
                                <button key={f} className="text-[10px] font-bold px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-500 rounded-full hover:text-white transition-colors">{f}</button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        {roadmapItems.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={item.id}
                                className="bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-2xl hover:border-zinc-700 transition-all group flex items-start gap-6"
                            >
                                <div className="text-center shrink-0 w-16">
                                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">{item.quarter.split(' ')[0]}</p>
                                    <p className="text-xs font-mono text-zinc-400">{item.quarter.split(' ')[1]}</p>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-2">
                                        <h4 className="text-lg font-bold text-white group-hover:text-white transition-colors">{item.title}</h4>
                                        <span className={cn(
                                            "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter",
                                            item.status === "Accelerated" ? "bg-emerald-500/10 text-emerald-500" :
                                                item.status === "Frozen" ? "bg-blue-500/10 text-blue-500" : "bg-zinc-800 text-zinc-500"
                                        )}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-zinc-500 leading-relaxed max-w-xl">{item.desc}</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <button className="p-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-zinc-600 hover:text-emerald-500 hover:border-emerald-500/20 transition-all" title="Fast-track">
                                        <FastForward className="w-4 h-4" />
                                    </button>
                                    <button className="p-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-zinc-600 hover:text-blue-500 hover:border-blue-500/20 transition-all" title="Freeze">
                                        <Snowflake className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Legacy / Deprecated */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <Archive className="w-4 h-4 text-zinc-500" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest">Archive Queue</h3>
                    </div>
                    <div className="bg-zinc-900/10 border border-zinc-800/50 rounded-3xl p-6">
                        <p className="text-xs text-zinc-600 font-medium leading-relaxed mb-6">
                            Features scheduled for deprecation. Once archived, read-only data is moved to long-term storage.
                        </p>
                        <div className="space-y-4">
                            {[
                                { name: "Manual KYC Helper", date: "Archiving in 12d" },
                                { name: "Legacy PDF Generation", date: "Deprecated" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 rounded-xl">
                                    <span className="text-xs font-bold text-zinc-400">{item.name}</span>
                                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{item.date}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl">
                        <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Strategic Readiness</h4>
                        <div className="space-y-4">
                            {[
                                { label: "Compliance Alignment", score: 98 },
                                { label: "Technical Debt", score: 14 },
                                { label: "Market Fit Velocity", score: 82 },
                            ].map((s, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                        <span className="text-zinc-600">{s.label}</span>
                                        <span className="text-zinc-400">{s.score}%</span>
                                    </div>
                                    <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                                        <div className="h-full bg-zinc-700 rounded-full" style={{ width: `${s.score}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
