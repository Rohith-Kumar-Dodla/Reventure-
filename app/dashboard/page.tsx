"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Clock, CheckCircle2, TrendingUp, Users, AlertCircle, Target, Zap } from "lucide-react";

export default function DashboardPage() {
    const [isVerified, setIsVerified] = useState(false); // Default locked

    return (
        <div className="flex min-h-screen bg-light-gray">
            <Sidebar className={!isVerified ? "opacity-50 pointer-events-none filter grayscale block" : "block"} />

            <main className="flex-1 p-8 overflow-y-auto h-screen relative">
                {/* Toggle for Demo */}
                <div className="absolute top-4 right-4 z-50">
                    <Button size="sm" variant="outline" onClick={() => setIsVerified(!isVerified)}>
                        {isVerified ? "View Locked State" : "View Verified State"} (Demo)
                    </Button>
                </div>

                {!isVerified ? (
                    // LOCKED STATE
                    <div className="max-w-4xl mx-auto space-y-8 pt-10">
                        {/* Welcome Panel */}
                        <div className="bg-navy rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl shadow-navy/20">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-white/10 rounded-full">
                                        <Clock className="h-6 w-6 text-amber-400" />
                                    </div>
                                    <h1 className="text-2xl font-bold">Verification Pending</h1>
                                </div>
                                <p className="text-white/70 max-w-xl text-lg">
                                    Your startup profile is currently under review. Our team verifies every founder to ensure a high-trust environment.
                                    Full access will be unlocked within 24-48 hours.
                                </p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Profile Summary */}
                            <Card className="col-span-1 border-amber-200/50 bg-amber-50/10">
                                <CardHeader>
                                    <CardTitle className="text-lg">Profile Status</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <div className="text-sm text-navy/60">Startup Name</div>
                                        <div className="font-medium">Acme Inc.</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-navy/60">Stage</div>
                                        <div className="font-medium">Early Traction</div>
                                    </div>
                                    <div className="pt-2">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800 border border-amber-200">
                                            <Clock className="w-3.5 h-3.5" />
                                            Pending Verification
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Locked Features */}
                            <div className="col-span-2 space-y-4">
                                <h3 className="font-semibold text-navy ml-1">Platform Features</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {["Startup Matching", "Collaboration Requests", "Ecosystem Feed", "Investor Visibility"].map((feature) => (
                                        <div key={feature} className="relative group overflow-hidden rounded-xl border border-navy/10 bg-white p-6 shadow-sm">
                                            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center flex-col gap-2 transition-opacity opacity-100">
                                                <div className="p-2 bg-white rounded-full shadow-lg">
                                                    <Lock className="h-5 w-5 text-navy/60" />
                                                </div>
                                                <span className="text-xs font-semibold text-navy/60 uppercase tracking-wide">Locked</span>
                                            </div>
                                            <div className="opacity-20 blur-sm pointer-events-none">
                                                <h4 className="font-bold mb-2 text-navy">{feature}</h4>
                                                <div className="h-2 bg-navy/10 rounded w-3/4 mb-2" />
                                                <div className="h-2 bg-navy/10 rounded w-1/2" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    // VERIFIED STATE
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <header className="flex justify-between items-center">
                            <div>
                                <h1 className="text-3xl font-bold text-navy">Dashboard</h1>
                                <p className="text-navy/60 text-lg">Welcome back, Founder.</p>
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline"><AlertCircle className="mr-2 h-4 w-4" /> Help</Button>
                            </div>
                        </header>

                        {/* Health Overview */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-navy/60">Profile Views</CardTitle>
                                    <Users className="h-4 w-4 text-cyan" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-navy">128</div>
                                    <p className="text-xs text-emerald-500 flex items-center mt-1 font-medium">
                                        <TrendingUp className="h-3 w-3 mr-1" /> +12% from last week
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-navy/60">Potential Matches</CardTitle>
                                    <CheckCircle2 className="h-4 w-4 text-cyan" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-navy">24</div>
                                    <p className="text-xs text-emerald-500 flex items-center mt-1 font-medium">
                                        <TrendingUp className="h-3 w-3 mr-1" /> 5 new today
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-navy/60">Runway Extension</CardTitle>
                                    <Clock className="h-4 w-4 text-cyan" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-navy">~2 Mo</div>
                                    <p className="text-xs text-navy/40 mt-1">
                                        Est. savings via collabs
                                    </p>
                                </CardContent>
                            </Card>


                        </div>

                        {/* Startup Readiness Dashboard (Phase 3) */}
                        <div className="bg-white p-6 rounded-xl border border-navy/10 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-navy">Startup Readiness & Growth</h2>
                                    <p className="text-navy/60">Internal signals to track your platform maturity and ecosystem standing.</p>
                                </div>
                                <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-mint/10 text-emerald-700 rounded-full text-sm font-medium border border-mint/20">
                                    <Zap className="h-4 w-4" />
                                    Platform Ready
                                </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                {/* Score */}
                                <div className="col-span-1 md:border-r border-navy/5 md:pr-8">
                                    <div className="text-sm text-navy/60 font-medium mb-2 uppercase tracking-wider">Readiness Score</div>
                                    <div className="flex items-end gap-2">
                                        <span className="text-5xl font-bold text-navy">85</span>
                                        <span className="text-xl text-navy/40 mb-1">/100</span>
                                    </div>
                                    <div className="w-full bg-light-gray h-2 rounded-full mt-4 overflow-hidden">
                                        <div className="bg-gradient-to-r from-cyan to-blue-500 h-full w-[85%]" />
                                    </div>
                                    <p className="text-xs text-navy/50 mt-2 flex items-center gap-1">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Verified & Searchable
                                    </p>
                                </div>

                                {/* Indicators */}
                                <div className="col-span-1 space-y-4 justify-center flex flex-col">
                                    <div className="flex justify-between items-center pb-2 border-b border-navy/5">
                                        <span className="text-sm font-medium text-navy/80">Profile Completeness</span>
                                        <span className="text-sm font-bold text-emerald-600">100%</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2 border-b border-navy/5">
                                        <span className="text-sm font-medium text-navy/80">Collaboration Depth</span>
                                        <span className="text-sm font-bold text-amber-500">Early</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2 border-b border-navy/5">
                                        <span className="text-sm font-medium text-navy/80">Response Rate</span>
                                        <span className="text-sm font-bold text-emerald-600">High</span>
                                    </div>
                                </div>

                                {/* Recommendations */}
                                <div className="col-span-1">
                                    <h4 className="text-sm font-bold text-navy mb-3 flex items-center gap-2">
                                        <Target className="h-4 w-4 text-amber-500" />
                                        Improvement Actions
                                    </h4>
                                    <div className="space-y-3">
                                        <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-sm text-amber-900 group cursor-pointer hover:bg-amber-100 transition-colors">
                                            <div className="flex justify-between items-start">
                                                <p className="font-medium">Complete first collaboration</p>
                                                <TrendingUp className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                            <p className="text-xs opacity-80 mt-1">Boosts trust score significantly.</p>
                                        </div>
                                        <div className="p-3 bg-white border border-navy/5 rounded-lg text-sm text-navy/60 group cursor-pointer hover:bg-navy/5 transition-colors">
                                            <p className="font-medium">Update team milestones</p>
                                            <p className="text-xs opacity-80 mt-1">Keep investors informed.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Recommendations */}
                            <div className="col-span-2">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-navy text-lg">Recommended Matches</h3>
                                    <Button variant="ghost" size="sm" className="text-cyan font-medium hover:text-cyan-hover">View All</Button>
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="bg-white p-5 rounded-xl border border-navy/5 flex items-start gap-4 hover:border-cyan/50 hover:shadow-md transition-all duration-200 cursor-pointer group">
                                            <div className="h-12 w-12 rounded-lg bg-navy/5 flex-shrink-0 flex items-center justify-center text-navy/20 font-bold text-lg">
                                                {String.fromCharCode(64 + i)}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-bold text-navy group-hover:text-cyan transition-colors">Startup {String.fromCharCode(64 + i)} Inc.</h4>
                                                        <p className="text-xs text-navy/50 font-medium">Fintech • Early Stage</p>
                                                    </div>
                                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">9{i}% Match</span>
                                                </div>
                                                <p className="text-sm text-navy/70 mt-2 line-clamp-2 leading-relaxed">
                                                    Building a payment gateway for underserved markets. Looking for marketing partners to expand reach in SE Asia.
                                                </p>
                                                <div className="mt-3 flex gap-2">
                                                    <span className="text-xs bg-navy/5 px-2.5 py-1 rounded-full text-navy/60 font-medium">Tech</span>
                                                    <span className="text-xs bg-navy/5 px-2.5 py-1 rounded-full text-navy/60 font-medium">Sales</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Notifications */}
                            <div>
                                <h3 className="font-bold text-navy mb-4 text-lg">Notifications</h3>
                                <Card className="border-navy/5 shadow-sm">
                                    <CardContent className="p-0">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="p-4 border-b border-navy/5 last:border-0 hover:bg-navy/[0.02] flex gap-3 items-start cursor-pointer transition-colors">
                                                <div className="h-2 w-2 mt-2 rounded-full bg-cyan flex-shrink-0" />
                                                <div>
                                                    <p className="text-sm text-navy font-medium leading-snug">New match found: Startup {String.fromCharCode(67 + i)}</p>
                                                    <p className="text-xs text-navy/40 mt-1">2 hours ago</p>
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
