"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Bell,
    Send,
    PauseCircle,
    PlayCircle,
    Clock,
    Target,
    Users,
    ShieldAlert,
    Trash2,
    Calendar,
    MessageSquare,
    CheckCircle2
} from "lucide-react";

const sentNotices = [
    {
        id: "NOT-901",
        title: "Maintenance Window Schedule",
        target: "All Users",
        sentAt: "2024-01-27 10:00",
        status: "Active",
        reach: "100%",
        type: "System Notice"
    },
    {
        id: "NOT-885",
        title: "Phase 2 Features are Live",
        target: "Verified Founders",
        sentAt: "2024-01-25 14:30",
        status: "Archived",
        reach: "98%",
        type: "Announcement"
    }
];

export default function SystemNoticesPage() {
    const [isPaused, setIsPaused] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">System Notification Center</h2>
                    <p className="text-slate-400">Broadcast updates, trigger maintenance notices, and manage deliverability.</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant={isPaused ? "primary" : "outline"}
                        className={isPaused ? "bg-amber-600 hover:bg-amber-700" : "border-slate-800 text-slate-400 hover:text-white"}
                        onClick={() => setIsPaused(!isPaused)}
                    >
                        {isPaused ? <PlayCircle className="w-4 h-4 mr-2" /> : <PauseCircle className="w-4 h-4 mr-2" />}
                        {isPaused ? "Resume Notifications" : "Pause All Notices"}
                    </Button>
                </div>
            </div>

            {isPaused && (
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-3 animate-pulse">
                    <ShieldAlert className="text-amber-500 w-5 h-5" />
                    <p className="text-sm text-amber-500 font-medium">All automated and manual notifications are currently paused globally.</p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Composer */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-[#1E293B]/50 border-slate-800 shadow-xl overflow-hidden">
                        <CardHeader className="bg-slate-900/50 border-b border-slate-800">
                            <CardTitle className="text-lg text-white font-bold flex items-center gap-2">
                                <Send className="w-5 h-5 text-blue-500" />
                                Trigger New Notice
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Target Audience</label>
                                        <select className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none">
                                            <option>All Ecosystem Actors</option>
                                            <option>Verified Founders Only</option>
                                            <option>Institutional Investors Only</option>
                                            <option>Verification Pending Users</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Notice Priority</label>
                                        <div className="flex gap-2">
                                            {["Low", "Medium", "Critical"].map(level => (
                                                <button key={level} className={`flex-1 py-2 text-[10px] font-bold uppercase rounded-lg border transition-all ${level === 'Critical' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-slate-900 border-slate-800 text-slate-400'
                                                    }`}>
                                                    {level}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Subject / Header</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                                        placeholder="e.g. Action Required: Document Re-verification"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Message Content</label>
                                    <textarea
                                        className="w-full h-32 bg-slate-900 border border-slate-800 rounded-lg p-4 text-sm text-slate-300 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                                        placeholder="Describe the notice in detail..."
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                                    <div className="flex gap-4">
                                        <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors">
                                            <Calendar className="w-4 h-4" /> Schedule Later
                                        </button>
                                        <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors">
                                            <Target className="w-4 h-4" /> Segment Preview
                                        </button>
                                    </div>
                                    <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8">
                                        Broadcast Now
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Sent History */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Notice History</h3>
                        <div className="space-y-3">
                            {sentNotices.map((notice) => (
                                <Card key={notice.id} className="bg-[#1E293B]/50 border-slate-800">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg ${notice.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-800 text-slate-500'}`}>
                                                <Bell className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-bold text-white">{notice.title}</span>
                                                    <Badge variant="outline" className="text-[9px] border-slate-700 text-slate-500 uppercase">{notice.type}</Badge>
                                                </div>
                                                <p className="text-[10px] text-slate-500 mt-1">Sent to {notice.target} • {notice.sentAt}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right hidden sm:block">
                                                <p className="text-xs font-bold text-white">{notice.reach} Reach</p>
                                                <p className="text-[10px] text-emerald-500">Delivered</p>
                                            </div>
                                            <Button variant="ghost" size="sm" className="w-9 p-0 text-slate-500 hover:text-red-400">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Performance Sidebar */}
                <div className="space-y-6">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold text-white">Deliverability Analytics</CardTitle>
                            <CardDescription className="text-xs text-slate-500">Last 30 days performance</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400">Read Rate</span>
                                    <span className="text-emerald-500">84%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[84%]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400">Action Rate</span>
                                    <span className="text-blue-500">32%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[32%]" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold text-white">System Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { label: "Email SMTP", status: "Healthy" },
                                { label: "In-App Push", status: "Healthy" },
                                { label: "SMS Gateway", status: "Warning" }
                            ].map(item => (
                                <div key={item.label} className="flex items-center justify-between text-xs">
                                    <span className="text-slate-400">{item.label}</span>
                                    <div className="flex items-center gap-1.5">
                                        <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Healthy' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                        <span className={item.status === 'Healthy' ? 'text-emerald-500' : 'text-amber-500'}>{item.status}</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
