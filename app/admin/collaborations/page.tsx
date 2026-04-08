"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Handshake,
    Rocket,
    Clock,
    Info,
    ArrowRight,
    Search,
    Filter,
    MoreVertical,
    Flag,
    MessageSquare,
    PauseCircle,
    CheckCircle2,
    AlertCircle,
    UserCircle2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

// Mock data for collaborations with enhanced Phase 2 fields
const initialCollaborations = [
    {
        id: "1",
        title: "Smart Grid Integration",
        startups: ["Solaris Energy", "TechFlow AI"],
        status: "In Progress",
        lifecycle: "Active",
        health: "Healthy",
        startDate: "2024-01-05",
        lastActivity: "2h ago",
        notes: [
            { author: "Admin", text: "Regular sync scheduled for next week.", date: "2024-01-20" }
        ],
        description: "Developing a decentralized energy management system using AI for grid balancing."
    },
    {
        id: "2",
        title: "Autonomous Delivery Pilot",
        startups: ["Nebula Robotics", "Lumina AI", "Swift Logistics"],
        status: "Planning",
        lifecycle: "Initiated",
        health: "Healthy",
        startDate: "2024-01-15",
        lastActivity: "1d ago",
        notes: [],
        description: "Testing last-mile autonomous delivery drones in urban environments."
    },
    {
        id: "3",
        title: "Eco-Friendly Supply Chain",
        startups: ["EcoFlow", "GreenPack"],
        status: "At Risk",
        lifecycle: "Paused",
        health: "Delayed",
        startDate: "2023-12-20",
        lastActivity: "5d ago",
        notes: [
            { author: "Admin", text: "Flagged due to lack of response from EcoFlow.", date: "2024-01-25" }
        ],
        description: "Implementing biodegradable packaging and carbon-neutral transit routes."
    },
];

const requests = [
    { id: "R1", from: "Quantum Labs", to: "DataShield", type: "Technical Integration", date: "3h ago" },
    { id: "R2", from: "BioCompute", to: "HealthStream", type: "Joint Venture", date: "5h ago" },
];

export default function CollaborationOversightPage() {
    const [activeTab, setActiveTab] = useState<"active" | "requests">("active");
    const [selectedCollab, setSelectedCollab] = useState<any>(null);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Collaboration Management</h2>
                    <p className="text-slate-400">Phase 2: Active lifecycle monitoring and ecosystem moderation.</p>
                </div>
                <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
                    <button
                        onClick={() => setActiveTab("active")}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === "active" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                            }`}
                    >
                        Active Lifecycles
                    </button>
                    <button
                        onClick={() => setActiveTab("requests")}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === "requests" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                            }`}
                    >
                        Requests Queue
                    </button>
                </div>
            </div>

            {activeTab === "active" ? (
                <div className="grid grid-cols-1 gap-4">
                    {initialCollaborations.map((collab) => (
                        <Card key={collab.id} className="bg-[#1E293B]/50 border-slate-800 hover:border-slate-700 transition-all group">
                            <CardContent className="p-6">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                    <div className="space-y-4 flex-1">
                                        <div className="flex items-center justify-between lg:justify-start gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500 border border-purple-500/20">
                                                    <Handshake className="w-5 h-5" />
                                                </div>
                                                <h3 className="text-xl font-bold text-white">{collab.title}</h3>
                                            </div>
                                            <Badge variant="outline" className={`${collab.lifecycle === 'Active' ? 'border-emerald-500/50 text-emerald-500' :
                                                collab.lifecycle === 'Paused' ? 'border-amber-500/50 text-amber-500' :
                                                    'border-blue-500/50 text-blue-500'
                                                } bg-transparent uppercase text-[10px]`}>
                                                {collab.lifecycle}
                                            </Badge>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4">
                                            {collab.startups.map((startup, idx) => (
                                                <div key={startup} className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 border border-slate-700">
                                                        <Rocket className="w-3 h-3" />
                                                    </div>
                                                    <span className="text-sm font-medium text-slate-300">{startup}</span>
                                                    {idx < collab.startups.length - 1 && (
                                                        <span className="text-slate-600 ml-2">+</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-8 lg:border-l border-slate-800 lg:pl-8">
                                        <div className="space-y-1">
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Health Status</p>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${collab.health === 'Healthy' ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'}`} />
                                                <span className={`text-sm font-semibold ${collab.health === 'Healthy' ? 'text-emerald-500' : 'text-red-500'}`}>{collab.health}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Last Activity</p>
                                            <div className="flex items-center gap-2 text-sm text-slate-400 font-medium font-mono">
                                                {collab.lastActivity}
                                            </div>
                                        </div>

                                        <Sheet>
                                            <SheetTrigger asChild>
                                                <Button
                                                    onClick={() => setSelectedCollab(collab)}
                                                    variant="secondary"
                                                    className="bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-600/20"
                                                >
                                                    Manage <ArrowRight className="w-4 h-4 ml-2" />
                                                </Button>
                                            </SheetTrigger>
                                            <SheetContent className="bg-[#0F172A] border-slate-800 text-white sm:max-w-md w-full">
                                                <SheetHeader className="mb-8">
                                                    <SheetTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                                        <Handshake className="text-blue-500" />
                                                        Manage Collaboration
                                                    </SheetTitle>
                                                    <SheetDescription className="text-slate-400">
                                                        Monitoring: {selectedCollab?.title}
                                                    </SheetDescription>
                                                </SheetHeader>

                                                <div className="space-y-8">
                                                    <section className="space-y-3">
                                                        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">Information</h4>
                                                        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                                                            <div className="flex justify-between items-center text-sm">
                                                                <span className="text-slate-400">Status</span>
                                                                <Badge className="bg-blue-600">{selectedCollab?.status}</Badge>
                                                            </div>
                                                            <div className="flex justify-between items-center text-sm">
                                                                <span className="text-slate-400">Started</span>
                                                                <span className="text-white font-mono">{selectedCollab?.startDate}</span>
                                                            </div>
                                                            <div className="space-y-1">
                                                                <span className="text-xs text-slate-500">Objective</span>
                                                                <p className="text-xs text-slate-300 leading-relaxed">{selectedCollab?.description}</p>
                                                            </div>
                                                        </div>
                                                    </section>

                                                    <section className="space-y-3">
                                                        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">Admin Interventions</h4>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <Button variant="outline" className="border-slate-700 text-xs gap-2 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30">
                                                                <Flag className="w-3.5 h-3.5" /> Flag Health
                                                            </Button>
                                                            <Button variant="outline" className="border-slate-700 text-xs gap-2 hover:bg-amber-500/10 hover:text-amber-500 hover:border-amber-500/30">
                                                                <PauseCircle className="w-3.5 h-3.5" /> Pause Tracking
                                                            </Button>
                                                        </div>
                                                    </section>

                                                    <section className="space-y-3">
                                                        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">Internal Notes</h4>
                                                        <div className="space-y-3">
                                                            <div className="max-h-40 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                                                                {selectedCollab?.notes.length === 0 ? (
                                                                    <p className="text-xs text-slate-500 italic">No notes yet.</p>
                                                                ) : (
                                                                    selectedCollab?.notes.map((note: { author: string, date: string, text: string }, i: number) => (
                                                                        <div key={i} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 text-xs">
                                                                            <div className="flex justify-between mb-1">
                                                                                <span className="font-bold text-blue-400">{note.author}</span>
                                                                                <span className="text-slate-500">{note.date}</span>
                                                                            </div>
                                                                            <p className="text-slate-300">{note.text}</p>
                                                                        </div>
                                                                    ))
                                                                )}
                                                            </div>
                                                            <Textarea placeholder="Add internal observation..." className="bg-slate-900 border-slate-800 text-xs min-h-[80px]" />
                                                            <Button size="sm" className="w-full bg-slate-800 hover:bg-slate-700">Save Note</Button>
                                                        </div>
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
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {requests.map(req => (
                        <Card key={req.id} className="bg-[#1E293B]/50 border-slate-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <Badge className="bg-purple-600/20 text-purple-400 border-purple-500/30">{req.type}</Badge>
                                <span className="text-xs text-slate-500">{req.date}</span>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between mt-2">
                                    <div className="text-center">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-2 border border-slate-700">
                                            <UserCircle2 className="w-6 h-6 text-slate-400" />
                                        </div>
                                        <p className="text-sm font-bold text-white">{req.from}</p>
                                    </div>
                                    <ArrowRight className="text-slate-600" />
                                    <div className="text-center">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-2 border border-slate-700">
                                            <UserCircle2 className="w-6 h-6 text-slate-400" />
                                        </div>
                                        <p className="text-sm font-bold text-white">{req.to}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-6">
                                    <Button variant="outline" className="flex-1 border-slate-700 text-xs">Observe</Button>
                                    <Button className="flex-1 bg-slate-200 text-slate-900 text-xs hover:bg-white">Auto-Reject Mock</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex gap-3 items-start">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                    <p className="text-sm font-medium text-white">Phase 2 Governance Policy</p>
                    <p className="text-xs text-slate-400">Admins only monitor and recommend interventions. Direct force-completion or breaking of collaborations requires Super Admin escalation.</p>
                </div>
            </div>
        </div>
    );
}
