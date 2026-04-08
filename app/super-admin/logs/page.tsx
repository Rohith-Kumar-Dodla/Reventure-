"use client";

import { useState } from "react";
import {
    Terminal,
    Search,
    Filter,
    Download,
    ArrowRight,
    Shield,
    ShieldAlert,
    User,
    Lock,
    Zap,
    Copy,
    ChevronDown,
    ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const auditLogs = [
    { id: "LOG-92812", timestamp: "2026-01-27 13:42:11", actor: "ROOT (#7F2)", action: "Subsystem Override", target: "Investor Registration", status: "Success", severity: "Critical" },
    { id: "LOG-92811", timestamp: "2026-01-27 13:40:05", actor: "ADM-002 (Isha)", action: "User Verification", target: "USR-102 (Sarah)", status: "Completed", severity: "Info" },
    { id: "LOG-92810", timestamp: "2026-01-27 13:35:44", actor: "System Agent", action: "Data Backup", target: "Primary Database", status: "Success", severity: "Routine" },
    { id: "LOG-92809", timestamp: "2026-01-27 13:22:12", actor: "ADM-001 (Aarav)", action: "Policy Enforcement", target: "DIS-782", status: "In Progress", severity: "Warning" },
    { id: "LOG-92808", timestamp: "2026-01-27 13:15:00", actor: "ROOT (#7F2)", action: "Admin Provisioning", target: "ADM-005 (Pending)", status: "Initiated", severity: "High" },
    { id: "LOG-92807", timestamp: "2026-01-27 12:55:31", actor: "System Agent", action: "Threat Mitigation", target: "IP 192.168.1.45", status: "Blocked", severity: "High" },
    { id: "LOG-92806", timestamp: "2026-01-27 12:44:22", actor: "ADM-004 (Elena)", action: "Content Removal", target: "Post ID #9928", status: "Success", severity: "Low" },
];

export default function AuditTrail() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="h-full flex flex-col space-y-8">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Compliance & Audit</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Immutable ledger and regulatory readiness oversight.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        <Download className="w-4 h-4" />
                        Regulatory Report
                    </button>
                </div>
            </div>

            {/* Compliance Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Data Integrity", status: "Verified", score: "100%", color: "emerald" },
                    { label: "Policy Coverage", status: "Optimal", score: "94.2%", color: "blue" },
                    { label: "Audit Immutability", status: "Active", score: "Hash-Locked", color: "zinc" },
                    { label: "Regulatory Readiness", status: "High", score: "92.8%", color: "emerald" },
                ].map((item, i) => (
                    <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl group hover:border-zinc-700 transition-all">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">{item.label}</p>
                        <div className="flex justify-between items-end">
                            <div>
                                <h4 className="text-xl font-bold text-white tracking-tight">{item.score}</h4>
                                <p className={cn(
                                    "text-[10px] font-bold uppercase tracking-tighter mt-1",
                                    item.color === "emerald" ? "text-emerald-500" : item.color === "blue" ? "text-blue-500" : "text-zinc-400"
                                )}>{item.status}</p>
                            </div>
                            <Shield className={cn(
                                "w-6 h-6 mb-1 opacity-20 group-hover:opacity-60 transition-opacity",
                                item.color === "emerald" ? "text-emerald-500" : item.color === "blue" ? "text-blue-500" : "text-zinc-400"
                            )} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/10 border border-zinc-900/50 p-4 rounded-2xl">
                <div className="relative w-full md:w-96 group">
                    <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Query logs by actor, action or ID..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-12 pr-4 text-xs font-mono text-zinc-400 placeholder:text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-700"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    {["All Severity", "Critical", "Warning", "Routine"].map((f) => (
                        <button key={f} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-500 hover:text-zinc-300 transition-all uppercase tracking-widest">
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Logs Terminal */}
            <div className="flex-1 bg-[#020202] border border-zinc-900 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
                <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-600 font-bold uppercase tracking-[0.2em] ml-2">Console v1.4.2-Audit</span>
                    </div>
                    <div className="flex items-center gap-4 text-zinc-700">
                        <span className="text-[10px] font-mono">LIVE FEED</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto font-mono text-[11px] selection:bg-zinc-800 selection:text-white">
                    <table className="w-full border-collapse">
                        <thead className="sticky top-0 bg-[#020202] text-zinc-600 text-left border-b border-zinc-900">
                            <tr>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Sequence ID</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Timestamp (UTC)</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Actor Identity</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Action Performed</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Target Entity</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest">Result</th>
                                <th className="px-6 py-3 font-bold uppercase tracking-widest text-right">Severity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900/30">
                            {auditLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-zinc-900/20 transition-colors group cursor-default">
                                    <td className="px-6 py-4 text-zinc-700 font-bold">{log.id}</td>
                                    <td className="px-6 py-4 text-zinc-500">{log.timestamp}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded border",
                                            log.actor.startsWith('ROOT') ? "border-white/10 text-white bg-white/5" : "border-zinc-800 text-zinc-400 bg-zinc-950"
                                        )}>
                                            {log.actor}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300 font-medium">{log.action}</td>
                                    <td className="px-6 py-4 text-zinc-500">{log.target}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "font-bold uppercase tracking-tighter",
                                            log.status === "Success" || log.status === "Completed" ? "text-emerald-600" : "text-amber-600"
                                        )}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className={cn(
                                            "text-[9px] font-black uppercase px-2 py-0.5 rounded",
                                            log.severity === "Critical" ? "bg-red-500 text-white" :
                                                log.severity === "High" ? "bg-amber-500/20 text-amber-500" :
                                                    log.severity === "Routine" ? "text-zinc-600" : "text-zinc-500"
                                        )}>
                                            {log.severity}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Simulated terminal typing/cursor at end */}
                    <div className="px-6 py-6 flex items-center gap-2 text-zinc-800">
                        <span className="animate-pulse">_</span>
                        <span className="italic">Waiting for next transmission...</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-zinc-900/10 border border-zinc-900/50 rounded-2xl">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Feed Status: SYNCHRONIZED</span>
                    </div>
                    <div className="w-px h-3 bg-zinc-800" />
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Node: #7F2-990-2A1-LEDGER</span>
                </div>
                <div className="flex items-center gap-6">
                    <button className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400 transition-colors uppercase tracking-[0.2em] flex items-center gap-2">
                        View Schema <ExternalLink className="w-3 h-3" />
                    </button>
                    <button className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400 transition-colors uppercase tracking-[0.2em] flex items-center gap-2">
                        Encryption Keys <Lock className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );
}
