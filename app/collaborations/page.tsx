"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, CalendarDays, FileText, CheckCircle2, Archive, Star, MessageSquare } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ACTIVE_COLLABS = [
    {
        id: "c1",
        partner: "DataFlow",
        type: "Product Integration",
        status: "Active",
        nextMilestone: "API Schema Finalization",
        dueDate: "Feb 12, 2026",
        lastActivity: "2 hours ago"
    },
    {
        id: "c2",
        partner: "StudioX",
        type: "Skill Exchange",
        status: "Trial Phase",
        nextMilestone: "First Design Review",
        dueDate: "Feb 10, 2026",
        lastActivity: "1 day ago"
    }
];

const HISTORY_COLLABS = [
    {
        id: "h1",
        partner: "QuickLog",
        type: "Marketing Swap",
        status: "Completed",
        outcome: "Successful",
        date: "Jan 15, 2026",
        feedbackGiven: false
    },
    {
        id: "h2",
        partner: "AlphaDev",
        type: "Tech Consultation",
        status: "Terminated",
        outcome: "Incomplete",
        date: "Dec 12, 2025",
        feedbackGiven: true
    }
];

export default function CollaborationsPage() {
    const [view, setView] = useState<'active' | 'history'>('active');
    const [feedbackOpen, setFeedbackOpen] = useState<string | null>(null); // ID of collab

    return (
        <PageLayout>
            <div className="max-w-6xl mx-auto p-8 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-navy">
                            {view === 'active' ? 'Active Collaborations' : 'Collaboration History'}
                        </h1>
                        <p className="text-navy/60 mt-1">
                            {view === 'active'
                                ? 'Track progress, milestones, and shared goals.'
                                : 'Review past partnerships and outcomes.'}
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-navy/10 w-fit">
                    <button
                        onClick={() => setView('active')}
                        className={cn(
                            "px-4 py-2 rounded-md text-sm font-medium transition-all",
                            view === 'active' ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:text-navy hover:bg-navy/5"
                        )}
                    >
                        Active Projects
                    </button>
                    <button
                        onClick={() => setView('history')}
                        className={cn(
                            "px-4 py-2 rounded-md text-sm font-medium transition-all",
                            view === 'history' ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:text-navy hover:bg-navy/5"
                        )}
                    >
                        Past History
                    </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {view === 'active' ? (
                        <>
                            {ACTIVE_COLLABS.map((collab) => (
                                <div key={collab.id} className="bg-white rounded-xl border border-navy/5 shadow-sm hover:shadow-md transition-all group overflow-hidden">
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center font-bold text-navy/60">
                                                    {collab.partner.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg text-navy">{collab.partner}</h3>
                                                    <p className="text-xs text-navy/50 font-medium">{collab.type}</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                {collab.status}
                                            </span>
                                        </div>

                                        <div className="space-y-3 mb-6">
                                            <div className="flex items-center text-sm gap-2 text-navy/70">
                                                <Activity className="w-4 h-4 text-cyan" />
                                                <span>Next: {collab.nextMilestone}</span>
                                            </div>
                                            <div className="flex items-center text-sm gap-2 text-navy/70">
                                                <CalendarDays className="w-4 h-4 text-amber-500" />
                                                <span>Due: {collab.dueDate}</span>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-navy/5 flex items-center justify-between">
                                            <span className="text-xs text-navy/40 font-medium">Updated {collab.lastActivity}</span>
                                            <Link href={`/collaborations/${collab.id}`}>
                                                <Button size="sm" className="gap-2 bg-navy text-white hover:bg-navy-hover">
                                                    Enter Workspace <ArrowRight className="w-4 h-4" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="h-1 bg-gradient-to-r from-cyan/50 to-navy/50 w-0 group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                            {/* Add New wrapper */}
                            <Link href="/discover" className="border-2 border-dashed border-navy/10 rounded-xl flex flex-col items-center justify-center p-8 gap-4 text-navy/40 hover:text-cyan hover:border-cyan/30 hover:bg-cyan/[0.02] transition-colors cursor-pointer min-h-[240px]">
                                <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center">
                                    <Activity className="w-6 h-6 rotate-45" />
                                </div>
                                <p className="font-medium">Find new partners</p>
                            </Link>
                        </>
                    ) : (
                        // HISTORY VIEW
                        <>
                            {HISTORY_COLLABS.map((collab) => (
                                <div key={collab.id} className="bg-white/50 rounded-xl border border-navy/5 shadow-sm flex flex-col justify-between">
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-gray-500 grayscale">
                                                    {collab.partner.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg text-gray-700">{collab.partner}</h3>
                                                    <p className="text-xs text-gray-500 font-medium">{collab.type}</p>
                                                </div>
                                            </div>
                                            <span className={cn(
                                                "px-2.5 py-1 rounded-full text-xs font-bold border",
                                                collab.status === 'Completed' ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-gray-100 text-gray-600 border-gray-200"
                                            )}>
                                                {collab.status}
                                            </span>
                                        </div>

                                        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-lg">
                                            <div className="flex items-center text-sm gap-2 text-gray-600">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                <span>Outcome: {collab.outcome}</span>
                                            </div>
                                            <div className="flex items-center text-sm gap-2 text-gray-600">
                                                <Archive className="w-4 h-4 text-gray-400" />
                                                <span>Ended: {collab.date}</span>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-navy/5">
                                            {!collab.feedbackGiven ? (
                                                <Button
                                                    onClick={() => setFeedbackOpen(collab.id)}
                                                    variant="outline"
                                                    className="w-full gap-2 border-dashed border-navy/20 text-navy/70 hover:text-navy hover:border-navy"
                                                >
                                                    <MessageSquare className="w-4 h-4" />
                                                    Leave Private Feedback
                                                </Button>
                                            ) : (
                                                <div className="text-center text-xs text-emerald-600 font-medium flex items-center justify-center gap-1">
                                                    <CheckCircle2 className="h-3 w-3" /> Feedback Submitted
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </div>

                {/* Simple Feedback Modal Simulation */}
                {feedbackOpen && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                        <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                            <h3 className="text-xl font-bold text-navy mb-2">Private Feedback</h3>
                            <p className="text-sm text-gray-500 mb-6">
                                Share your honest experience. This is strictly for internal trust scoring and will NOT be seen by the other founder.
                            </p>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="text-sm font-medium text-navy block mb-2">Collaboration Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <button key={s} className="w-8 h-8 rounded-full border border-gray-200 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-500 transition-colors flex items-center justify-center">
                                                <Star className="w-4 h-4" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-navy block mb-2">Private Notes</label>
                                    <textarea className="w-full border border-gray-200 rounded-md p-3 text-sm min-h-[100px]" placeholder="Was the team responsive? Did they deliver on time?"></textarea>
                                </div>
                            </div>

                            <div className="flex gap-3 justify-end">
                                <Button variant="ghost" onClick={() => setFeedbackOpen(null)}>Cancel</Button>
                                <Button className="bg-navy text-white" onClick={() => {
                                    alert('Feedback submitted (simulation)');
                                    setFeedbackOpen(null);
                                }}>Submit Feedback</Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PageLayout>
    );
}
