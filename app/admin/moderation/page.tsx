"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ShieldAlert,
    Search,
    Filter,
    AlertTriangle,
    History,
    UserX,
    Flag,
    ExternalLink,
    ChevronRight,
    Lock,
    Unlock,
    Info
} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger
} from "@/components/ui/sheet";

const reports = [
    {
        id: "REP-1042",
        type: "Misrepresentation",
        reporter: "Investor Nexus",
        target: "TechFlow AI",
        summary: "Inflated revenue figures in pitch deck.",
        status: "Pending",
        priority: "High",
        timestamp: "2h ago",
        logs: [
            { action: "Login", ip: "103.24.12.5", time: "2024-01-27 10:20" },
            { action: "Pitch Update", detail: "Revenue changed from $1M to $5M", time: "2024-01-27 09:15" }
        ]
    },
    {
        id: "REP-1038",
        type: "Spam",
        reporter: "Lumina AI",
        target: "Solaris Energy",
        summary: "Repetitive integration requests without context.",
        status: "Investigating",
        priority: "Medium",
        timestamp: "5h ago",
        logs: [
            { action: "Message Sent", to: "Lumina AI", time: "2024-01-27 08:00" },
            { action: "Message Sent", to: "TechFlow AI", time: "2024-01-27 08:05" }
        ]
    },
    {
        id: "REP-1035",
        type: "Policy Violation",
        reporter: "System Monitor",
        target: "Anonymous Founder",
        summary: "Attempted to share direct contact info in collaboration chat.",
        status: "Resolved",
        priority: "Low",
        timestamp: "1d ago",
        logs: []
    }
];

export default function ModerationPage() {
    const [selectedReport, setSelectedReport] = useState<any>(null);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Ecosystem Moderation</h2>
                    <p className="text-slate-400">Review reports, investigate activity logs, and enforce community standards.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-slate-800 text-slate-400 hover:text-white">
                        <History className="w-4 h-4 mr-2" /> Action History
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Reports List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search by ID, user or type..."
                                className="w-full bg-slate-950 border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                        <Button variant="ghost" className="text-slate-400">
                            <Filter className="w-4 h-4 mr-2" /> Filter
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {reports.map((report) => (
                            <Card key={report.id} className="bg-[#1E293B]/50 border-slate-800 hover:border-slate-700 transition-all">
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg ${report.priority === 'High' ? 'bg-red-500/10 text-red-500' :
                                                report.priority === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                                                    'bg-blue-500/10 text-blue-500'
                                                }`}>
                                                <Flag className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-mono text-slate-500">{report.id}</span>
                                                    <Badge variant="outline" className="text-[10px] uppercase border-slate-700 text-slate-400">
                                                        {report.type}
                                                    </Badge>
                                                </div>
                                                <h4 className="text-sm font-bold text-white mt-1">
                                                    Report on <span className="text-blue-400">{report.target}</span>
                                                </h4>
                                                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{report.summary}</p>
                                            </div>
                                        </div>
                                        <div className="text-right flex items-center gap-4">
                                            <div className="hidden md:block">
                                                <p className="text-xs text-slate-500">{report.timestamp}</p>
                                                <p className={`text-xs font-medium ${report.status === 'Resolved' ? 'text-emerald-500' : 'text-amber-500'
                                                    }`}>{report.status}</p>
                                            </div>
                                            <Sheet>
                                                <SheetTrigger asChild>
                                                    <Button
                                                        onClick={() => setSelectedReport(report)}
                                                        variant="ghost"
                                                        size="sm"
                                                        className="w-9 p-0 text-slate-500 hover:text-white"
                                                    >
                                                        <ChevronRight className="w-5 h-5" />
                                                    </Button>
                                                </SheetTrigger>
                                                <SheetContent className="bg-[#0F172A] border-slate-800 text-white sm:max-w-md w-full overflow-y-auto">
                                                    <SheetHeader className="mb-8">
                                                        <SheetTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                                            <ShieldAlert className="text-red-500" />
                                                            Investigation Desk
                                                        </SheetTitle>
                                                        <SheetDescription className="text-slate-400">
                                                            Case {selectedReport?.id}: {selectedReport?.type}
                                                        </SheetDescription>
                                                    </SheetHeader>

                                                    <div className="space-y-8 pb-8">
                                                        <section className="space-y-4">
                                                            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Entities Involved</h5>
                                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                                                                    <p className="text-[10px] text-slate-500 uppercase">Reporter</p>
                                                                    <p className="font-bold text-white">{selectedReport?.reporter}</p>
                                                                </div>
                                                                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                                                                    <p className="text-[10px] text-slate-500 uppercase">Target</p>
                                                                    <p className="font-bold text-white">{selectedReport?.target}</p>
                                                                </div>
                                                            </div>
                                                            <div className="p-4 bg-slate-900 rounded-xl border border-blue-500/20">
                                                                <p className="text-xs text-slate-300 leading-relaxed italic">
                                                                    "{selectedReport?.summary}"
                                                                </p>
                                                            </div>
                                                        </section>

                                                        <section className="space-y-4">
                                                            <div className="flex items-center justify-between">
                                                                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Activity Evidence</h5>
                                                                <Button variant="link" size="sm" className="text-blue-500 p-0 h-auto text-xs">View Full Logs</Button>
                                                            </div>
                                                            <div className="space-y-2">
                                                                {selectedReport?.logs.length > 0 ? (
                                                                    selectedReport?.logs.map((log: any, i: number) => (
                                                                        <div key={i} className="flex gap-3 text-xs p-2 rounded-lg bg-slate-800/30">
                                                                            <span className="text-slate-500 font-mono">{log.time.split(' ')[1]}</span>
                                                                            <span className="text-blue-400 font-bold">{log.action}</span>
                                                                            <span className="text-slate-300">{log.detail || log.ip}</span>
                                                                        </div>
                                                                    ))
                                                                ) : (
                                                                    <p className="text-xs text-slate-500 italic">No automated flags found for this period.</p>
                                                                )}
                                                            </div>
                                                        </section>

                                                        <section className="space-y-4 pt-4 border-t border-slate-800">
                                                            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Sanction Actions</h5>
                                                            <div className="space-y-2">
                                                                <Button variant="outline" className="w-full justify-start border-slate-700 gap-3 hover:bg-blue-500/10 hover:text-blue-400">
                                                                    <Info className="w-4 h-4" /> Issue Formal Warning
                                                                </Button>
                                                                <Button variant="outline" className="w-full justify-start border-slate-700 gap-3 hover:bg-amber-500/10 hover:text-amber-500">
                                                                    <Lock className="w-4 h-4" /> Temporary Restriction (7d)
                                                                </Button>
                                                                <Button variant="outline" className="w-full justify-start border-slate-700 gap-3 hover:bg-red-500/10 hover:text-red-500">
                                                                    <UserX className="w-4 h-4" /> Escalate to Super Admin
                                                                </Button>
                                                            </div>
                                                            <p className="text-[10px] text-slate-500 text-center">
                                                                All moderation actions are logged for audit purposes.
                                                            </p>
                                                        </section>
                                                    </div>
                                                </SheetContent>
                                            </Sheet>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Trust Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400">Reports Resolution Rate</span>
                                    <span className="text-emerald-500">92%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[92%]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400">Avg. Investigation Time</span>
                                    <span className="text-blue-500">4.5h</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[65%]" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Policy Shortcuts</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {["Code of Conduct", "Misrepresentation Policy", "Spam Definition", "Escalation Matrix"].map(policy => (
                                <button key={policy} className="flex items-center justify-between w-full p-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 transition-colors">
                                    {policy}
                                    <ExternalLink className="w-3 h-3 text-slate-500" />
                                </button>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
