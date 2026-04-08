"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft, MapPin, Users, Globe, Linkedin,
    ShieldCheck, TrendingUp, AlertCircle, Target,
    Star, Eye, Lock, Briefcase, Zap, CheckCircle2,
    FileText, Download, BarChart2, Clock, CalendarDays
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STARTUPS } from "@/lib/mock-investor-data";
import { RequestAccessModal } from "@/components/investor/RequestAccessModal";

// Mock retrieving the full profile including stories - in a real app this would be a fetch
function getStartupById(id: string) {
    const startup = STARTUPS.find(s => s.id === id);
    if (!startup) return null;

    // Simulate fetching stories related to this startup
    const stories = [
        {
            id: 101,
            title: `Pilot with Logistics Giant`,
            partners: [startup.name, "LogiCorp"],
            before: "Inefficient manual sort",
            after: "Automated routing",
            impact: "Saved $20k/mo",
            image: "bg-blue-50"
        }
    ];

    return { ...startup, stories };
}

import { InvestorNav } from "@/components/investor/InvestorNav";

export default function StartupProfilePage() {
    const params = useParams();
    const router = useRouter();
    const [startup, setStartup] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [inWatchlist, setInWatchlist] = useState(false);
    const [interested, setInterested] = useState(false);

    // Phase 3: Access Control State
    const [accessStatus, setAccessStatus] = useState<"none" | "pending" | "approved" | "rejected">("none");
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

    useEffect(() => {
        if (params.id) {
            const data = getStartupById(params.id as string);
            if (data) {
                setStartup(data);
                // Cycle through states for demo purposes if needed, or default to none
                // customizable demo state could go here
            } else {
                router.push('/investor/discover');
            }
            setLoading(false);
        }
    }, [params.id, router]);

    const handleRequestSuccess = () => {
        setAccessStatus("pending");
        // For demo: Auto-approve after 5 seconds to show the flow
        setTimeout(() => {
            // In a real app, this would be a notification or a later visit
        }, 5000);
    };

    // Helper to toggle demo state
    const toggleDemoState = () => {
        const states: ("none" | "pending" | "approved")[] = ["none", "pending", "approved"];
        const next = states[(states.indexOf(accessStatus as any) + 1) % states.length];
        setAccessStatus(next);
    };

    if (loading) return null;
    if (!startup) return <div className="min-h-screen flex items-center justify-center">Startup not found</div>;

    return (
        <div className="min-h-screen bg-light-gray pb-20">
            <RequestAccessModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
                startupName={startup.name}
                onSuccess={handleRequestSuccess}
            />

            <InvestorNav />
            {/* Demo Control Inline */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2">
                <button onClick={toggleDemoState} className="text-[10px] bg-gray-200 px-2 py-1 rounded text-gray-500 hover:bg-gray-300 transition-colors">
                    [Demo: {accessStatus.toUpperCase()}]
                </button>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Back Link */}
                <Link href="/investor/discover" className="inline-flex items-center text-sm text-gray-500 hover:text-navy mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Discovery
                </Link>

                {/* Header Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                        <div className="flex items-start gap-6">
                            <div className="w-20 h-20 bg-navy rounded-xl flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-navy/20">
                                {startup.logo}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-navy mb-2 flex items-center gap-3">
                                    {startup.name}
                                    <span className="bg-mint/10 text-navy-800 text-xs px-2 py-1 rounded-full border border-mint/20 font-semibold flex items-center gap-1">
                                        <ShieldCheck className="w-3 h-3 text-mint" /> Verified
                                    </span>
                                </h1>
                                <p className="text-lg text-gray-600 max-w-2xl leading-relaxed mb-4">
                                    {startup.problem}
                                </p>
                                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full">
                                        <Briefcase className="w-4 h-4" /> {startup.industry}
                                    </span>
                                    <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full">
                                        <MapPin className="w-4 h-4" /> {startup.location}
                                    </span>
                                    <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full">
                                        <Users className="w-4 h-4" /> {startup.teamSize} Employees
                                    </span>
                                    {startup.website && (
                                        <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
                                            <Globe className="w-4 h-4" /> Website
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 w-full md:w-auto">
                            {/* Primary Action Button - Changes based on Access Status */}
                            {accessStatus === "approved" ? (
                                <Button
                                    className="w-full md:w-48 gap-2 bg-electric-green text-navy hover:bg-electric-green/90 font-bold"
                                >
                                    <CalendarDays className="w-4 h-4" /> Schedule Meeting
                                </Button>
                            ) : accessStatus === "pending" ? (
                                <Button
                                    disabled
                                    className="w-full md:w-48 gap-2 bg-gray-100 text-gray-500"
                                >
                                    <Clock className="w-4 h-4" /> Request Pending
                                </Button>
                            ) : (
                                <Button
                                    className="w-full md:w-48 gap-2 bg-navy text-white hover:bg-navy-hover"
                                    onClick={() => setIsRequestModalOpen(true)}
                                >
                                    <Lock className="w-4 h-4" /> Request Access
                                </Button>
                            )}

                            <Button
                                variant="outline"
                                className={`w-full md:w-48 gap-2 border-gray-200 ${inWatchlist ? 'text-amber-500 border-amber-200 bg-amber-50' : 'text-gray-600 hover:text-navy hover:border-navy'}`}
                                onClick={() => setInWatchlist(!inWatchlist)}
                            >
                                <Star className={`w-4 h-4 ${inWatchlist ? 'fill-amber-500' : ''}`} />
                                {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Highlights & Signals */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Card className="border-none shadow-sm bg-gradient-to-br from-white to-gray-50">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wide">Collaboration Status</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-xl font-bold text-navy mb-1">{startup.collaborationStatus}</div>
                                    <div className="text-xs text-mint font-semibold flex items-center gap-1">
                                        <TrendingUp className="w-3 h-3" /> {startup.collaborationBadge}
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="border-none shadow-sm bg-gradient-to-br from-white to-gray-50">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wide">ReVenture Signals</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="flex flex-col">
                                            <span className="text-2xl font-bold text-navy">{startup.signals?.founderActivity || 0}</span>
                                            <span className="text-[10px] text-gray-400">Activity Score</span>
                                        </div>
                                        <div className="h-8 w-[1px] bg-gray-200"></div>
                                        <div className="flex flex-col">
                                            <span className="text-lg font-bold text-navy">{startup.signals?.ecosystemParticipation || "N/A"}</span>
                                            <span className="text-[10px] text-gray-400">Participation</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Unlocked Section: Traction & Metrics (Shows only if Approved) */}
                        {accessStatus === "approved" && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                                <div className="flex items-center gap-2 text-electric-green mb-2">
                                    <Lock className="w-4 h-4" />
                                    <span className="text-sm font-bold uppercase tracking-wider">Access Granted: Internal Metrics</span>
                                </div>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <Card className="border-electric-green/30 bg-electric-green/5 shadow-sm">
                                        <CardContent className="p-5">
                                            <span className="text-xs font-semibold text-navy/60 uppercase">MRR</span>
                                            <div className="text-2xl font-bold text-navy mt-1">$42k</div>
                                            <div className="text-xs text-green-600 flex items-center mt-1"><TrendingUp className="w-3 h-3 mr-1" /> +15% MoM</div>
                                        </CardContent>
                                    </Card>
                                    <Card className="border-electric-green/30 bg-electric-green/5 shadow-sm">
                                        <CardContent className="p-5">
                                            <span className="text-xs font-semibold text-navy/60 uppercase">Burn Rate</span>
                                            <div className="text-2xl font-bold text-navy mt-1">$12k</div>
                                            <div className="text-xs text-navy/60 mt-1">Runway: 18mo</div>
                                        </CardContent>
                                    </Card>
                                    <Card className="border-electric-green/30 bg-electric-green/5 shadow-sm">
                                        <CardContent className="p-5">
                                            <span className="text-xs font-semibold text-navy/60 uppercase">CAC / LTV</span>
                                            <div className="text-2xl font-bold text-navy mt-1">1 : 4.5</div>
                                            <div className="text-xs text-green-600 mt-1">Healthy</div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </motion.div>
                        )}


                        {/* Problem & Solution */}
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold text-navy">Problem & Solution</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-semibold text-navy mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-red-400" /> The Problem
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {startup.description} {startup.problem} {startup.problem}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-navy mb-2 flex items-center gap-2">
                                        <Target className="w-4 h-4 text-mint" /> The Solution
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {startup.name} has built a proprietary tracking engine that integrates directly into logistics ERPs. By using IoT touchpoints, we ensure 99.9% data accuracy.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Collaboration History */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold text-navy">Collaboration History</h2>
                            {startup.collaborationHistory && startup.collaborationHistory.length > 0 ? (
                                <div className="space-y-4">
                                    {startup.collaborationHistory.map((collab: any, idx: number) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <span className="font-bold text-navy">{collab.partner}</span>
                                                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full font-medium">{collab.type}</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Outcome</span>
                                                        <p className="text-sm font-medium text-navy mt-1">{collab.outcome}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-center md:border-l border-gray-100 md:pl-6">
                                                <div className="text-center">
                                                    <div className="w-12 h-12 bg-mint/10 rounded-full flex items-center justify-center mx-auto mb-2 text-mint">
                                                        <Zap className="w-6 h-6" />
                                                    </div>
                                                    <span className="text-xs font-bold text-navy">Verified Success</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 bg-white rounded-xl border border-gray-100 text-center text-gray-500">
                                    No public collaboration history yet.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="space-y-6">
                        {/* Status Card */}
                        {accessStatus === "pending" && (
                            <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3">
                                <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-navy">Request Pending</h4>
                                    <p className="text-xs text-navy/70 mt-1">Founder is reviewing your request for full access.</p>
                                </div>
                            </div>
                        )}

                        {/* Founding Team */}
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg font-bold text-navy">Founding Team</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {startup.foundingTeam && startup.foundingTeam.map((member: any, idx: number) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500">
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-navy text-sm">{member.name}</div>
                                                    <div className="text-xs text-gray-500">{member.role}</div>
                                                </div>
                                            </div>
                                            {member.verified && (
                                                <ShieldCheck className="w-4 h-4 text-mint" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* What They Are Seeking */}
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg font-bold text-navy">Seeking</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {startup.seeking && startup.seeking.map((item: string, idx: number) => (
                                        <span key={idx} className="px-3 py-1.5 bg-navy/5 text-navy text-sm font-medium rounded-md border border-navy/10">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Docs & Financials */}
                        <div className={`rounded-xl border border-dashed transition-all ${accessStatus === 'approved' ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-200'}`}>
                            {accessStatus === 'approved' ? (
                                <div className="p-5 space-y-4">
                                    <h3 className="font-bold text-navy flex items-center gap-2">
                                        <Lock className="w-4 h-4 text-electric-green" /> Documents
                                    </h3>
                                    <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3 border-gray-200 hover:border-navy hover:text-navy">
                                        <FileText className="w-4 h-4 text-navy/60" />
                                        <div className="text-left">
                                            <div className="text-sm font-bold">Pitch Deck - Series A</div>
                                            <div className="text-[10px] text-gray-500">PDF • 2.4 MB</div>
                                        </div>
                                        <Download className="w-4 h-4 ml-auto text-gray-400" />
                                    </Button>
                                    <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3 border-gray-200 hover:border-navy hover:text-navy">
                                        <BarChart2 className="w-4 h-4 text-navy/60" />
                                        <div className="text-left">
                                            <div className="text-sm font-bold">Q4 Financial Summary</div>
                                            <div className="text-[10px] text-gray-500">XLSX • 1.1 MB</div>
                                        </div>
                                        <Download className="w-4 h-4 ml-auto text-gray-400" />
                                    </Button>
                                </div>
                            ) : (
                                <div className="p-6 text-center">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Lock className="w-5 h-5 text-gray-500" />
                                    </div>
                                    <h3 className="font-bold text-navy mb-1">Financials & Documents</h3>
                                    <p className="text-xs text-gray-500 mb-4">
                                        Detailed financial data and pitch decks are only available after founder approval.
                                    </p>
                                    <Button
                                        variant="outline"
                                        className="w-full text-xs h-8 bg-white"
                                        onClick={() => setIsRequestModalOpen(true)}
                                        disabled={accessStatus === 'pending'} // Disable if pending
                                    >
                                        {accessStatus === 'pending' ? 'Request Pending' : 'Request Access'}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

