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
    Linkedin,
    Globe,
    Briefcase,
    Shield,
    AlertCircle,
    ExternalLink,
    Zap
} from "lucide-react";

import { cn } from "@/lib/utils";

// Mock data for investors with Phase 2 signals
const initialInvestors = [
    {
        id: "1",
        name: "Elena Rodriguez",
        firm: "Nexus Ventures",
        role: "Managing Partner",
        status: "Verified",
        linkedin: "linkedin.com/in/elena-nexus",
        website: "nexusventures.vc",
        type: "VC Firm",
        signals: { activity: "High", consistency: "Stable", avgResponse: "4h" },
        accessLimit: false
    },
    {
        id: "2",
        name: "James Wilson",
        firm: "Individual Angel",
        role: "Angel Investor",
        status: "Pending",
        linkedin: "linkedin.com/in/jwilson-invest",
        website: "jwilson.io",
        type: "Angel",
        signals: { activity: "Moderate", consistency: "Stable", avgResponse: "24h" },
        accessLimit: false
    },
    {
        id: "3",
        name: "Satoshi Nakamoto",
        firm: "Block Capital",
        role: "Partner",
        status: "Verified",
        linkedin: "linkedin.com/in/snakamoto",
        website: "blockcap.com",
        type: "Institutional",
        signals: { activity: "Low", consistency: "Irregular", avgResponse: "3d" },
        accessLimit: true
    },
];

export default function InvestorVerificationPage() {
    const [investors, setInvestors] = useState(initialInvestors);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [selectedInvestor, setSelectedInvestor] = useState<any>(null);
    const [adminNote, setAdminNote] = useState("");

    const filteredInvestors = investors.filter(i =>
        i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.firm.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelect = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredInvestors.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredInvestors.map(i => i.id));
        }
    };

    const handleBulkAction = (action: string) => {
        const updatedInvestors = investors.map(i => {
            if (selectedIds.includes(i.id)) {
                if (action === "Verify") return { ...i, status: "Verified" };
                if (action === "Restrict") return { ...i, accessLimit: true };
                if (action === "Restore") return { ...i, accessLimit: false };
            }
            return i;
        });
        setInvestors(updatedInvestors);
        setSelectedIds([]);
    };

    const handleAction = (status: string) => {
        if (!selectedInvestor) return;

        const updatedInvestors = investors.map(i =>
            i.id === selectedInvestor.id ? { ...i, status } : i
        );
        setInvestors(updatedInvestors);
        setSelectedInvestor(null);
        setAdminNote("");
    };

    const toggleAccess = (id: string) => {
        setInvestors(investors.map(i =>
            i.id === id ? { ...i, accessLimit: !i.accessLimit } : i
        ));
        if (selectedInvestor?.id === id) {
            setSelectedInvestor({ ...selectedInvestor, accessLimit: !selectedInvestor.accessLimit });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Investor Network</h2>
                    <p className="text-slate-400">Scale investor verification and engagement oversight for ReVenture.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                            placeholder="Search investors..."
                            className="bg-slate-900 border-slate-800 pl-9 w-64 text-sm focus:ring-emerald-500/20 text-white"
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
                <div className="p-4 bg-emerald-600/10 border border-emerald-600/20 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-emerald-400">{selectedIds.length} investors selected</span>
                        <div className="h-4 w-px bg-emerald-600/20" />
                        <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleBulkAction("Verify")} className="bg-emerald-600 hover:bg-emerald-500 h-8 text-xs text-white border-none">Bulk Verify</Button>
                            <Button size="sm" onClick={() => handleBulkAction("Restrict")} variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 h-8 text-xs">Bulk Restrict</Button>
                            <Button size="sm" onClick={() => handleBulkAction("Restore")} variant="outline" className="border-blue-500/50 text-blue-500 hover:bg-blue-500/10 h-8 text-xs">Bulk Restore</Button>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])} className="text-slate-500 hover:text-white h-8">Cancel</Button>
                </div>
            )}

            {/* Investors Table */}
            <Card className="bg-[#1E293B]/50 border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-900/50 border-b border-slate-800">
                            <tr>
                                <th className="px-6 py-4 w-10">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-emerald-600 focus:ring-emerald-500/20"
                                        checked={selectedIds.length === filteredInvestors.length && filteredInvestors.length > 0}
                                        onChange={toggleSelectAll}
                                    />
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Investor & Firm</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Activity Signals</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Access Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredInvestors.map((investor) => (
                                <tr key={investor.id} className={cn(
                                    "hover:bg-slate-800/30 transition-colors",
                                    selectedIds.includes(investor.id) && "bg-emerald-600/5"
                                )}>
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-emerald-600 focus:ring-emerald-500/20"
                                            checked={selectedIds.includes(investor.id)}
                                            onChange={() => toggleSelect(investor.id)}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                                                <Briefcase className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-semibold text-white">{investor.name}</p>
                                                    {investor.status === 'Verified' && (
                                                        <Badge className="bg-emerald-500/10 text-emerald-500 border-none text-[8px] h-3.5 px-1 uppercase whitespace-nowrap">Verified</Badge>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500">{investor.firm}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-6">
                                            <div className="space-y-1">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Activity</p>
                                                <span className={`text-[10px] font-bold ${investor.signals.activity === 'High' ? 'text-emerald-500' :
                                                    investor.signals.activity === 'Moderate' ? 'text-blue-500' : 'text-amber-500'
                                                    }`}>
                                                    {investor.signals.activity}
                                                </span>
                                            </div>
                                            <div className="w-px h-6 bg-slate-800" />
                                            <div className="space-y-1">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Res. Time</p>
                                                <span className="text-[10px] font-bold text-slate-300">
                                                    {investor.signals.avgResponse}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {investor.accessLimit ? (
                                            <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/5 uppercase text-[9px]">Restricted</Badge>
                                        ) : (
                                            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/5 uppercase text-[9px]">Full Access</Badge>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-emerald-500 hover:text-white hover:bg-emerald-600 transition-all font-bold text-xs"
                                            onClick={() => setSelectedInvestor(investor)}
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

            {selectedInvestor && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <Card className="w-full max-w-4xl bg-[#1E293B] border-slate-700 shadow-2xl">
                        <CardHeader className="border-b border-slate-800 flex flex-row items-center justify-between pb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-emerald-600/20 flex items-center justify-center text-emerald-500 border border-emerald-500/30">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                <div>
                                    <CardTitle className="text-2xl text-white">{selectedInvestor.name}</CardTitle>
                                    <p className="text-slate-400">{selectedInvestor.role} • {selectedInvestor.firm}</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-slate-400 hover:text-white" onClick={() => setSelectedInvestor(null)}>
                                <XCircle className="w-6 h-6" />
                            </Button>
                        </CardHeader>
                        <CardContent className="py-8 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <section className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Investment Signal Monitor</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Activity Consistency</p>
                                                <p className="text-xl font-bold text-white mt-1">{selectedInvestor.signals.consistency}</p>
                                            </div>
                                            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">Network Engagement</p>
                                                <p className="text-xl font-bold text-white mt-1">{selectedInvestor.signals.activity}</p>
                                            </div>
                                        </div>
                                    </section>

                                    <section className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Platform Access Controls</h3>
                                        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-white">Dealflow Visibility</p>
                                                    <p className="text-xs text-slate-500">Allow investor to browse and request introductions</p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant={selectedInvestor.accessLimit ? "outline" : "danger"}
                                                    className={selectedInvestor.accessLimit ? "border-emerald-500 text-emerald-500 hover:bg-emerald-500/10" : "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border-red-500/20"}
                                                    onClick={() => toggleAccess(selectedInvestor.id)}
                                                >
                                                    {selectedInvestor.accessLimit ? "Restore Access" : "Limit Access"}
                                                </Button>
                                            </div>
                                        </div>
                                    </section>
                                </div>

                                <div className="space-y-6">
                                    <section className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Verification Channels</h3>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                                                <div className="flex items-center gap-3">
                                                    <Linkedin className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                                                    <span className="text-sm text-slate-300 group-hover:text-white">LinkedIn Profile</span>
                                                </div>
                                                <ExternalLink className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                                                <div className="flex items-center gap-3">
                                                    <Globe className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
                                                    <span className="text-sm text-slate-300 group-hover:text-white">Firm Website</span>
                                                </div>
                                                <ExternalLink className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                        </div>
                                    </section>

                                    <section className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Internal Reputation Registry</h3>
                                        <textarea
                                            className="w-full h-32 bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-300 text-sm focus:ring-1 focus:ring-emerald-500 outline-none resize-none"
                                            placeholder="Log notes about this investor's track record and behavior..."
                                            value={adminNote}
                                            onChange={(e) => setAdminNote(e.target.value)}
                                        />
                                        <div className="flex gap-2">
                                            <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11" onClick={() => handleAction("Verified")}>
                                                Update Credentials
                                            </Button>
                                            <Button variant="outline" className="border-slate-700 h-11 text-slate-400 hover:text-white" onClick={() => setSelectedInvestor(null)}>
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
