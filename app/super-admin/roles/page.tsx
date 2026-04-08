"use client";

import {
    Lock,
    Shield,
    Users,
    Key,
    Save,
    RotateCcw,
    CheckCircle2,
    XCircle,
    Info,
    ChevronDown,
    Settings2
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const permissionCategories = [
    {
        name: "Content Management",
        permissions: ["Approve Startups", "Reject Startups", "Edit Profiles", "Delete Content", "Moderate Comments"]
    },
    {
        name: "User Governance",
        permissions: ["Verify Founders", "Verify Investors", "Suspend Accounts", "Revoke Access", "Shadow Ban"]
    },
    {
        name: "Platform Oversight",
        permissions: ["View Audit Logs", "View Private DMs", "Export Data", "System Analytics", "Escalation Review"]
    },
    {
        name: "Monetization Control",
        permissions: ["Modify Plans", "Assign Tiers", "Override Limits", "View Revenue Config", "Refund Requests"]
    }
];

const roles = [
    { id: "R-ADM", name: "Standard Admin", color: "text-blue-500", active: true },
    { id: "R-MOD", name: "Content Moderator", color: "text-emerald-500", active: true },
    { id: "R-ANA", name: "System Analyst", color: "text-amber-500", active: true },
    { id: "R-SPT", name: "Support Lead", color: "text-purple-500", active: false }
];

export default function PermissionsMatrixPage() {
    const [selectedRole, setSelectedRole] = useState(roles[0]);
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 2000);
    };

    return (
        <div className="space-y-10 pb-20">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Lock className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Access Control Protocol</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Permissions Matrix</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Define EXACT capabilities for each Administrative node. Zero-trust by default; granular by design.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Settings2 className="w-4 h-4" />
                        Role Config
                    </button>
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
                    >
                        {isSaving ? "Synchronizing..." : <><Save className="w-4 h-4" /> Deploy Changes</>}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Role Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-2 mb-4">Select Node Class</h3>
                    <div className="space-y-2">
                        {roles.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => setSelectedRole(role)}
                                className={cn(
                                    "w-full p-4 rounded-xl border transition-all text-left group relative overflow-hidden",
                                    selectedRole.id === role.id
                                        ? "bg-zinc-900 border-zinc-700 text-white"
                                        : "bg-transparent border-zinc-900 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300"
                                )}
                            >
                                <div className="flex items-center justify-between relative z-10">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-mono text-zinc-600 mb-1">{role.id}</span>
                                        <span className="font-bold tracking-tight">{role.name}</span>
                                    </div>
                                    <ChevronDown className={cn("w-4 h-4 transition-transform", selectedRole.id === role.id ? "rotate-[-90deg]" : "rotate-0 opacity-0 group-hover:opacity-100")} />
                                </div>
                                {selectedRole.id === role.id && (
                                    <div className="absolute top-0 right-0 p-1">
                                        <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="p-6 bg-zinc-900/20 border border-dashed border-zinc-800 rounded-2xl mt-8">
                        <div className="flex items-center gap-2 mb-3">
                            <Info className="w-4 h-4 text-zinc-600" />
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status Note</span>
                        </div>
                        <p className="text-[11px] text-zinc-600 leading-relaxed font-medium">
                            Changes to the <span className="text-white">Permissions Matrix</span> take effect upon next session handshake for the target node.
                        </p>
                    </div>
                </div>

                {/* Permissions Grid */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden divide-y divide-zinc-900">
                        {permissionCategories.map((category) => (
                            <div key={category.name} className="p-8">
                                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-8">{category.name}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                    {category.permissions.map((perm) => (
                                        <div key={perm} className="flex items-center justify-between group">
                                            <div className="space-y-1">
                                                <p className="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">{perm}</p>
                                                <p className="text-[10px] text-zinc-600">Capability: Global / Cross-node</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked={perm.includes("View") || perm.includes("Review")} />
                                                <div className="w-11 h-6 bg-zinc-950 peer-focus:outline-none rounded-full peer border border-zinc-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-700 after:border-zinc-900 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white/10 peer-checked:after:bg-white peer-checked:border-white/20"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Restricted Actions Warning */}
                    <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-start gap-6">
                        <div className="w-10 h-10 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center shrink-0">
                            <Shield className="w-5 h-5 text-red-500 font-bold" />
                        </div>
                        <div>
                            <h5 className="text-red-500 font-bold text-sm tracking-tight mb-1">High-Risk Permission Warning</h5>
                            <p className="text-zinc-600 text-xs leading-relaxed font-bold">
                                Enabling "Delete Content" or "Revoke Access" allows permanent data state changes. These actions will always be flagged in the <span className="text-zinc-400">Governance Oversight</span> panel.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
