"use client";

import { useState } from "react";
import {
    Users,
    Briefcase,
    Rocket,
    Search as SearchIcon,
    Filter,
    Eye,
    ChevronRight,
    Search,
    ShieldCheck,
    Calendar,
    Link as LinkIcon,
    Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";

const allUsers = [
    { id: "USR-101", name: "David Chen", email: "david@lumos.io", type: "Founder", startup: "Lumos AI", status: "Verified", joined: "Jan 12, 2026" },
    { id: "USR-102", name: "Sarah Jenkins", email: "sarah@vertexcap.com", type: "Investor", startup: "Vertex Capital", status: "Verified", joined: "Jan 15, 2026" },
    { id: "USR-103", name: "Marcus Thorne", email: "marcus@nexus.sh", type: "Founder", startup: "Nexus Security", status: "Verified", joined: "Jan 18, 2026" },
    { id: "USR-104", name: "Elena Rodriguez", email: "elena@bluebolt.vc", type: "Investor", startup: "BlueBolt Ventures", status: "Verified", joined: "Jan 20, 2026" },
    { id: "USR-105", name: "Sam Wilson", email: "sam@orbit.tech", type: "Founder", startup: "Orbit Robotics", status: "Pending", joined: "Jan 22, 2026" },
];

export default function UserOversight() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [activeTab, setActiveTab] = useState("All Entities");

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Global Entity Oversight</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Read-only index of all institutional actors and startups.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        Snapshot Report
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-6 border-b border-zinc-900 overflow-x-auto no-scrollbar">
                {["All Entities", "Founders", "Investors", "Startups"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                            "pb-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative",
                            activeTab === tab ? "text-white" : "text-zinc-600 hover:text-zinc-400"
                        )}
                    >
                        {tab}
                        {activeTab === tab && (
                            <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                        )}
                    </button>
                ))}
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96 group">
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search entities by name, ID or ecosystem..."
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-700 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                    <Filter className="w-4 h-4" />
                    Advanced Filters
                </button>
            </div>

            {/* Users Table */}
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800/60 bg-zinc-950/50">
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Entity ID</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Primary Owner</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Affiliation</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Actor Level</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Registration</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] text-right">Observation</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/50">
                        {allUsers.map((user) => (
                            <tr key={user.id} className="hover:bg-zinc-900/40 transition-all group">
                                <td className="px-6 py-5">
                                    <span className="font-mono text-xs text-zinc-500">{user.id}</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-xs font-bold text-zinc-400 group-hover:border-zinc-700 transition-colors overflow-hidden">
                                            {user.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-white transition-colors">{user.name}</p>
                                            <p className="text-xs text-zinc-500">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-sm">
                                    <div className="flex items-center gap-2">
                                        {user.type === "Founder" ? <Rocket className="w-3.5 h-3.5 text-blue-500" /> : <Briefcase className="w-3.5 h-3.5 text-zinc-500" />}
                                        <span className="text-zinc-300 font-medium">{user.startup}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className={cn(
                                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter border",
                                        user.type === "Founder" ? "border-blue-500/20 text-blue-500 bg-blue-500/5" : "border-zinc-700 text-zinc-400 bg-zinc-800/50"
                                    )}>
                                        {user.type}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-xs text-zinc-500">{user.joined}</span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <button
                                        onClick={() => setSelectedUser(user)}
                                        className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-500 hover:text-white hover:border-zinc-600 transition-all"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Entity Detail Panel (Drawer Simulation) */}
            <AnimatePresence>
                {selectedUser && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
                            onClick={() => setSelectedUser(null)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 200 }}
                            className="fixed right-0 top-0 bottom-0 w-full max-w-xl z-50 bg-zinc-950 border-l border-zinc-800 shadow-2xl p-10 overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em]">Entity Intelligence Report</h3>
                                <button onClick={() => setSelectedUser(null)} className="p-2 text-zinc-500 hover:text-white transition-colors">
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex items-start gap-6 mb-10">
                                <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-2xl font-bold text-zinc-500">
                                    {selectedUser.name.split(' ').map((n: string) => n[0]).join('')}
                                </div>
                                <div className="flex-1 pt-1">
                                    <h4 className="text-2xl font-bold text-white mb-1">{selectedUser.name}</h4>
                                    <p className="text-zinc-500 mb-4">{selectedUser.email}</p>
                                    <div className="flex gap-3">
                                        <span className="text-[10px] font-bold px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full uppercase tracking-tighter">Verified Actor</span>
                                        <span className="text-[10px] font-bold px-3 py-1 bg-zinc-900 text-zinc-500 border border-zinc-800 rounded-full uppercase tracking-tighter">{selectedUser.id}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <section>
                                    <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4" />
                                        Institutional Profile
                                    </h5>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                            <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">Organization</p>
                                            <p className="text-sm font-bold text-white tracking-tight">{selectedUser.startup}</p>
                                        </div>
                                        <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                            <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">Joined Date</p>
                                            <p className="text-sm font-bold text-white tracking-tight">{selectedUser.joined}</p>
                                        </div>
                                        <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                            <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">Verifying Admin</p>
                                            <p className="text-sm font-bold text-white tracking-tight">ADM-002 (Isha)</p>
                                        </div>
                                        <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                                            <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">Trust Score</p>
                                            <p className="text-sm font-bold text-emerald-500 tracking-tight">9.8 / 10</p>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Zap className="w-4 h-4" />
                                        Recent Activity Flow
                                    </h5>
                                    <div className="space-y-3 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-800">
                                        {[
                                            { action: "Updated Pitch Deck v2.4", date: "Jan 24, 14:20" },
                                            { action: "Initiated Collaboration (NEXUS)", date: "Jan 22, 09:12" },
                                            { action: "Security verification completed", date: "Jan 18, 11:45" },
                                        ].map((act, i) => (
                                            <div key={i} className="flex items-start gap-4 pl-8 relative">
                                                <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-zinc-700 border-4 border-zinc-950" />
                                                <div className="flex-1 bg-zinc-900/30 border border-zinc-800/40 p-3 rounded-lg">
                                                    <p className="text-xs font-bold text-zinc-300">{act.action}</p>
                                                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">{act.date}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            <div className="mt-12 p-6 border border-zinc-900 bg-zinc-950/50 rounded-2xl flex flex-col items-center text-center">
                                <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
                                    Direct interaction and data modification features are locked for the root oversight level in Phase 1.
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
