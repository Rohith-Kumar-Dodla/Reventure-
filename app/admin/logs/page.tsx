"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ClipboardList,
    ShieldAlert,
    UserCheck,
    FileWarning,
    Trash2,
    Search,
    Filter,
    Clock,
    User
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const logTypes = ["All Actions", "User Auth", "Verifications", "Collaborations", "Policy Enforcement"];

const logs = [
    { id: 1, action: "Approved Founder", target: "Alex Rivera", admin: "Rohith Admin", time: "2024-01-27 10:15", type: "success", category: "Verifications" },
    { id: 2, action: "Suspended Startup", target: "EcoFlow", admin: "System", time: "2024-01-27 09:30", type: "danger", category: "Policy Enforcement", note: "Verification backlog exceeded" },
    { id: 3, action: "Collaboration Approved", target: "TechFlow x Nexa", admin: "Rohith Admin", time: "2024-01-27 08:45", type: "success", category: "Collaborations" },
    { id: 4, action: "Admin Login", target: "Admin Console", admin: "Rohith Admin", time: "2024-01-27 08:00", type: "info", category: "User Auth", note: "IP: 103.24.12.5" },
    { id: 5, action: "Requested Changes", target: "Marcus Thorne", admin: "Rohith Admin", time: "2024-01-26 16:45", type: "warning", category: "Verifications" },
    { id: 6, action: "Approved Investor", target: "Elena Rodriguez", admin: "Super Admin", time: "2024-01-26 14:20", type: "success", category: "Verifications" },
    { id: 7, action: "Suspicious Login", target: "Admin Panel", admin: "System", time: "2024-01-26 02:10", type: "danger", category: "User Auth", note: "IP: 192.168.1.1 (Unauthorized location)" },
];

export default function AdminLogsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Audit & Activity Logs</h2>
                    <p className="text-slate-400">Filterable history of all platform interactions for scaling governance.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                            placeholder="Search by user, ID..."
                            className="bg-slate-900 border-slate-800 pl-9 w-64 text-sm text-white"
                        />
                    </div>
                    <Button variant="outline" className="border-slate-800 text-slate-400">
                        <Filter className="w-4 h-4 mr-2" /> Filter
                    </Button>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 pb-2">
                {logTypes.map((type) => (
                    <button
                        key={type}
                        className={cn(
                            "px-4 py-1.5 rounded-full text-xs font-medium border transition-all",
                            type === "All Actions"
                                ? "bg-blue-600/10 border-blue-600/50 text-blue-400"
                                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                        )}
                    >
                        {type}
                    </button>
                ))}
            </div>

            {/* Verification Backlog Alert */}
            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 flex gap-4 items-center">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <FileWarning className="w-5 h-5" />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-bold text-white">System Bottleneck: Verification Backlog</p>
                    <p className="text-xs text-slate-400">14 Founder applications have been pending for more than 72 hours. This affects platform trust metrics.</p>
                </div>
                <button className="px-4 py-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-bold rounded-lg hover:bg-amber-500/20 transition-colors">
                    View Backlog
                </button>
            </div>

            {/* Audit Trail */}
            <Card className="bg-[#1E293B]/50 border-slate-800 overflow-hidden">
                <CardHeader className="border-b border-slate-800 flex flex-row items-center justify-between py-4">
                    <CardTitle className="text-lg text-white flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-blue-500" />
                        Comprehensive Audit Trail
                    </CardTitle>
                    <div className="flex gap-4">
                        <span className="text-xs text-slate-500 self-center">Showing last 24 hours</span>
                        <button className="text-xs text-red-400/70 hover:text-red-400 flex items-center gap-1 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                            Purge Records (Super Admin)
                        </button>
                    </div>
                </CardHeader>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/30 border-b border-slate-800 font-medium">
                            <tr>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest whitespace-nowrap">Time & Date</th>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest">Actor</th>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest">Type</th>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest">Action</th>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest">Target Entity</th>
                                <th className="px-6 py-4 text-xs text-slate-500 uppercase tracking-widest">Parameters</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {logs.map((log) => (
                                <tr key={log.id} className="hover:bg-slate-800/20 transition-colors">
                                    <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                                        <div className="flex items-center gap-2 font-mono">
                                            <Clock className="w-3.5 h-3.5 text-slate-600" />
                                            {log.time}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-300">
                                            <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px]">
                                                {log.admin === "System" ? <ShieldAlert className="w-3 h-3 text-red-500" /> : <User className="w-3 h-3 text-blue-500" />}
                                            </div>
                                            <span className="font-medium">{log.admin}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tight border-slate-800 text-slate-500">
                                            {log.category}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium">
                                        <span className={cn(
                                            log.type === 'success' ? 'text-emerald-500' :
                                                log.type === 'danger' ? 'text-red-500' :
                                                    log.type === 'info' ? 'text-blue-500' : 'text-amber-500'
                                        )}>
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-white font-semibold whitespace-nowrap">
                                        {log.target}
                                    </td>
                                    <td className="px-6 py-4 text-xs text-slate-500 max-w-xs truncate italic">
                                        {log.note || "--"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
