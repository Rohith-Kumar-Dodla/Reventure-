"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";


import { CheckCircle2, XCircle, Clock, ArrowRight, Mail, Send, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const INCOMING_REQUESTS = [
    {
        id: "r1",
        from: "DataFlow",
        type: "Product Integration",
        message: "We would love to integrate your payment API into our analytics dashboard.",
        date: "2 days ago",
        status: "Pending"
    },
    {
        id: "r2",
        from: "StudioX",
        type: "Skill Exchange",
        message: "Offering UI design hours in exchange for Backend help.",
        date: "5 days ago",
        status: "Pending"
    }
];

const OUTGOING_REQUESTS = [
    {
        id: "o1",
        to: "CloudScale",
        type: "Partnership",
        message: "Proposed a joint webinar series for DevTools market.",
        date: "1 week ago",
        status: "Declined"
    },
    {
        id: "o2",
        to: "FinServe",
        type: "Revenue Share",
        message: "Referral partnership proposal.",
        date: "Just now",
        status: "Pending"
    }
];

export default function RequestsPage() {
    const [activeTab, setActiveTab] = useState<"incoming" | "outgoing">("incoming");

    return (
        <PageLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-navy">Collaboration Requests</h1>
                        <p className="text-navy/60 mt-1">Manage your proposals and incoming opportunities.</p>
                    </div>
                </div>

                {/* Custom Tabs */}
                <div className="flex space-x-1 bg-navy/5 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => setActiveTab("incoming")}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                            activeTab === "incoming"
                                ? "bg-white text-navy shadow-sm"
                                : "text-navy/60 hover:text-navy hover:bg-white/50"
                        )}
                    >
                        <Inbox className="w-4 h-4" />
                        Incoming ({INCOMING_REQUESTS.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("outgoing")}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                            activeTab === "outgoing"
                                ? "bg-white text-navy shadow-sm"
                                : "text-navy/60 hover:text-navy hover:bg-white/50"
                        )}
                    >
                        <Send className="w-4 h-4" />
                        Sent ({OUTGOING_REQUESTS.length})
                    </button>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    {activeTab === "incoming" ? (
                        <>
                            {INCOMING_REQUESTS.map((req) => (
                                <div key={req.id} className="bg-white p-6 rounded-xl border border-navy/5 shadow-sm hover:shadow-md transition-shadow flex gap-6 items-start">
                                    <div className="w-12 h-12 rounded-full bg-cyan/10 flex items-center justify-center text-cyan font-bold text-lg flex-shrink-0">
                                        {req.from.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-navy text-lg">{req.from}</h3>
                                                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-navy/5 text-navy/70 border border-navy/5">
                                                    {req.type}
                                                </span>
                                            </div>
                                            <span className="text-xs text-navy/40 font-medium flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {req.date}
                                            </span>
                                        </div>
                                        <p className="mt-3 text-navy/80 text-sm leading-relaxed bg-light-gray/50 p-3 rounded-lg border border-navy/5">
                                            "{req.message}"
                                        </p>
                                        <div className="mt-4 flex gap-3">
                                            <Button className="bg-navy hover:bg-navy-hover text-white gap-2">
                                                <CheckCircle2 className="w-4 h-4" /> Accept & Open Space
                                            </Button>
                                            <Button variant="outline" className="border-navy/10 hover:bg-red-50 hover:text-red-600 hover:border-red-200">
                                                Decline
                                            </Button>
                                            <Button variant="ghost" className="text-navy/60 hover:text-navy">
                                                Request Clarification
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <>
                            {OUTGOING_REQUESTS.map((req) => (
                                <div key={req.id} className="bg-white p-6 rounded-xl border border-navy/5 shadow-sm flex gap-6 items-start opacity-90 hover:opacity-100 transition-opacity">
                                    <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center text-navy/40 font-bold text-lg flex-shrink-0">
                                        {req.to.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-navy text-lg">To: {req.to}</h3>
                                                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-navy/5 text-navy/70 border border-navy/5">
                                                    {req.type}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className={cn(
                                                    "px-2.5 py-1 rounded-full text-xs font-bold border",
                                                    req.status === "Pending" ? "bg-amber-50 text-amber-700 border-amber-200" :
                                                        req.status === "Declined" ? "bg-red-50 text-red-700 border-red-200" :
                                                            "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                )}>
                                                    {req.status}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="mt-2 text-navy/60 text-sm">
                                            {req.message}
                                        </p>
                                        <div className="mt-3">
                                            {req.status === "Pending" && (
                                                <span className="text-xs text-navy/40 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> Awaiting response...
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {activeTab === "incoming" && INCOMING_REQUESTS.length === 0 && (
                        <div className="text-center py-20 text-navy/40">
                            <Inbox className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>No incoming requests yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </PageLayout>
    );
}
