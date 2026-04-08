"use client";

import { motion } from "framer-motion";
import { Users, Building2, ShieldCheck, Plus, Search, ShieldAlert, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const partners = [
    { id: 1, name: "Y Combinator", type: "Accelerator", status: "Active", accessLevel: "Full Ecosystem", founders: 124, activeCollabs: 45 },
    { id: 2, name: "Station F", type: "Incubator", status: "Active", accessLevel: "Regional (EU)", founders: 82, activeCollabs: 12 },
    { id: 3, name: "DIFC Authority", type: "Gov Body", status: "Active", accessLevel: "Compliance Node", founders: 15, activeCollabs: 8 },
    { id: 4, name: "Techstars", type: "Accelerator", status: "Onboarding", accessLevel: "Restricted", founders: 0, activeCollabs: 0 },
];

export default function PartnerGovernance() {
    return (
        <div className="space-y-10">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Partner Governance</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Onboard strategic entities and define system-level interaction boundaries.</p>
                </div>
                <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Onboard Partner
                </button>
            </div>

            <div className="flex items-center gap-4 bg-zinc-900/30 border border-zinc-800/50 p-2 rounded-2xl">
                <div className="flex-1 flex items-center gap-3 px-4 py-2">
                    <Search className="w-5 h-5 text-zinc-600" />
                    <input
                        type="text"
                        placeholder="Search partners, types, or access scopes..."
                        className="bg-transparent border-none outline-none text-sm text-zinc-300 w-full placeholder:text-zinc-600"
                    />
                </div>
                <div className="flex items-center gap-2 px-4 border-l border-zinc-800">
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Filter by</span>
                    <select className="bg-transparent border-none outline-none text-xs font-bold text-zinc-400 cursor-pointer">
                        <option>All Types</option>
                        <option>Accelerator</option>
                        <option>Incubator</option>
                        <option>Government</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {partners.map((partner, index) => {
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={partner.id}
                            className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all group"
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl group-hover:border-zinc-700 transition-colors">
                                        <Building2 className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                                    </div>
                                    <span className={cn(
                                        "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter",
                                        partner.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-800 text-zinc-400"
                                    )}>
                                        {partner.status}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{partner.name}</h3>
                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">{partner.type}</p>

                                <div className="mt-8 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Scope</span>
                                        <span className="text-xs font-bold text-zinc-300">{partner.accessLevel}</span>
                                    </div>
                                    <div className="w-full h-px bg-zinc-800/50" />
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Founders</span>
                                        <span className="text-xs font-mono text-white">{partner.founders}</span>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full py-4 bg-zinc-950/50 border-t border-zinc-800 flex items-center justify-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white hover:bg-zinc-900/80 transition-all uppercase tracking-widest">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Review Access Permissions
                            </button>
                        </motion.div>
                    );
                })}
            </div>

            <div className="bg-amber-500/5 border border-amber-500/10 p-6 rounded-2xl flex items-start gap-5">
                <div className="p-3 bg-amber-500/10 rounded-xl">
                    <ShieldAlert className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-1">Founder Consent Protocol</h4>
                    <p className="text-xs text-amber-500/70 leading-relaxed max-w-3xl">
                        Strategic partners are restricted from bypassing individual founder consent. All mass-visibility or outreach experiments
                        must be approved through the Super Admin Strategic Panel before deployment to ensure ecosystem integrity.
                    </p>
                </div>
                <button className="ml-auto px-4 py-2 border border-amber-500/20 rounded-lg text-xs font-bold text-amber-500 hover:bg-amber-500/10 transition-all uppercase tracking-widest flex items-center gap-2 self-center">
                    Guidelines
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
