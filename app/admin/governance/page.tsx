"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ShieldCheck,
    Scale,
    AlertCircle,
    FileText,
    Settings2,
    CheckCircle,
    XCircle,
    MessageSquare,
    History,
    Lock,
    ExternalLink,
    ChevronRight,
    Search,
    Filter
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger
} from "@/components/ui/sheet";

const platformRules = [
    { id: 1, title: "Anti-Misrepresentation", description: "Strict checks on revenue and user metrics during PIT.", status: "Active" },
    { id: 2, title: "Collaboration Integrity", description: "Prohibit sharing external contact details before verification.", status: "Active" },
    { id: 3, title: "Investor Credibility", description: "Mandatory double-verification for individual check sizes > $500k.", status: "Draft" },
];

const flags = [
    { id: "FLG-882", type: "Multiple Rejections", user: "Apex Founders", detail: "Rejected by 5 different investors in 24h.", severity: "Warning" },
    { id: "FLG-885", type: "Suspicious Pattern", user: "Quantum VC", detail: "Requesting private data from 10+ startups without NDA.", severity: "Critical" },
    { id: "FLG-887", type: "System Misuse", user: "DevNode", detail: "Attempted bulk messaging via script (unauthorized API activity).", severity: "High" },
];

const escalations = [
    {
        id: "ESC-772",
        subject: "Dispute: TechFlow vs Lumina",
        origin: "Moderation Desk",
        priority: "High",
        status: "Pending Super Admin",
        desc: "Alleged IP theft during collaboration. Requires legal review and platform sanctioning.",
        comments: [
            { author: "Admin Sarah", text: "Verified chat logs, evidence of shared source code found.", time: "2h ago" },
            { author: "Admin Mike", text: "Contacted both parties, Lumina claims prior ownership.", time: "5h ago" }
        ],
        logs: ["Case Opened", "Logs Fetched", "Escalated by Mike"]
    },
    {
        id: "ESC-765",
        subject: "Large Scale Misuse: Bot Infiltration",
        origin: "System Monitor",
        priority: "Critical",
        status: "Investigating",
        desc: "Cluster of 50+ accounts showing identical behavior patterns. Possible coordinated attack.",
        comments: [],
        logs: ["Anomaly Detected", "Auto-Flagged", "Under Review"]
    }
];

export default function GovernancePage() {
    const [selectedEscalation, setSelectedEscalation] = useState<any>(null);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Ecosystem Governance</h2>
                    <p className="text-slate-400">Scalable policy enforcement and Super Admin oversight.</p>
                </div>
                <div className="flex gap-3">
                    <Button className="bg-blue-600 hover:bg-blue-500 text-white border-none">
                        <Scale className="w-4 h-4 mr-2" /> Define New Rule
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Policy Enforcement & Flags */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Platform Rules UI */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-blue-500" />
                                Active Platform Rules
                            </CardTitle>
                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-white">
                                <Settings2 className="w-4 h-4" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {platformRules.map((rule) => (
                                <div key={rule.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-white">{rule.title}</span>
                                            <Badge variant="outline" className={cn(
                                                "text-[10px] uppercase",
                                                rule.status === 'Active' ? "text-emerald-500 border-emerald-500/20" : "text-amber-500 border-amber-500/20"
                                            )}>
                                                {rule.status}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-slate-500">{rule.description}</p>
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-blue-500 hover:text-blue-400">Edit</Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Triggered Flags */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-amber-500" />
                                Automated Policy Flags
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {flags.map((flag) => (
                                    <div key={flag.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:bg-slate-900 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className={cn(
                                                    "w-2 h-2 rounded-full",
                                                    flag.severity === 'Critical' ? "bg-red-500" :
                                                        flag.severity === 'High' ? "bg-orange-500" : "bg-amber-500"
                                                )} />
                                                <span className="text-xs font-bold text-white">{flag.type}</span>
                                            </div>
                                            <span className="text-[10px] font-mono text-slate-500">{flag.id}</span>
                                        </div>
                                        <p className="text-xs text-slate-300 font-medium mb-1">User: <span className="text-blue-400">{flag.user}</span></p>
                                        <p className="text-xs text-slate-500">{flag.detail}</p>
                                        <div className="mt-3 flex gap-2">
                                            <Button size="sm" variant="outline" className="h-7 text-[10px] border-slate-700">Dismiss</Button>
                                            <Button size="sm" className="h-7 text-[10px] bg-amber-600/10 text-amber-500 border border-amber-600/20 hover:bg-amber-600/20">Investigate</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Escalations Sidebar */}
                <div className="space-y-8">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-red-500" />
                                Super Admin Escalations
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {escalations.map((esc) => (
                                <div key={esc.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge variant="outline" className={cn(
                                            "text-[10px] font-bold uppercase",
                                            esc.priority === 'Critical' ? "text-red-500 border-red-500/20" : "text-amber-500 border-amber-500/20"
                                        )}>
                                            {esc.priority}
                                        </Badge>
                                        <span className="text-[10px] text-slate-500">{esc.status}</span>
                                    </div>
                                    <p className="text-sm font-bold text-white mb-1">{esc.subject}</p>
                                    <p className="text-xs text-slate-500 line-clamp-2 mb-3">{esc.desc}</p>
                                    <Sheet>
                                        <SheetTrigger asChild>
                                            <Button
                                                onClick={() => setSelectedEscalation(esc)}
                                                variant="outline"
                                                className="w-full text-xs h-8 border-slate-700 text-slate-300 hover:text-white"
                                            >
                                                Review Case
                                            </Button>
                                        </SheetTrigger>
                                        <SheetContent className="bg-[#0F172A] border-slate-800 text-white sm:max-w-xl w-full overflow-y-auto">
                                            <SheetHeader className="mb-8">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Badge variant="outline" className="text-red-500 border-red-500/20">SUPER ADMIN CASE</Badge>
                                                    <span className="text-xs text-slate-500 font-mono">{selectedEscalation?.id}</span>
                                                </div>
                                                <SheetTitle className="text-2xl font-bold text-white">
                                                    {selectedEscalation?.subject}
                                                </SheetTitle>
                                                <SheetDescription className="text-slate-400">
                                                    Originated from {selectedEscalation?.origin}
                                                </SheetDescription>
                                            </SheetHeader>

                                            <div className="space-y-8">
                                                <section className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                                                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Internal Assessment</h5>
                                                    <p className="text-sm text-slate-300 leading-relaxed">
                                                        {selectedEscalation?.desc}
                                                    </p>
                                                </section>

                                                <section className="space-y-4">
                                                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                                                        <MessageSquare className="w-4 h-4" />
                                                        Admin Comments & Collaboration
                                                    </h5>
                                                    <div className="space-y-3">
                                                        {selectedEscalation?.comments.map((comment: any, i: number) => (
                                                            <div key={i} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                                                                <div className="flex justify-between items-center mb-1">
                                                                    <span className="text-xs font-bold text-blue-400">{comment.author}</span>
                                                                    <span className="text-[10px] text-slate-500">{comment.time}</span>
                                                                </div>
                                                                <p className="text-xs text-slate-300">{comment.text}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <input
                                                            type="text"
                                                            placeholder="Add internal comment..."
                                                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                        />
                                                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Send</Button>
                                                    </div>
                                                </section>

                                                <section className="space-y-4">
                                                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Case Logs</h5>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedEscalation?.logs.map((log: string, i: number) => (
                                                            <div key={i} className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-400">
                                                                {log}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </section>

                                                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-800">
                                                    <Button variant="outline" className="border-red-500/20 text-red-500 hover:bg-red-500/10">
                                                        Reject Dispute
                                                    </Button>
                                                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                                        Approve Recommendation
                                                    </Button>
                                                </div>
                                            </div>
                                        </SheetContent>
                                    </Sheet>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Compliance & Legal</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button variant="ghost" className="w-full justify-between text-xs text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800">
                                Platform Disclaimers <ExternalLink className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" className="w-full justify-between text-xs text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800">
                                Policy Visibility Matrix <ExternalLink className="w-3 h-3" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
