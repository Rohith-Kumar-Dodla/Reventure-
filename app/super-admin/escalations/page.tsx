"use client";

import { useState } from "react";
import {
    Scale,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    MessageCircle,
    ArrowRight,
    Search,
    Filter,
    Clock,
    ShieldAlert,
    Gavel,
    History,
    ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";

const escalations = [
    {
        id: "ESC-801",
        type: "Large-Scale Data Scraping",
        subject: "Hyper Ventures",
        escalatedBy: "ADM-002",
        priority: "Critical",
        status: "Pending Review",
        description: "Detection systems identified automated data extraction exceeding investor tier limits by 400%. Admin suggests immediate suspension.",
        timestamp: "Jan 27, 2026 • 11:24 AM"
    },
    {
        id: "ESC-805",
        type: "Disputed Verification",
        subject: "Stealth Founders",
        escalatedBy: "ADM-004",
        priority: "High",
        status: "Under Investigation",
        description: "Founder identity verification failed manual check thrice. User claims bias. Compliance lead requests final determination.",
        timestamp: "Jan 27, 2026 • 09:12 AM"
    },
    {
        id: "ESC-812",
        type: "IP Collaboration Conflict",
        subject: "Project AGI x Quantum",
        escalatedBy: "ADM-001",
        priority: "Serious",
        status: "Pending Guidance",
        description: "Parties unable to agree on IP clause in collaboration terms. Admin mediated but reached impasse. Policy guidance needed.",
        timestamp: "Jan 26, 2026 • 16:45 PM"
    },
];

export default function EscalationPanel() {
    const [selectedEscalation, setSelectedEscalation] = useState<any>(null);

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Escalation Review Panel</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Final authority for institutional disputes and governance overrides.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        <History className="w-4 h-4" />
                        Verdict History
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* List View */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="relative group mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Filter escalations..."
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-zinc-700"
                        />
                    </div>

                    {escalations.map((esc) => (
                        <button
                            key={esc.id}
                            onClick={() => setSelectedEscalation(esc)}
                            className={cn(
                                "w-full text-left p-5 rounded-2xl border transition-all relative overflow-hidden group",
                                selectedEscalation?.id === esc.id
                                    ? "bg-zinc-900 border-zinc-700 shadow-xl ring-1 ring-zinc-700"
                                    : "bg-zinc-900/20 border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/40"
                            )}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest">{esc.id}</span>
                                <span className={cn(
                                    "text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
                                    esc.priority === "Critical" ? "bg-red-500/10 text-red-500" : "bg-zinc-800 text-zinc-400"
                                )}>
                                    {esc.priority}
                                </span>
                            </div>
                            <h4 className="font-bold text-white mb-1 group-hover:text-white transition-colors tracking-tight">{esc.type}</h4>
                            <p className="text-xs text-zinc-400 mb-4">{esc.subject}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Advisory: {esc.status}</span>
                                <ArrowRight className={cn(
                                    "w-4 h-4 transition-transform",
                                    selectedEscalation?.id === esc.id ? "translate-x-1 text-white" : "text-zinc-600"
                                )} />
                            </div>
                        </button>
                    ))}
                </div>

                {/* Detail View */}
                <div className="lg:col-span-2">
                    <AnimatePresence mode="wait">
                        {selectedEscalation ? (
                            <motion.div
                                key={selectedEscalation.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-zinc-900/30 border border-zinc-800/50 rounded-3xl p-10 shadow-2xl backdrop-blur-sm"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-10 border-b border-zinc-900/50">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                                            <ShieldAlert className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-white tracking-tight">{selectedEscalation.type}</h3>
                                            <p className="text-zinc-500 text-sm mt-1 uppercase tracking-widest font-medium">Ref: {selectedEscalation.id} • {selectedEscalation.timestamp}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="px-5 py-3 bg-zinc-950 border border-zinc-900 rounded-xl text-center">
                                            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-0.5">Escalated By</p>
                                            <p className="text-sm font-bold text-white uppercase">{selectedEscalation.escalatedBy}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    <section>
                                        <h5 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <AlertTriangle className="w-4 h-4" />
                                            Situation Assessment
                                        </h5>
                                        <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-2xl">
                                            <p className="text-zinc-300 leading-relaxed font-medium">
                                                {selectedEscalation.description}
                                            </p>
                                        </div>
                                    </section>

                                    <section>
                                        <h5 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <Gavel className="w-4 h-4" />
                                            Institutional Verdict
                                        </h5>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <button className="flex flex-col items-center justify-center p-6 border border-emerald-500/20 bg-emerald-500/5 rounded-2xl hover:bg-emerald-500/10 transition-all group">
                                                <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-3 group-hover:scale-110 transition-transform" />
                                                <span className="text-sm font-bold text-emerald-500 mb-1">Affirm Admin</span>
                                                <span className="text-[10px] text-emerald-500/60 uppercase tracking-widest font-black leading-none mt-1">Approve Proposal</span>
                                            </button>
                                            <button className="flex flex-col items-center justify-center p-6 border border-red-500/20 bg-red-500/5 rounded-2xl hover:bg-red-500/10 transition-all group">
                                                <XCircle className="w-6 h-6 text-red-500 mb-3 group-hover:scale-110 transition-transform" />
                                                <span className="text-sm font-bold text-red-500 mb-1">Override Decision</span>
                                                <span className="text-[10px] text-red-500/60 uppercase tracking-widest font-black leading-none mt-1">Root Countermand</span>
                                            </button>
                                            <button className="flex flex-col items-center justify-center p-6 border border-zinc-700/50 bg-zinc-800/20 rounded-2xl hover:bg-zinc-800/40 transition-all group">
                                                <MessageCircle className="w-6 h-6 text-zinc-400 mb-3 group-hover:scale-110 transition-transform" />
                                                <span className="text-sm font-bold text-zinc-300 mb-1">Remand Case</span>
                                                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black leading-none mt-1">Request Guidance</span>
                                            </button>
                                        </div>
                                    </section>

                                    <div className="pt-6 border-t border-zinc-900/50">
                                        <div className="flex items-center gap-3 text-zinc-600">
                                            <Clock className="w-4 h-4" />
                                            <span className="text-[11px] font-bold uppercase tracking-widest">Average response time for {selectedEscalation.priority} cases: 4.2 hours</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-full min-h-[500px] border border-dashed border-zinc-900 rounded-3xl flex flex-col items-center justify-center text-center p-10">
                                <div className="w-20 h-20 bg-zinc-900/50 rounded-full flex items-center justify-center mb-6">
                                    <Scale className="w-10 h-10 text-zinc-700" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-500 tracking-tight">Select an escalation case for review</h3>
                                <p className="text-zinc-600 text-xs mt-2 uppercase tracking-widest max-w-xs leading-relaxed">
                                    Final institutional verdicts are permanent and immutable within the audit log.
                                </p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
