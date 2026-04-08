"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Search,
    Filter,
    XCircle,
    FileText,
    ExternalLink,
    User
} from "lucide-react";

import { cn } from "@/lib/utils";

// Mock data for founders with Phase 2 signals
const initialFounders = [
    {
        id: "1",
        name: "Alex Rivera",
        startup: "Solaris Energy",
        email: "alex@solaris.com",
        status: "Verified",
        appliedDate: "2024-01-20",
        documents: ["Registration.pdf", "PitchDeck.pdf"],
        teamSize: 4,
        signals: { engagement: "High", responseTime: "2h", consistency: "Stable" },
        accessLimit: false
    },
    {
        id: "2",
        name: "Sarah Chen",
        startup: "Lumina AI",
        email: "sarah@lumina.ai",
        status: "Pending",
        appliedDate: "2024-01-21",
        documents: ["Inc_Cert.pdf", "Summary.pdf"],
        teamSize: 2,
        signals: { engagement: "Stable", responseTime: "12h", consistency: "Stable" },
        accessLimit: false
    },
    {
        id: "3",
        name: "Marcus Thorne",
        startup: "Nebula Robotics",
        email: "marcus@nebula.io",
        status: "Verified",
        appliedDate: "2024-01-18",
        documents: ["Pitch.pdf"],
        teamSize: 6,
        signals: { engagement: "Inactive", responseTime: "3d", consistency: "Declining" },
        accessLimit: true
    },
];

export default function FounderVerificationPage() {
    const [founders, setFounders] = useState(initialFounders);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [selectedFounder, setSelectedFounder] = useState<any>(null);
    const [adminNote, setAdminNote] = useState("");

    const filteredFounders = founders.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.startup.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelect = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredFounders.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredFounders.map(f => f.id));
        }
    };

    const handleBulkAction = (action: string) => {
        const updatedFounders = founders.map(f => {
            if (selectedIds.includes(f.id)) {
                if (action === "Verify") return { ...f, status: "Verified" };
                if (action === "Restrict") return { ...f, accessLimit: true };
                if (action === "Restore") return { ...f, accessLimit: false };
            }
            return f;
        });
        setFounders(updatedFounders);
        setSelectedIds([]);
    };

    const handleAction = (status: string) => {
        if (!selectedFounder) return;

        const updatedFounders = founders.map(f =>
            f.id === selectedFounder.id ? { ...f, status } : f
        );
        setFounders(updatedFounders);
        setSelectedFounder(null);
        setAdminNote("");
    };

    const toggleAccess = (id: string) => {
        setFounders(founders.map(f =>
            f.id === id ? { ...f, accessLimit: !f.accessLimit } : f
        ));
        if (selectedFounder?.id === id) {
            setSelectedFounder({ ...selectedFounder, accessLimit: !selectedFounder.accessLimit });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Founder Ecosystem</h2>
                    <p className="text-slate-400">Scale operations with bulk controls and ecosystem intelligence.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                            placeholder="Search founders..."
                            className="bg-slate-900 border-slate-800 pl-9 w-64 text-sm focus:ring-blue-500/20 text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="outline" className="border-slate-800 bg-slate-900 text-slate-400 hover:text-white">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </Button>
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedIds.length > 0 && (
                <div className="p-4 bg-blue-600/10 border border-blue-600/20 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-blue-400">{selectedIds.length} founders selected</span>
                        <div className="h-4 w-px bg-blue-600/20" />
                        <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleBulkAction("Verify")} className="bg-blue-600 hover:bg-blue-500 h-8 text-xs">Bulk Verify</Button>
                            <Button size="sm" onClick={() => handleBulkAction("Restrict")} variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 h-8 text-xs">Bulk Restrict</Button>
                            <Button size="sm" onClick={() => handleBulkAction("Restore")} variant="outline" className="border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10 h-8 text-xs">Bulk Restore</Button>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])} className="text-slate-500 hover:text-white h-8">Cancel</Button>
                </div>
            )}

            {/* Founders Table */}
            <Card className="bg-[#1E293B]/50 border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-900/50 border-b border-slate-800">
                            <tr>
                                <th className="px-6 py-4 w-10">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500/20"
                                        checked={selectedIds.length === filteredFounders.length && filteredFounders.length > 0}
                                        onChange={toggleSelectAll}
                                    />
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Founder & Startup</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Activity Signals</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Access Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredFounders.map((founder) => (
                                <tr key={founder.id} className={cn(
                                    "hover:bg-slate-800/30 transition-colors",
                                    selectedIds.includes(founder.id) && "bg-blue-600/5"
                                )}>
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500/20"
                                            checked={selectedIds.includes(founder.id)}
                                            onChange={() => toggleSelect(founder.id)}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                                                <User className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-semibold text-white">{founder.name}</p>
                                                    {founder.status === 'Verified' && (
                                                        <Badge className="bg-blue-500/10 text-blue-500 border-none text-[8px] h-3.5 px-1 uppercase">Verified</Badge>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500">{founder.startup}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-6">
                                            <div className="space-y-1">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Engagement</p>
                                                <span className={`text-[10px] font-bold ${founder.signals.engagement === 'High' ? 'text-emerald-500' :
                                                    founder.signals.engagement === 'Stable' ? 'text-blue-500' : 'text-amber-500'
                                                    }`}>
                                                    {founder.signals.engagement}
                                                </span>
                                            </div>
                                            <div className="w-px h-6 bg-slate-800" />
                                            <div className="space-y-1">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Res. Time</p>
                                                <span className="text-[10px] font-bold text-slate-300">
                                                    {founder.signals.responseTime}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {founder.accessLimit ? (
                                            <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/5 uppercase text-[9px]">Restricted</Badge>
                                        ) : (
                                            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/5 uppercase text-[9px]">Full Access</Badge>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-blue-500 hover:text-white hover:bg-blue-600 transition-all font-bold text-xs"
                                            onClick={() => setSelectedFounder(founder)}
                                        >
                                            Audit Entry
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {selectedFounder && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <Card className="w-full max-w-4xl bg-[#1E293B] border-slate-700 shadow-2xl">
                        <CardHeader className="border-b border-slate-800 flex flex-row items-center justify-between pb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-500 border border-blue-500/30">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <CardTitle className="text-2xl text-white">{selectedFounder.name}</CardTitle>
                                    <p className="text-slate-400">{selectedFounder.startup} • {selectedFounder.email}</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-slate-400 hover:text-white" onClick={() => setSelectedFounder(null)}>
                                <XCircle className="w-6 h-6" />
                            </Button>
                        </CardHeader>
                        <CardContent className="py-8 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <section className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Ecosystem Activity (Signal Monitor)</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Engagement Score</p>
                                                <p className="text-xl font-bold text-white mt-1">{selectedFounder.signals.engagement}</p>
                                            </div>
                                            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Startup Responsiveness</p>
                                                <p className="text-xl font-bold text-white mt-1">{selectedFounder.signals.responseTime}</p>
                                            </div>
                                        </div>
                                    </section>

                                    <section className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Access & Controls</h3>
                                        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-white">Interaction Abilities</p>
                                                    <p className="text-xs text-slate-500">Allow messaging and collaboration requests</p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant={selectedFounder.accessLimit ? "outline" : "danger"}
                                                    className={selectedFounder.accessLimit ? "border-emerald-500 text-emerald-500 hover:bg-emerald-500/10" : "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border-red-500/20"}
                                                    onClick={() => toggleAccess(selectedFounder.id)}
                                                >
                                                    {selectedFounder.accessLimit ? "Restore Access" : "Limit Access"}
                                                </Button>
                                            </div>
                                        </div>
                                    </section>
                                </div>

                                <div className="space-y-6">
                                    <section className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Documents</h3>
                                        <div className="space-y-2">
                                            {selectedFounder.documents.map((doc: string) => (
                                                <div key={doc} className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                                                    <div className="flex items-center gap-3">
                                                        <FileText className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                                                        <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{doc}</span>
                                                    </div>
                                                    <ExternalLink className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            ))}
                                        </div>
                                    </section>

                                    <section className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Internal Observations</h3>
                                        <textarea
                                            className="w-full h-32 bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-300 text-sm focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                                            placeholder="Log notes about this founder for Phase 2 history..."
                                            value={adminNote}
                                            onChange={(e) => setAdminNote(e.target.value)}
                                        />
                                        <div className="flex gap-2">
                                            <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold h-11" onClick={() => handleAction("Verified")}>
                                                Update Status
                                            </Button>
                                            <Button variant="outline" className="border-slate-700 h-11 text-slate-400 hover:text-white" onClick={() => setSelectedFounder(null)}>
                                                Close
                                            </Button>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
