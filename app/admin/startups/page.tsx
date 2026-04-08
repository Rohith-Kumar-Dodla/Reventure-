"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search,
    Filter,
    Rocket,
    Ban,
    MoreVertical,
    AlertCircle,
    CheckCircle2,
    Clock,
    ShieldAlert
} from "lucide-react";

import { cn } from "@/lib/utils";

// Mock data for startups
const initialStartups = [
    { id: "1", name: "Solaris Energy", founder: "Alex Rivera", stage: "Seed", industry: "CleanTech", status: "Active", collaborators: 3 },
    { id: "2", name: "Lumina AI", founder: "Sarah Chen", stage: "Pre-seed", industry: "AI/ML", status: "Active", collaborators: 1 },
    { id: "3", name: "Nebula Robotics", founder: "Marcus Thorne", stage: "Series A", industry: "Robotics", status: "Active", collaborators: 5 },
    { id: "4", name: "EcoFlow", founder: "Jane Doe", stage: "Seed", industry: "CleanTech", status: "Suspended", collaborators: 0 },
    { id: "5", name: "NeuralLink Clone", founder: "John Smith", stage: "Pre-seed", industry: "BioTech", status: "Active", collaborators: 2 },
];

export default function StartupControlPanel() {
    const [startups, setStartups] = useState(initialStartups);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [selectedStartup, setSelectedStartup] = useState<any>(null);
    const [suspensionReason, setSuspensionReason] = useState("");

    const filteredStartups = startups.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.industry.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelect = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredStartups.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredStartups.map(s => s.id));
        }
    };

    const handleBulkAction = (action: string) => {
        const updatedStartups = startups.map(s => {
            if (selectedIds.includes(s.id)) {
                if (action === "Suspend") return { ...s, status: "Suspended" };
                if (action === "Activate") return { ...s, status: "Active" };
            }
            return s;
        });
        setStartups(updatedStartups);
        setSelectedIds([]);
    };

    const toggleSuspension = (id: string, currentStatus: string) => {
        if (currentStatus === "Active" && !selectedStartup) {
            setSelectedStartup(startups.find(s => s.id === id));
            return;
        }

        const newStatus = currentStatus === "Active" ? "Suspended" : "Active";
        const updatedStartups = startups.map(s =>
            s.id === id ? { ...s, status: newStatus } : s
        );
        setStartups(updatedStartups);
        setSelectedStartup(null);
        setSuspensionReason("");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Startup Control Panel</h2>
                    <p className="text-slate-400">Phase 3: Administrative scaling and bulk ecosystem hygiene.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                            placeholder="Search by name or industry..."
                            className="bg-slate-900 border-slate-800 pl-9 w-72 text-sm text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedIds.length > 0 && (
                <div className="p-4 bg-indigo-600/10 border border-indigo-600/20 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-indigo-400">{selectedIds.length} startups selected</span>
                        <div className="h-4 w-px bg-indigo-600/20" />
                        <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleBulkAction("Suspend")} variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 h-8 text-xs">Bulk Suspend</Button>
                            <Button size="sm" onClick={() => handleBulkAction("Activate")} variant="outline" className="border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10 h-8 text-xs">Bulk Activate</Button>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])} className="text-slate-500 hover:text-white h-8">Cancel</Button>
                </div>
            )}

            {/* Startups Table */}
            <Card className="bg-[#1E293B]/50 border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 border-b border-slate-800">
                            <tr>
                                <th className="px-6 py-4 w-10">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500/20"
                                        checked={selectedIds.length === filteredStartups.length && filteredStartups.length > 0}
                                        onChange={toggleSelectAll}
                                    />
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-300">Startup</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-300">Stage & Industry</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-300">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-300">Collaborations</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredStartups.map((startup) => (
                                <tr key={startup.id} className={cn(
                                    "hover:bg-slate-800/30 transition-colors",
                                    selectedIds.includes(startup.id) && "bg-indigo-600/5"
                                )}>
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500/20"
                                            checked={selectedIds.includes(startup.id)}
                                            onChange={() => toggleSelect(startup.id)}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500 border border-indigo-500/20">
                                                <Rocket className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-white">{startup.name}</p>
                                                <p className="text-xs text-slate-500">Founder: {startup.founder}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <p className="text-sm text-slate-300">{startup.stage}</p>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest">{startup.industry}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${startup.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                                            }`}>
                                            {startup.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        {startup.collaborators} active
                                    </td>
                                    <td className="px-6 py-4">
                                        {startup.status === 'Active' ? (
                                            <Button
                                                variant="ghost"
                                                className="text-red-500 hover:text-red-400 hover:bg-red-500/10 h-8 px-2"
                                                onClick={() => toggleSuspension(startup.id, startup.status)}
                                            >
                                                <Ban className="w-4 h-4 mr-2" />
                                                Suspend
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="ghost"
                                                className="text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/10 h-8 px-2"
                                                onClick={() => toggleSuspension(startup.id, startup.status)}
                                            >
                                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                                Activate
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Suspension Reason Modal */}
            {selectedStartup && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <Card className="w-full max-w-md bg-[#1E293B] border-slate-700 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-xl text-white flex items-center gap-2">
                                <ShieldAlert className="w-6 h-6 text-red-500" />
                                Suspend {selectedStartup.name}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-slate-400">
                                Suspending a startup will prevent founders from accessing their dashboard and hide them from the discover feed.
                            </p>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300">Reason for Suspension</label>
                                <textarea
                                    className="w-full h-24 bg-slate-900 border border-slate-800 rounded-lg p-3 text-slate-300 text-sm outline-none focus:ring-1 focus:ring-red-500"
                                    placeholder="e.g. Terms of Service violation, Spam activity, etc."
                                    value={suspensionReason}
                                    onChange={(e) => setSuspensionReason(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button
                                    variant="ghost"
                                    className="flex-1 text-slate-400 hover:text-white"
                                    onClick={() => setSelectedStartup(null)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                    disabled={!suspensionReason}
                                    onClick={() => toggleSuspension(selectedStartup.id, selectedStartup.status)}
                                >
                                    Confirm Suspension
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
