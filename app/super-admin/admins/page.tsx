"use client";

import { useState } from "react";
import {
    ShieldCheck,
    ShieldAlert,
    MoreHorizontal,
    UserPlus,
    Search,
    Filter,
    Activity,
    Lock,
    X,
    Trash2,
    Ban,
    ChevronRight,
    Search as SearchIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";

const admins = [
    { id: "ADM-001", name: "Aarav Sharma", email: "aarav@reventure.com", role: "Sr. Moderator", status: "Active", lastActive: "10 mins ago" },
    { id: "ADM-002", name: "Isha Gupta", email: "isha@reventure.com", role: "Compliance Lead", status: "Active", lastActive: "2 hours ago" },
    { id: "ADM-003", name: "Vikram Malhotra", email: "vikram@reventure.com", role: "Operations Admin", status: "Suspended", lastActive: "3 days ago" },
    { id: "ADM-004", name: "Ananya Iyer", email: "ananya@reventure.com", role: "Support Lead", status: "Active", lastActive: "Just now" },
];

export default function AdminManagement() {
    const [searchTerm, setSearchTerm] = useState("");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Personnel Management</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Control administrative access and institutional roles.</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest"
                >
                    <UserPlus className="w-4 h-4" />
                    Provision Admin
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96 group">
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search personnel by ID, name or email..."
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-700 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        <Filter className="w-4 h-4" />
                        Role: All
                    </button>
                    <button className="flex items-center gap-2 px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        Status: Active
                    </button>
                </div>
            </div>

            {/* Admins Table */}
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800/60 bg-zinc-950/50">
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Personnel ID</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Identity</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Institutional Role</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Status</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Last Signature</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/50">
                        {admins.map((admin) => (
                            <tr key={admin.id} className="hover:bg-zinc-900/40 transition-all group">
                                <td className="px-6 py-5">
                                    <span className="font-mono text-xs text-zinc-500">{admin.id}</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-xs font-bold text-zinc-400 group-hover:border-zinc-700 transition-colors">
                                            {admin.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-white transition-colors">{admin.name}</p>
                                            <p className="text-xs text-zinc-500">{admin.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-xs text-zinc-400 bg-zinc-900/50 px-3 py-1.5 rounded-md border border-zinc-800/50">
                                        {admin.role}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "w-1.5 h-1.5 rounded-full",
                                            admin.status === "Active" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]"
                                        )} />
                                        <span className={cn(
                                            "text-xs font-medium uppercase tracking-tight",
                                            admin.status === "Active" ? "text-emerald-500" : "text-red-500"
                                        )}>{admin.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-xs text-zinc-500">{admin.lastActive}</span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-500 hover:text-white hover:border-zinc-600 transition-all" title="View Logs">
                                            <Activity className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-500 hover:text-white hover:border-zinc-600 transition-all" title="Modify Permissions">
                                            <Lock className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-red-500/50 hover:text-red-500 hover:border-red-500/50 transition-all" title="Revoke Access">
                                            <Ban className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create Admin Modal Simulation */}
            <AnimatePresence>
                {isCreateModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                            onClick={() => setIsCreateModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                                        <UserPlus className="w-6 h-6 text-black" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white tracking-tight">Provision Personnel</h3>
                                        <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold mt-1">Institutional Access Level 2</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-zinc-500 hover:text-white transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Identity Name</label>
                                    <input type="text" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all" placeholder="Enter full name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Work Email</label>
                                    <input type="email" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all" placeholder="name@reventure.com" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Primary Role</label>
                                        <select className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all appearance-none cursor-pointer">
                                            <option>Sr. Moderator</option>
                                            <option>Compliance Lead</option>
                                            <option>Operations Admin</option>
                                            <option>Support Lead</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Secondary Role</label>
                                        <select className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all appearance-none cursor-pointer">
                                            <option>None</option>
                                            <option>Content Oversight</option>
                                            <option>System Auditor</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                                    <p className="text-[11px] text-amber-500/80 leading-relaxed font-medium">
                                        <ShieldAlert className="w-3 h-3 inline mr-1 mb-0.5" />
                                        Account provisioning requires the use of a hardware security key or 2FA setup upon first login. All actions under this identity will be permanently logged.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-all uppercase tracking-widest text-xs"
                                >
                                    Authorize Provisioning
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
