"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Search, Bell, LayoutGrid,
    TrendingUp, Users, Eye, Star, ArrowRight, Activity, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StartupCard } from "@/components/investor/StartupCard";
import { CollaborationStoryCard } from "@/components/investor/CollaborationStoryCard";
import { InvestorNav } from "@/components/investor/InvestorNav";
import { STARTUPS, COLLABORATION_STORIES } from "@/lib/mock-investor-data";

export default function InvestorDashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    // Auth Protection
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const status = localStorage.getItem('reventure_investor_status');
            if (status !== 'approved') {
                // If not approved, redirect to status or login
                // For development/demo purposes, we might want to comment this out to see the page
                // router.push('/investor/login');
                setLoading(false); // Allow access for now for building
            } else {
                setLoading(false);
            }
        }
    }, [router]);

    if (loading) return null;

    return (
        <div className="min-h-screen bg-light-gray flex flex-col">
            <InvestorNav />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full space-y-10">

                {/* Welcome & Stats */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-navy">Welcome back, John</h1>
                            <p className="text-gray-500 text-sm">Here is what's happening in the ecosystem today.</p>
                        </div>
                        <Link href="/investor/analytics">
                            <Button variant="outline" className="text-xs gap-2">
                                <Activity className="w-3 h-3" /> View Full Analytics
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { label: "New Verified Startups", val: "+12", icon: Users, color: "text-mint", bg: "bg-mint/10" },
                            { label: "Active Collaborations", val: "85", icon: LayoutGrid, color: "text-electric-green", bg: "bg-electric-green/10" },
                            { label: "Trending Sectors", val: "Fintech", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-500/10" },
                            { label: "Watchlist Updates", val: "3", icon: Eye, color: "text-cyan-500", bg: "bg-cyan-500/10" }
                        ].map((stat, i) => (
                            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all bg-white overflow-hidden group">
                                <CardContent className="p-5 flex items-start justify-between relative z-10">
                                    <div>
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{stat.label}</p>
                                        <p className="text-2xl font-bold text-navy">{stat.val}</p>
                                    </div>
                                    <div className={`p-2 rounded-lg ${stat.bg}`}>
                                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Secure Interaction Space Preview (Placeholder) */}
                <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-navy flex items-center gap-2">
                            <Zap className="w-4 h-4 text-electric-green" /> Approved Connections
                        </h2>
                        <Link href="/investor/messages">
                            <Button variant="ghost" className="text-sm font-semibold text-mint hover:text-navy hover:bg-mint/10">
                                View Messages
                            </Button>
                        </Link>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {[
                            { name: "EcoLoop", status: "Discussion", unread: 2 },
                            { name: "MediSync", status: "Scheduling", unread: 0 },
                            { name: "FinFlow", status: "Pending Info", unread: 0 }
                        ].map((conn, i) => (
                            <Link href="/investor/messages" key={i}>
                                <div className="min-w-[200px] p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center text-center hover:bg-gray-100 cursor-pointer transition-colors group h-full">
                                    <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center font-bold text-navy text-xs mb-2 group-hover:border-navy/20 transition-colors relative">
                                        {conn.name.charAt(0)}
                                        {conn.unread > 0 && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></span>}
                                    </div>
                                    <h3 className="font-bold text-navy text-sm">{conn.name}</h3>
                                    <p className="text-xs text-gray-500">{conn.status}</p>
                                </div>
                            </Link>
                        ))}
                        <div className="min-w-[100px] flex items-center justify-center border border-dashed border-gray-200 rounded-xl text-xs text-gray-400 font-medium hover:border-navy/30 hover:text-navy cursor-pointer transition-all">
                            + Find More
                        </div>
                    </div>
                </section>

                {/* Startup Feed */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <h2 className="text-xl font-bold text-navy">Recommended for You</h2>
                            <span className="text-xs font-medium text-white bg-navy px-2.5 py-1 rounded-full">AI Match</span>
                        </div>
                        <Link href="/investor/discover" className="text-sm font-semibold text-navy hover:text-mint transition-colors flex items-center gap-1 group">
                            View Discovery Hub <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {STARTUPS.slice(0, 3).map((startup) => (
                            <StartupCard key={startup.id} startup={startup} showMatchReason={true} />
                        ))}
                    </div>
                </section>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Collaboration Stories */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-navy">Collaboration Highlights</h2>
                        </div>
                        <div className="space-y-4">
                            {COLLABORATION_STORIES.map((story) => (
                                <CollaborationStoryCard key={story.id} story={story} />
                            ))}
                        </div>

                        {/* Ecosystem Participation Hook */}
                        <div className="mt-8 p-6 bg-navy rounded-2xl text-white flex items-center justify-between shadow-lg shadow-navy/20">
                            <div>
                                <h3 className="text-lg font-bold mb-1">Ecosystem Demo Day</h3>
                                <p className="text-white/60 text-sm max-w-md">
                                    Join us for live demonstrations from the top 10 most collaborative startups this quarter.
                                </p>
                            </div>
                            <Button className="bg-mint text-navy hover:bg-electric-green font-bold border-none transition-all">
                                Register Interest
                            </Button>
                        </div>
                    </div>


                    {/* Right Column: Watchlist & Notifications */}
                    <div className="space-y-6">

                        {/* Notifications (Read-Only) */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-navy">Recent Updates</h2>
                            </div>
                            <Card className="border border-gray-100 shadow-sm bg-white">
                                <CardContent className="p-0">
                                    <div className="divide-y divide-gray-100">
                                        {[
                                            { text: "Founder of EcoLoop approved your access request.", time: "10m ago", type: "success", highlight: true },
                                            { text: "EcoLoop added a new collaboration story.", time: "2h ago", type: "story" },
                                            { text: "New Fintech startups match your criteria.", time: "5h ago", type: "match" },
                                            { text: "Platform Update: Enhanced filtering available.", time: "1d ago", type: "system" }
                                        ].map((notif, i) => (
                                            <div key={i} className={`p-4 hover:bg-gray-50 transition-colors ${notif.highlight ? 'bg-mint/5 border-l-2 border-mint' : ''}`}>
                                                <p className="text-sm text-navy mb-1 font-medium leading-snug">{notif.text}</p>
                                                <p className="text-[10px] text-gray-400 uppercase tracking-wide">{notif.time}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Quick Watchlist Summary */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-navy">Your Watchlist</h2>
                                <Button variant="ghost" size="sm" className="text-xs text-mint">View All</Button>
                            </div>
                            <Card className="border border-gray-100 shadow-sm bg-white h-[200px] flex flex-col mb-6">
                                <CardContent className="p-0 flex-1 flex flex-col items-center justify-center text-center p-6">
                                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                        <Star className="w-6 h-6 text-gray-300" />
                                    </div>
                                    <h3 className="text-navy font-bold mb-1">Keep track of winners</h3>
                                    <p className="text-xs text-gray-500 max-w-[180px] mb-4">
                                        Star companies to get notified about their validation milestones.
                                    </p>
                                    <Button variant="outline" size="sm" className="text-navy border-gray-200 hover:border-navy hover:bg-navy hover:text-white transition-all text-xs h-8">
                                        Browse Startups
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
