"use client";

import { motion } from "framer-motion";
import { HeartPulse, AlertCircle, TrendingDown, ShieldAlert, BarChart, Zap, Activity, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

const healthSignals = [
    { name: "Founder Burnout Index", value: "Medium", trend: "Increasing", status: "Warning", score: "6.4/10", desc: "Based on session density & response latency" },
    { name: "Investor Concentration", value: "Low", trend: "Stable", status: "Healthy", score: "2.1/10", desc: "Capital source diversification across nodes" },
    { name: "Collab Decay Rate", value: "12%", trend: "Decreasing", status: "Healthy", score: "1.2/10", desc: "Dropped interactions post-NDA" },
    { name: "Platform Dependency", value: "High", trend: "Stable", status: "Critical", score: "8.9/10", desc: "Critical path reliance on core APIs" },
];

export default function EcosystemHealth() {
    return (
        <div className="space-y-10">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Ecosystem Health</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Predictive risk modeling and system-wide stress detection.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Adjust Thresholds
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                        Run Global Audit
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {healthSignals.map((signal, index) => {
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={signal.name}
                            className="bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-2xl group hover:border-zinc-700 transition-all"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className={cn(
                                    "p-2.5 bg-zinc-950 border rounded-xl group-hover:border-zinc-700 transition-colors",
                                    signal.status === "Critical" ? "border-red-500/20" : signal.status === "Warning" ? "border-amber-500/20" : "border-zinc-800"
                                )}>
                                    <HeartPulse className={cn(
                                        "w-5 h-5",
                                        signal.status === "Critical" ? "text-red-500" : signal.status === "Warning" ? "text-amber-500" : "text-emerald-500"
                                    )} />
                                </div>
                                <span className={cn(
                                    "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter",
                                    signal.status === "Critical" ? "bg-red-500/10 text-red-500 font-bold shadow-[0_0_8px_rgba(239,68,68,0.1)]" :
                                        signal.status === "Warning" ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
                                )}>
                                    {signal.status}
                                </span>
                            </div>
                            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{signal.name}</h3>
                            <p className="text-2xl font-bold text-white mb-4 tracking-tight">{signal.value}</p>
                            <p className="text-[10px] text-zinc-600 font-medium leading-relaxed">{signal.desc}</p>

                            <div className="mt-6 pt-4 border-t border-zinc-900/50">
                                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                                    <span className="text-zinc-500">Signal Strength</span>
                                    <span className="text-zinc-400">{signal.score}</span>
                                </div>
                                <div className="mt-2 w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                                    <div
                                        className={cn(
                                            "h-full rounded-full transition-all duration-1000",
                                            signal.status === "Critical" ? "bg-red-500" : signal.status === "Warning" ? "bg-amber-500" : "bg-emerald-500"
                                        )}
                                        style={{ width: `${parseFloat(signal.score) * 10}%` }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <AlertCircle className="w-5 h-5 text-zinc-400" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest">Risk Pattern Detection</h3>
                    </div>
                    <div className="space-y-6">
                        {[
                            { title: "Aggressive Poaching", level: "Low", signal: "Normal variance" },
                            { title: "Ghosting Pattern", level: "High", signal: "Detected in L2 Investors" },
                            { title: "Data Scraping Activity", level: "Med", signal: "Anomalous API usage" },
                        ].map((pattern, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-900 rounded-xl group hover:border-zinc-800 transition-all">
                                <div>
                                    <h4 className="text-sm font-bold text-zinc-300 mb-1 group-hover:text-white transition-colors">{pattern.title}</h4>
                                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{pattern.signal}</p>
                                </div>
                                <span className={cn(
                                    "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest outline outline-1 outline-offset-2",
                                    pattern.level === "High" ? "outline-red-500/30 text-red-500" : pattern.level === "Med" ? "outline-amber-500/30 text-amber-500" : "outline-zinc-800 text-zinc-600"
                                )}>
                                    {pattern.level}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <TrendingDown className="w-5 h-5 text-zinc-400" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest">Dependency Risk Graph</h3>
                    </div>
                    <div className="h-64 flex items-center justify-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/30">
                        {/* Placeholder for complex SVG visualization */}
                        <div className="text-center">
                            <Activity className="w-10 h-10 text-zinc-800 mx-auto mb-4 animate-pulse" />
                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em]">Mapping System Nodes...</p>
                        </div>
                    </div>
                    <div className="mt-6 flex gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Critical Path</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-zinc-700" />
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Secondary</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
