"use client";

import {
    ShieldAlert,
    Users,
    Activity,
    FileText,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    Filter,
    Gavel,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Info,
    MoreHorizontal,
    ArrowRight,
    Eye
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const recentAdminActions = [
    {
        id: "ACT-902",
        admin: "Sarah Miller",
        node: "ADM-02",
        action: "Rejected Startup Profile",
        target: "Quantum Leap S1",
        reason: "Incomplete documentation",
        impact: "Medium",
        timestamp: "12m ago",
        governanceScore: 98
    },
    {
        id: "ACT-905",
        admin: "James Chen",
        node: "ADM-08",
        action: "Verified Investor",
        target: "Global Peak VC",
        reason: "Asset verification complete",
        impact: "High",
        timestamp: "45m ago",
        governanceScore: 94
    },
    {
        id: "ACT-908",
        admin: "Robert Fox",
        node: "ADM-04",
        action: "Suspended Founder",
        target: "Alex Rivera",
        reason: "Policy: Behavior violation",
        impact: "High",
        timestamp: "1h ago",
        governanceScore: 72
    },
    {
        id: "ACT-912",
        admin: "Elena Rodriguez",
        node: "ADM-01",
        action: "Approved Collaboration",
        target: "Nexus x Alpha",
        reason: "Mutual agreement verified",
        impact: "Low",
        timestamp: "3h ago",
        governanceScore: 100
    }
];

const governanceMetrics = [
    { name: "Decision Consistency", value: "94.2%", trend: "+1.2%", status: "Stable" },
    { name: "Review Accuracy", value: "98.8%", trend: "+0.4%", status: "High" },
    { name: "Flagged Actions", value: "12", trend: "-5", status: "Improving" },
    { name: "Guideline Compliance", value: "89.0%", trend: "-2.1%", status: "Needs Review" }
];

export default function AdminGovernancePage() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Gavel className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Administrative Oversight</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Governance Dashboard</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Monitor the integrity of Administrative actions. Identify biases, inconsistent enforcement, and issue platform guidelines.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Publish Guidelines
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                        Bulk Review
                    </button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {governanceMetrics.map((metric, index) => (
                    <motion.div
                        key={metric.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-2xl group hover:border-zinc-700 transition-all relative overflow-hidden"
                    >
                        <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">{metric.name}</h3>
                        <div className="flex items-baseline gap-3 mb-1">
                            <p className="text-2xl font-bold text-white tracking-tight">{metric.value}</p>
                            <span className={cn(
                                "text-[10px] font-bold",
                                metric.trend.startsWith('+') ? "text-emerald-500" : "text-red-500"
                            )}>{metric.trend}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={cn(
                                "w-1 h-1 rounded-full",
                                metric.status === "High" || metric.status === "Stable" ? "bg-emerald-500" : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                            )} />
                            <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{metric.status}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Actions Feed */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                            <Activity className="w-5 h-5 text-zinc-500" />
                            <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Decision Stream</h3>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="text-[10px] font-bold text-zinc-600 hover:text-white transition-colors uppercase tracking-widest flex items-center gap-2">
                                <Search className="w-4 h-4" />
                                Search
                            </button>
                        </div>
                    </div>

                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden divide-y divide-zinc-900">
                        {recentAdminActions.map((action) => (
                            <div key={action.id} className="p-6 group hover:bg-zinc-900/40 transition-all">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-center font-mono text-[10px] text-zinc-500">
                                            {action.node}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="text-sm font-bold text-white group-hover:text-white transition-colors">
                                                    {action.admin} <span className="text-zinc-600 font-normal">performed</span> {action.action}
                                                </h4>
                                                <span className="text-[10px] text-zinc-700 font-mono">{action.id}</span>
                                            </div>
                                            <p className="text-[11px] text-zinc-500 font-medium">Target: <span className="text-zinc-400 font-bold">{action.target}</span> • {action.timestamp}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mb-1">Integrity Score</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-1.5 bg-zinc-950 rounded-full border border-zinc-900 overflow-hidden">
                                                <div
                                                    className={cn(
                                                        "h-full rounded-full transition-all",
                                                        action.governanceScore > 90 ? "bg-emerald-500" : action.governanceScore > 75 ? "bg-amber-500" : "bg-red-500"
                                                    )}
                                                    style={{ width: `${action.governanceScore}%` }}
                                                />
                                            </div>
                                            <span className="text-[10px] font-mono font-bold text-zinc-300">{action.governanceScore}%</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="pl-14 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center gap-2">
                                            <Info className="w-3 h-3 text-zinc-600" />
                                            <p className="text-[10px] text-zinc-500 font-medium italic">"{action.reason}"</p>
                                        </div>
                                        {action.governanceScore < 80 && (
                                            <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold uppercase tracking-widest animate-pulse">
                                                <AlertTriangle className="w-3 h-3" />
                                                Low Consistency Flag
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-2 border border-zinc-900 rounded-lg text-zinc-600 hover:text-white hover:border-zinc-700 transition-all">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 border border-zinc-900 rounded-lg text-zinc-600 hover:text-white hover:border-zinc-700 transition-all">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Governance Intelligence */}
                <div className="space-y-8">
                    <div className="flex items-center gap-3 px-2">
                        <ShieldAlert className="w-5 h-5 text-zinc-500" />
                        <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Oversight Intelligence</h3>
                    </div>

                    <div className="p-6 bg-zinc-900/10 border border-zinc-800/50 rounded-2xl">
                        <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-6 px-1">Bias Signal Detection</h4>
                        <div className="space-y-6">
                            <div className="relative pt-1">
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider text-xs">Sector Affinity Bias</span>
                                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Low</span>
                                </div>
                                <div className="overflow-hidden h-1.5 text-xs flex rounded-full bg-zinc-950 border border-zinc-900">
                                    <div style={{ width: "15%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-zinc-700"></div>
                                </div>
                            </div>
                            <div className="relative pt-1">
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider text-xs">Geography Concentration</span>
                                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Moderate</span>
                                </div>
                                <div className="overflow-hidden h-1.5 text-xs flex rounded-full bg-zinc-950 border border-zinc-900">
                                    <div style={{ width: "42%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-zinc-500"></div>
                                </div>
                            </div>
                            <div className="relative pt-1">
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider text-xs">Approval-to-SLA Ratio</span>
                                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Normal</span>
                                </div>
                                <div className="overflow-hidden h-1.5 text-xs flex rounded-full bg-zinc-950 border border-zinc-900">
                                    <div style={{ width: "28%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-white"></div>
                                </div>
                            </div>
                        </div>
                        <p className="text-[10px] text-zinc-600 mt-8 font-medium leading-relaxed italic px-1">
                            Signals are generated by comparing node actions against current Platform Policy versions and peer consensus.
                        </p>
                    </div>

                    <div className="p-8 bg-zinc-950 border border-zinc-900 rounded-3xl relative overflow-hidden group">
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                <FileText className="w-6 h-6 text-black" />
                            </div>
                            <h4 className="text-xl font-bold text-white tracking-tight mb-3">Enforce Consistency</h4>
                            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                                System-wide policy updates require all Administrative nodes to re-verify against the latest governance guidelines.
                            </p>
                            <button className="w-full py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center justify-center gap-2">
                                Trigger Node Re-sync
                                <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 p-8">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
