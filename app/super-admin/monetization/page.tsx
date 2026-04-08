"use client";

import {
    Zap,
    CreditCard,
    Eye,
    Users,
    MessageSquare,
    Search,
    Shield,
    BarChart3,
    ArrowUpRight,
    Star,
    Layers,
    Lock
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const planTiers = [
    {
        id: "T-FREE",
        name: "Community",
        level: "L1",
        description: "Standard access for individual angel investors and early scouts.",
        status: "Active",
        color: "zinc",
        features: [
            { name: "Startup Discovery", enabled: true, limit: "15/mo" },
            { name: "Investor CRM", enabled: true, limit: "Basic" },
            { name: "Direct Messaging", enabled: false, limit: "Disabled" },
            { name: "Priority Dealflow", enabled: false, limit: "Disabled" },
            { name: "Export Capability", enabled: false, limit: "Disabled" }
        ],
        visibility: "Public Profiles Only"
    },
    {
        id: "T-PRO",
        name: "Pro Terminal",
        level: "L2",
        description: "Enhanced capabilities for active VC associates and syndicate leads.",
        status: "Active",
        color: "blue",
        features: [
            { name: "Startup Discovery", enabled: true, limit: "Unlimited" },
            { name: "Investor CRM", enabled: true, limit: "Advanced" },
            { name: "Direct Messaging", enabled: true, limit: "50/mo" },
            { name: "Priority Dealflow", enabled: true, limit: "Next-day" },
            { name: "Export Capability", enabled: true, limit: "10/mo" }
        ],
        visibility: "Full Access"
    },
    {
        id: "T-PTR",
        name: "GP Partner",
        level: "L3",
        description: "Full platform control and exclusive dealflow for fund partners.",
        status: "Active",
        color: "amber",
        features: [
            { name: "Startup Discovery", enabled: true, limit: "Unlimited" },
            { name: "Investor CRM", enabled: true, limit: "Full Suite" },
            { name: "Direct Messaging", enabled: true, limit: "Unlimited" },
            { name: "Priority Dealflow", enabled: true, limit: "Instant" },
            { name: "Export Capability", enabled: true, limit: "Unlimited" }
        ],
        visibility: "Ghost Mode & Full Access"
    }
];

export default function MonetizationConfigPage() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Zap className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Revenue Infrastructure</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Monetization Intelligence</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Strategic revenue analysis, tier conversion tracking, and monetization experiments.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Conversion Model
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                        Save Logic
                    </button>
                </div>
            </div>

            {/* Monetization Intelligence Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "ARPU (L2/L3 Avg)", value: "$240", trend: "+8%", desc: "Average Revenue Per User" },
                    { label: "Churn Probability", value: "3.2%", trend: "-0.5%", desc: "Next 30-day forecast" },
                    { label: "Free-to-Pro Rate", value: "14.8%", trend: "+2.1%", desc: "Conversion velocity" },
                ].map((item, i) => (
                    <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-2">{item.label}</p>
                        <div className="flex items-end gap-3 mb-2">
                            <span className="text-2xl font-bold text-white">{item.value}</span>
                            <span className="text-[10px] font-bold text-emerald-500 mb-1">{item.trend}</span>
                        </div>
                        <p className="text-[10px] text-zinc-600 font-medium">{item.desc}</p>
                    </div>
                ))}
            </div>

            {/* Plan Tiers Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {planTiers.map((tier, index) => (
                    <motion.div
                        key={tier.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-zinc-900/20 border border-zinc-800/50 rounded-3xl p-8 hover:border-zinc-700 transition-all relative group overflow-hidden"
                    >
                        {/* Status / Level Badge */}
                        <div className="flex justify-between items-center mb-8 relative z-10">
                            <span className="text-[10px] font-mono text-zinc-600 bg-zinc-950 px-2 py-1 rounded border border-zinc-900">{tier.id}</span>
                            <div className={cn(
                                "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest",
                                tier.color === "blue" ? "bg-blue-500/10 text-blue-500" : tier.color === "amber" ? "bg-amber-500/10 text-amber-500" : "bg-zinc-800 text-zinc-400"
                            )}>
                                Level {tier.level}
                            </div>
                        </div>

                        <div className="mb-8 relative z-10">
                            <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-white transition-colors">
                                {tier.name}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                                {tier.description}
                            </p>
                            <div className="h-px w-full bg-gradient-to-r from-zinc-900 via-zinc-800 to-transparent" />
                        </div>

                        {/* Features List */}
                        <div className="space-y-5 mb-10 relative z-10">
                            {tier.features.map((feature) => (
                                <div key={feature.name} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            feature.enabled ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" : "bg-zinc-800"
                                        )} />
                                        <span className={cn(
                                            "text-xs font-medium transition-colors",
                                            feature.enabled ? "text-zinc-300" : "text-zinc-600 line-through decoration-zinc-800"
                                        )}>{feature.name}</span>
                                    </div>
                                    <span className="text-[10px] font-mono text-zinc-600 uppercase transition-colors group-hover:text-zinc-400">
                                        {feature.limit}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-zinc-900 relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Visibility Index</span>
                                <span className="text-xs font-bold text-zinc-400">{tier.visibility}</span>
                            </div>
                            <button className="w-full py-4 bg-zinc-950 border border-zinc-900 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-white hover:border-zinc-700 transition-all flex items-center justify-center gap-2 group/btn">
                                Update Tier Logic
                                <Layers className="w-3 h-3 transition-transform group-hover/btn:translate-y-[-1px]" />
                            </button>
                        </div>

                        {/* Visual background element */}
                        <div className={cn(
                            "absolute -bottom-12 -right-12 w-32 h-32 rounded-full blur-[80px] opacity-[0.03] transition-all group-hover:opacity-[0.08]",
                            tier.color === "blue" ? "bg-blue-500" : tier.color === "amber" ? "bg-amber-500" : "bg-white"
                        )} />
                    </motion.div>
                ))}
            </div>

            {/* Monetization A/B Experiments */}
            <div className="space-y-6">
                <div className="flex items-center gap-3 px-2">
                    <Star className="w-5 h-5 text-zinc-400" />
                    <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Active Experiments</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { name: "Exp: L2 Message Cap Increase", status: "Running", variant: "50 -> 100/mo", audience: "10% Global", lift: "+4.2%" },
                        { name: "Exp: Instant Export Unlocked", status: "Paused", variant: "Instant vs Delayed", audience: "5% (US Only)", lift: "Neutral" },
                    ].map((exp, i) => (
                        <div key={i} className="p-6 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl flex justify-between items-center group hover:border-zinc-700 transition-all">
                            <div>
                                <h4 className="text-sm font-bold text-white mb-1 group-hover:text-white transition-colors">{exp.name}</h4>
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{exp.audience}</span>
                                    <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Lift: {exp.lift}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className={cn(
                                    "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter mb-2 inline-block",
                                    exp.status === "Running" ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-800 text-zinc-500"
                                )}>
                                    {exp.status}
                                </span>
                                <p className="text-[10px] font-mono text-zinc-600">{exp.variant}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
