"use client";

import {
    Activity,
    AlertTriangle,
    Users,
    Search,
    Filter,
    ArrowRight,
    ArrowUpRight,
    ArrowDownRight,
    Flame,
    Eye,
    Zap,
    Skull,
    ShieldAlert,
    Info,
    CheckCircle2,
    RefreshCw,
    MoreHorizontal
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const highRiskEntities = [
    {
        id: "ENT-R01",
        name: "GrowthX Labs",
        type: "Startup",
        riskLevel: "High",
        signals: ["Frequent Profile Changes", "Flagged Pitch Content"],
        behaviorScore: 32,
        status: "Monitoring"
    },
    {
        id: "ENT-R02",
        name: "Investor Neo",
        type: "Investor",
        riskLevel: "Critical",
        signals: ["Mass DM Activity", "Scraping Signature"],
        behaviorScore: 12,
        status: "Restricted Access"
    },
    {
        id: "ENT-R03",
        name: "Stealth Stealth",
        type: "Startup",
        riskLevel: "Moderate",
        signals: ["Multiple VPN IPs", "Unverified MRR Proofs"],
        behaviorScore: 58,
        status: "Under Review"
    }
];

const platformStressPoints = [
    { point: "Auth Node Latency", value: "142ms", status: "Warning" },
    { point: "DB Read Load", value: "78%", status: "Normal" },
    { point: "Storage Growth", value: "+12GB/h", status: "Critical" },
    { point: "DM Queue Size", value: "1,240", status: "Normal" }
];

export default function RiskMonitoringPage() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldAlert className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Platform Integrity Sentinel</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Risk & Abuse Monitoring</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Identify potential threats to ecosystem health. Monitor high-risk actors, automated misuse signals, and infrastructure stress points.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Scan Network
                    </button>
                </div>
            </div>

            {/* Risk Distribution Heatmap Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 bg-zinc-900/10 border border-zinc-800/50 rounded-3xl p-8 relative overflow-hidden group">
                    <div className="flex items-center justify-between mb-8">
                        <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Ecosystem Risk Distribution</h4>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <span className="text-[10px] text-zinc-600 font-bold uppercase">Critical</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-amber-500" />
                                <span className="text-[10px] text-zinc-600 font-bold uppercase">Moderate</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-zinc-700" />
                                <span className="text-[10px] text-zinc-600 font-bold uppercase">Normal</span>
                            </div>
                        </div>
                    </div>

                    {/* Visual Placeholder for Heatmap */}
                    <div className="grid grid-cols-12 gap-2 aspect-[5/1]">
                        {Array.from({ length: 12 * 5 }).map((_, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "rounded-sm transition-all hover:scale-110 cursor-crosshair",
                                    i % 15 === 0 ? "bg-red-500/40" : i % 7 === 0 ? "bg-amber-500/20" : "bg-zinc-900/50"
                                )}
                            />
                        ))}
                    </div>

                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-[11px] text-zinc-600 font-medium">Visualization: <span className="text-zinc-400 font-bold uppercase">Actor Activity Over Time (24h)</span></p>
                        <button className="text-[10px] font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest flex items-center gap-2 group/btn">
                            Detailed Analytics
                            <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1" />
                        </button>
                    </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Skull className="w-5 h-5 text-red-500" />
                            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Global Threat Level</h4>
                        </div>
                        <p className="text-4xl font-bold text-white tracking-tighter mb-2 italic">ELEVATED</p>
                        <p className="text-xs text-zinc-600 font-bold uppercase tracking-widest leading-relaxed">
                            +14% Increase in suspected scraping activity
                        </p>
                    </div>
                    <div className="mt-8 space-y-4">
                        <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "64%" }}
                                className="h-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                            />
                        </div>
                        <p className="text-[10px] text-red-500 text-center font-bold uppercase tracking-[0.2em]">64% System Stress</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* High Risk Entities */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5 text-zinc-500" />
                            <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Sentinel Alerts</h3>
                        </div>
                        <button className="text-[10px] font-bold text-zinc-600 hover:text-white transition-colors uppercase tracking-widest">
                            View All Flags
                        </button>
                    </div>

                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden divide-y divide-zinc-900">
                        {highRiskEntities.map((entity) => (
                            <div key={entity.id} className="p-6 group hover:bg-zinc-900/40 transition-all flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors shrink-0",
                                        entity.riskLevel === "Critical" ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-zinc-950 border-zinc-800 text-zinc-500"
                                    )}>
                                        {entity.type === "Startup" ? <Zap className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h4 className="font-bold text-white tracking-tight">{entity.name}</h4>
                                            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{entity.id}</span>
                                            <span className={cn(
                                                "text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter",
                                                entity.riskLevel === "Critical" ? "bg-red-500 text-white" : "bg-zinc-800 text-zinc-400"
                                            )}>
                                                {entity.riskLevel} Risk
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {entity.signals.map(signal => (
                                                <span key={signal} className="text-[10px] text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full font-medium">
                                                    {signal}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-10">
                                    <div className="text-right">
                                        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest block mb-1">Behavior Score</span>
                                        <span className={cn(
                                            "text-xl font-mono font-bold tracking-tighter transition-colors",
                                            entity.behaviorScore < 30 ? "text-red-500" : "text-amber-500"
                                        )}>{entity.behaviorScore}/100</span>
                                    </div>
                                    <button className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-zinc-500 hover:text-white transition-all">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Infrastructure Stress Points */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <Activity className="w-5 h-5 text-zinc-500" />
                        <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Infrastructure Stress</h3>
                    </div>

                    <div className="space-y-4">
                        {platformStressPoints.map((point) => (
                            <div key={point.point} className="p-5 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl flex items-center justify-between group hover:border-zinc-700 transition-all">
                                <div>
                                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">{point.point}</h4>
                                    <p className="text-xl font-bold text-white tracking-tight">{point.value}</p>
                                </div>
                                <div className={cn(
                                    "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter",
                                    point.status === "Critical" ? "bg-red-500/10 text-red-500 animate-pulse" : point.status === "Warning" ? "bg-amber-500/10 text-amber-500" : "bg-zinc-800 text-zinc-500"
                                )}>
                                    {point.status}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 bg-zinc-900/10 border border-dashed border-zinc-800 rounded-3xl text-center">
                        <Info className="w-8 h-8 text-zinc-600 mx-auto mb-4" />
                        <h4 className="text-white font-bold mb-2 uppercase tracking-tighter">Automated Countermeasures</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed font-medium">
                            The system is currently in <span className="text-emerald-500">PASSIVE mode</span>. Auto-actions are disabled for Phase 2.
                        </p>
                        <button className="mt-6 w-full py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-all">
                            Configure Auto-Response
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
