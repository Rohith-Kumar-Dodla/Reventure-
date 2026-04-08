"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Lock, ZapOff, Database, RotateCcw, AlertTriangle, Fingerprint, Power } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function CrisisManagement() {
    const [isLockingDown, setIsLockingDown] = useState(false);

    return (
        <div className="space-y-10">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Crisis Management</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Critical system-wide intervention and platform lockdown controls.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Fingerprint className="w-4 h-4" />
                        Verify Authority
                    </button>
                </div>
            </div>

            <div className="bg-red-500/5 border border-red-500/20 p-8 rounded-3xl mb-10 overflow-hidden relative">
                <div className="relative z-10 flex items-start gap-8">
                    <div className="p-4 bg-red-500/10 rounded-2xl">
                        <ShieldAlert className="w-10 h-10 text-red-500" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-red-500 mb-2 uppercase tracking-tighter">Emergency Protocol: GLOBAL LOCKDOWN</h3>
                        <p className="text-sm text-red-500/70 leading-relaxed max-w-2xl mb-8">
                            Initiating a global lockdown will instantly terminate all active sessions, freeze data mutations, and switch the platform to
                            a read-only state. This action is logged and requires multi-point confirmation.
                        </p>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setIsLockingDown(true)}
                                className="px-8 py-4 bg-red-500 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-all uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                            >
                                Trigger Platform Lockdown
                            </button>
                            <button className="px-8 py-4 bg-zinc-950 border border-zinc-800 text-zinc-400 rounded-xl text-xs font-bold hover:text-white transition-all uppercase tracking-widest">
                                Simulated Lockdown
                            </button>
                        </div>
                    </div>
                </div>
                <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-10">
                    <Lock className="w-64 h-64 text-red-500 rotate-12" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    {
                        title: "Interaction Kill-Switch",
                        icon: ZapOff,
                        desc: "Instantly disable messaging, collaboration requests, and document sharing system-wide.",
                        status: "ENABLED"
                    },
                    {
                        title: "Data Access Freeze",
                        icon: Database,
                        desc: "Put all databases into read-only mode to prevent corruption or data exfiltration during an event.",
                        status: "ENABLED"
                    },
                    {
                        title: "Version Rollback",
                        icon: RotateCcw,
                        desc: "Roll back global state to the last verified integrity checkpoint (6 hours ago).",
                        status: "READY"
                    },
                ].map((control, i) => (
                    <div key={i} className="bg-zinc-900/20 border border-zinc-800/50 p-8 rounded-3xl hover:border-zinc-700 transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl group-hover:border-zinc-700 transition-colors">
                                <control.icon className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
                            </div>
                            <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{control.status}</span>
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">{control.title}</h4>
                        <p className="text-xs text-zinc-500 font-medium leading-relaxed mb-8">{control.desc}</p>
                        <button className="w-full py-3 bg-zinc-950 border border-zinc-900 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white hover:border-zinc-700 transition-all">
                            Initialize Signal
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-8 bg-zinc-950 border border-zinc-900 rounded-3xl border-dashed">
                <div className="flex items-center gap-4 text-zinc-500 mb-6">
                    <AlertTriangle className="w-5 h-5" />
                    <h4 className="text-[10px] font-bold uppercase tracking-widest">Confirmed Incidents (Last 30 Days)</h4>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-zinc-900/10 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-6">
                            <p className="text-xs font-mono text-zinc-600">INC-291</p>
                            <div>
                                <h5 className="text-xs font-bold text-white">Anomalous API request surge from Node 4</h5>
                                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1 underline decoration-zinc-800 underline-offset-4">Resolution: Auto-throttled & IP Blocked</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-bold text-zinc-500">Jan 24, 14:20</span>
                    </div>
                    <p className="text-center text-[10px] text-zinc-700 font-bold uppercase tracking-widest pt-4">No other incidents detected</p>
                </div>
            </div>
        </div>
    );
}
