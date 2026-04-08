"use client";

import { useState } from "react";
import {
    Lock,
    Unlock,
    Power,
    AlertTriangle,
    ShieldAlert,
    Users,
    Zap,
    Globe,
    Server,
    Smartphone,
    Database,
    Shield
} from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export default function PlatformControls() {
    const [controls, setControls] = useState({
        registrations: true,
        investorAccess: true,
        collaborations: true,
        maintenanceMode: false,
    });

    const toggleControl = (key: keyof typeof controls) => {
        // In a real app, this would require 2FA confirmation for most switches
        if (confirm(`Are you certain you want to ${controls[key] ? 'DEACTIVATE' : 'ACTIVATE'} this platform subsystem?`)) {
            setControls({ ...controls, [key]: !controls[key] });
        }
    };

    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">System Controls</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Critical platform-level overrides and subsystem management.</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <ShieldAlert className="w-4 h-4 text-red-500" />
                    <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Master Override Enabled</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Global Access Subsystems */}
                <div className="space-y-6">
                    <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Access Subsystems
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                        <ControlCard
                            title="Global Registration Flow"
                            desc="Controls the ability for new founders and investors to initiate onboarding."
                            icon={Users}
                            active={controls.registrations}
                            onToggle={() => toggleControl('registrations')}
                        />
                        <ControlCard
                            title="Investor Ecosystem Access"
                            desc="Global switch for investor-side dashboards and capital deployment features."
                            icon={Shield}
                            active={controls.investorAccess}
                            onToggle={() => toggleControl('investorAccess')}
                        />
                        <ControlCard
                            title="Collaboration Engine"
                            desc="Platform-wide ability to initiate, edit, or finalize startup collaborations."
                            icon={Zap}
                            active={controls.collaborations}
                            onToggle={() => toggleControl('collaborations')}
                        />
                    </div>
                </div>

                {/* Infrastructure & Emergency */}
                <div className="space-y-6">
                    <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                        <Server className="w-4 h-4" />
                        Infrastructure Matrix
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                        <div className={cn(
                            "p-8 rounded-3xl border transition-all relative overflow-hidden",
                            controls.maintenanceMode
                                ? "bg-red-500/10 border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.1)]"
                                : "bg-zinc-900/20 border-zinc-800/60"
                        )}>
                            <div className="flex items-start justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-14 h-14 rounded-2xl flex items-center justify-center border transition-all",
                                        controls.maintenanceMode ? "bg-red-500 text-white border-red-400" : "bg-zinc-950 text-zinc-500 border-zinc-900"
                                    )}>
                                        <Power className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white tracking-tight">Institutional Maintenance</h4>
                                        <p className="text-zinc-500 text-xs mt-1 font-medium">Global platform lock for emergency or scheduled updates.</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toggleControl('maintenanceMode')}
                                    className={cn(
                                        "px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                                        controls.maintenanceMode ? "bg-red-500 text-white hover:bg-red-600" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                                    )}
                                >
                                    {controls.maintenanceMode ? 'ACTIVE' : 'TRIGGER'}
                                </button>
                            </div>

                            <div className="p-4 bg-zinc-950/50 border border-zinc-900 rounded-xl flex items-start gap-4">
                                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                <p className="text-[11px] text-zinc-500 leading-relaxed">
                                    <span className="text-amber-500 font-bold uppercase tracking-widest mr-2 underline">Warning:</span>
                                    Triggering maintenance mode will immediately terminate all active user sessions globally and show a technical standby page. Substantial UX impact.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 bg-zinc-950/50 border border-zinc-900 rounded-2xl">
                                <Database className="w-5 h-5 text-zinc-700 mb-4" />
                                <h5 className="text-xs font-bold text-white uppercase tracking-tight mb-1">Data Replication</h5>
                                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Synchronized</p>
                            </div>
                            <div className="p-6 bg-zinc-950/50 border border-zinc-900 rounded-2xl">
                                <Smartphone className="w-5 h-5 text-zinc-700 mb-4" />
                                <h5 className="text-xs font-bold text-white uppercase tracking-tight mb-1">Mobile Interface</h5>
                                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Operational</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ControlCard({ title, desc, icon: Icon, active, onToggle }: any) {
    return (
        <div className={cn(
            "p-6 rounded-2xl border transition-all flex items-center justify-between group",
            active ? "bg-zinc-900/30 border-zinc-800/60" : "bg-zinc-950/20 border-zinc-900/40 opacity-60"
        )}>
            <div className="flex items-center gap-5">
                <div className={cn(
                    "w-12 h-12 rounded-xl border flex items-center justify-center transition-all",
                    active ? "bg-white/5 border-white/10 text-white" : "bg-zinc-950 border-zinc-900 text-zinc-800"
                )}>
                    <Icon className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-zinc-200 tracking-tight group-hover:text-white transition-colors">{title}</h4>
                    <p className="text-[11px] text-zinc-600 font-medium max-w-xs">{desc}</p>
                </div>
            </div>

            <button
                onClick={onToggle}
                className={cn(
                    "relative w-14 h-8 rounded-full transition-all flex items-center px-1",
                    active ? "bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]" : "bg-zinc-900"
                )}
            >
                <div className={cn(
                    "w-6 h-6 rounded-full transition-all shadow-xl",
                    active ? "translate-x-6 bg-emerald-500" : "bg-zinc-700"
                )} />
            </button>
        </div>
    );
}
