"use client";

import {
    Activity,
    ToggleRight,
    Search,
    Filter,
    ArrowUpRight,
    Zap,
    MessageSquare,
    Eye,
    Calendar,
    Settings,
    History,
    RefreshCw,
    Info,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const platformFeatures = [
    {
        id: "FEAT-COL",
        name: "Collaboration Requests",
        description: "Allow founders and investors to initiate direct collaboration workflows.",
        status: "Enabled",
        rollout: 100,
        instances: 1420,
        category: "Core Engine",
        impact: "High"
    },
    {
        id: "FEAT-DIS",
        name: "Investor Discovery V2",
        description: "Semantic search engine for matching investors with startups via AI vector embeddings.",
        status: "Phased Rollout",
        rollout: 45,
        instances: 620,
        category: "Growth",
        impact: "Medium"
    },
    {
        id: "FEAT-DEMO",
        name: "Virtual Demo Days",
        description: "Synchronous event scheduling and video streaming for startup presentations.",
        status: "Disabled",
        rollout: 0,
        instances: 0,
        category: "Events",
        impact: "High"
    },
    {
        id: "FEAT-DM",
        name: "Direct Messaging Matrix",
        description: "Encrypted direct messaging between verified platform actors.",
        status: "Enabled",
        rollout: 100,
        instances: 8500,
        category: "Communication",
        impact: "Critical"
    },
    {
        id: "FEAT-BETA",
        name: "Predictive Health Index",
        description: "Experimental analytics dashboard for tracking startup ecosystem health.",
        status: "Internal Only",
        rollout: 5,
        instances: 12,
        category: "Analytics",
        impact: "Low"
    }
];

export default function FeatureTogglesPage() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Platform Dispatch</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Feature Toggles</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Control the capability exposure of ReVenture. Conduct phased rollouts, emergency shutdowns, and beta experiments.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Rollout History
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                        Apply Configuration
                    </button>
                </div>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
                {platformFeatures.map((feature, index) => (
                    <motion.div
                        key={feature.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-zinc-900/20 border border-zinc-900/50 rounded-2xl p-6 hover:bg-zinc-900/40 transition-all group"
                    >
                        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                            {/* Feature Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className={cn(
                                        "w-10 h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0",
                                        feature.status === "Enabled" ? "bg-zinc-950 border-zinc-800 text-white" : "bg-transparent border-zinc-900 text-zinc-600"
                                    )}>
                                        <Zap className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white tracking-tight">{feature.name}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{feature.id}</span>
                                            <span className="text-zinc-800 text-[10px]">•</span>
                                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{feature.category}</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-zinc-500 max-w-xl font-medium">{feature.description}</p>
                            </div>

                            {/* Rollout Control */}
                            <div className="w-full lg:w-64 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Rollout Control</span>
                                    <span className="text-xs font-mono font-bold text-white">{feature.rollout}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${feature.rollout}%` }}
                                        className={cn(
                                            "h-full rounded-full transition-colors",
                                            feature.status === "Enabled" ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.3)]" : "bg-zinc-700"
                                        )}
                                    />
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[10px] text-zinc-700 font-bold uppercase transition-colors group-hover:text-zinc-600">Active Instances: {feature.instances}</span>
                                    <div className={cn(
                                        "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter",
                                        feature.impact === "Critical" ? "text-red-500 bg-red-500/10" : "text-zinc-500 bg-zinc-800"
                                    )}>
                                        {feature.impact} Impact
                                    </div>
                                </div>
                            </div>

                            {/* Status & Options */}
                            <div className="flex items-center gap-6 lg:border-l lg:border-zinc-900/50 lg:pl-8 shrink-0">
                                <div className="flex flex-col items-end">
                                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold mb-1">State</span>
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "w-1.5 h-1.5 rounded-full",
                                            feature.status === "Enabled" ? "bg-emerald-500" : feature.status === "Disabled" ? "bg-red-500" : "bg-amber-500"
                                        )} />
                                        <span className="text-xs font-bold text-zinc-300">{feature.status}</span>
                                    </div>
                                </div>
                                <button className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-zinc-500 hover:text-white hover:border-zinc-700 transition-all">
                                    <Settings className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Rollout Analytics Placeholder */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-zinc-900">
                <div className="p-6 bg-zinc-900/10 border border-zinc-800/50 rounded-2xl flex flex-col justify-between group">
                    <div>
                        <div className="flex items-center gap-3 mb-3 px-2">
                            <RefreshCw className="w-4 h-4 text-zinc-600" />
                            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Rollout Velocity</h4>
                        </div>
                        <p className="text-2xl font-bold text-white px-2 tracking-tight group-hover:text-emerald-500 transition-colors">+2.4% / day</p>
                    </div>
                    <div className="mt-4 px-2">
                        <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold uppercase">
                            <ArrowUpRight className="w-3 h-3" />
                            Stable
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-zinc-900/10 border border-zinc-800/50 rounded-2xl md:col-span-2">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                            <Info className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-white tracking-tight mb-1 uppercase tracking-tighter">Automatic Failover Guard</h4>
                            <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                                The system is monitoring error rates across all phased features. If <code className="text-zinc-300">Investor Discovery V2</code> exceeds a 1.2% exception threshold, the rollout will automatically pause and notify the on-call Super Admin.
                            </p>
                            <div className="mt-4 flex gap-3">
                                <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[10px] font-bold text-blue-500 uppercase tracking-widest">Threshold: 1.2%</div>
                                <div className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded text-[10px] font-bold text-zinc-400 uppercase tracking-widest transition-colors hover:text-white cursor-pointer">Modify Guard</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
