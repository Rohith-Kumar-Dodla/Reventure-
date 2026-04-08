"use client";

import {
    Scale,
    ShieldCheck,
    Users,
    Eye,
    Zap,
    History,
    FileText,
    ArrowRight,
    Search,
    Filter,
    MoreHorizontal,
    Plus
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const policies = [
    {
        id: "POL-V01",
        name: "Founder Verification Policy",
        description: "Standard criteria for verifying founder identities and startup entities.",
        status: "Active",
        version: "2.4.0",
        lastUpdated: "Jan 12, 2026",
        category: "Verification",
        enforcementCount: 1242
    },
    {
        id: "POL-C02",
        name: "Collaboration Eligibility",
        description: "Rules determining which startups can request collaborations based on stage and sector.",
        status: "Active",
        version: "1.2.1",
        lastUpdated: "Dec 28, 2025",
        category: "Collaboration",
        enforcementCount: 842
    },
    {
        id: "POL-I03",
        name: "Investor Access Rules",
        description: "Criteria for premium investor access and visibility levels across the platform.",
        status: "Active",
        version: "3.1.0",
        lastUpdated: "Jan 05, 2026",
        category: "Access Control",
        enforcementCount: 456
    },
    {
        id: "POL-H04",
        name: "Platform Behavior & Content",
        description: "Unified standards for platform messages, profile content, and user interactions.",
        status: "Draft",
        version: "4.0.0-RC1",
        lastUpdated: "Jan 25, 2026",
        category: "Moderation",
        enforcementCount: 0
    }
];

export default function PolicyEnginePage() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Scale className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Platform Policy Engine</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Policy Management</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Define the governing logic of ReVenture. Policies are versioned, immutable once deployed, and enforced by Admin personnel.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Audit History
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        New Policy
                    </button>
                </div>
            </div>

            {/* Filter & Search */}
            <div className="flex items-center justify-between p-2 bg-zinc-900/10 border border-zinc-800/50 rounded-xl">
                <div className="flex items-center gap-4 flex-1 max-w-md px-4">
                    <Search className="w-4 h-4 text-zinc-600" />
                    <input
                        type="text"
                        placeholder="Search policy nodes..."
                        className="bg-transparent border-none text-sm text-zinc-300 focus:ring-0 w-full placeholder:text-zinc-700 font-medium"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 pr-2">
                    <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                        <Filter className="w-4 h-4" />
                    </button>
                    <div className="w-px h-4 bg-zinc-800 mx-2" />
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mr-4">
                        {policies.length} Active Policies
                    </span>
                </div>
            </div>

            {/* Policy Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {policies.map((policy, index) => (
                    <motion.div
                        key={policy.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all flex flex-col"
                    >
                        <div className="p-8">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center group-hover:border-zinc-700 transition-colors">
                                        <FileText className="w-6 h-6 text-zinc-500" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-[10px] font-mono text-zinc-600">{policy.id}</span>
                                            <span className={cn(
                                                "text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
                                                policy.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                                            )}>
                                                {policy.status}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold text-white tracking-tight">{policy.name}</h3>
                                    </div>
                                </div>
                                <button className="p-2 text-zinc-600 hover:text-white transition-colors">
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-sm text-zinc-500 leading-relaxed mb-8 h-10 overflow-hidden line-clamp-2">
                                {policy.description}
                            </p>

                            <div className="grid grid-cols-3 gap-4 border-t border-zinc-900/50 pt-6">
                                <div>
                                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold block mb-1">Version</span>
                                    <span className="text-xs font-mono text-zinc-300">v{policy.version}</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold block mb-1">Enforced</span>
                                    <span className="text-xs font-mono text-zinc-300">{policy.enforcementCount}x</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold block mb-1">Last Deploy</span>
                                    <span className="text-xs font-mono text-zinc-300">{policy.lastUpdated}</span>
                                </div>
                            </div>
                        </div>

                        <button className="w-full p-4 bg-zinc-900/40 border-t border-zinc-800/50 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group/btn">
                            Configure Policy Rules
                            <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* Quick Actions / Info */}
            <div className="bg-zinc-900/10 border border-zinc-800 rounded-2xl p-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold tracking-tight">Global Integrity Guard</h4>
                        <p className="text-zinc-500 text-sm mt-1">All policy changes are cryptographically signed and logged to the master audit trail.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Consistency: 100%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
