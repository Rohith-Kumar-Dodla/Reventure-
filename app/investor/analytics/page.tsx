"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Users, BarChart3, TrendingUp, Filter, Download,
    ArrowUpRight, PieChart, Activity, Layers, Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { InvestorNav } from "@/components/investor/InvestorNav";

export default function InvestorAnalyticsPage() {
    const [timeRange, setTimeRange] = useState("30d");

    return (
        <div className="min-h-screen bg-light-gray">
            <InvestorNav />

            <main className="max-w-7xl mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-navy">Analytics & Insights</h1>
                        <p className="text-gray-500 mt-1">Track your engagement and ecosystem trends.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Select defaultValue="30d">
                            <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="Time Range" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="7d">Last 7 Days</SelectItem>
                                <SelectItem value="30d">Last 30 Days</SelectItem>
                                <SelectItem value="90d">Last quarter</SelectItem>
                                <SelectItem value="ytd">Year to Date</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline" className="gap-2">
                            <Download className="w-4 h-4" /> Export Report
                        </Button>
                    </div>
                </div>

                {/* Big Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Startups Viewed", val: "42", change: "+12%", icon: Activity, color: "text-blue-500" },
                        { label: "Requests Sent", val: "8", change: "+2", icon: Users, color: "text-mint" },
                        { label: "Founder Approvals", val: "5", change: "62% Rate", icon: HandshakeIcon, color: "text-electric-green" },
                        { label: "Watchlist Growth", val: "15", change: "+3 this week", icon: StarIcon, color: "text-amber-500" }
                    ].map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <div className={`p-2 rounded-lg bg-gray-50 ${stat.color}`}>
                                        <stat.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{stat.change}</span>
                                </div>
                                <div className="text-3xl font-bold text-navy">{stat.val}</div>
                                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Chart Area (Heatmap Placeholder) */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className=" text-lg font-bold text-navy">Sector Heatmap</CardTitle>
                            </CardHeader>
                            <CardContent className="h-[300px] flex items-center justify-center bg-gray-50 m-6 rounded-xl border border-dashed border-gray-200">
                                <div className="text-center">
                                    <PieChart className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-400 font-medium">Activity by Sector Visualization</p>
                                    <p className="text-xs text-gray-400 max-w-sm mt-2">
                                        Fintech (40%), Climate (35%), Health (25%)
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Outcomes */}
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg font-bold text-navy">Engagement Outcomes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {[
                                        { startup: "EcoLoop", action: "Intro Request", status: "Approved", time: "2 days ago" },
                                        { startup: "FinStack", action: "Metrics View", status: "Pending", time: "5 hours ago" },
                                        { startup: "MediChain", action: "Meeting Request", status: "Approved", time: "1 week ago" },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-navy border border-gray-100">
                                                    {item.startup.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-navy text-sm">{item.startup}</div>
                                                    <div className="text-xs text-gray-500">{item.action}</div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.status === 'Approved' ? 'bg-mint/20 text-navy' : 'bg-gray-200 text-gray-600'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                                <span className="text-[10px] text-gray-400">{item.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Sidebar: Plan Status */}
                    <div className="space-y-6">
                        <Card className="bg-navy text-white border-none shadow-xl shadow-navy/20 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-mint/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg font-bold">Current Plan</CardTitle>
                                    <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-white/80">FREE TIER</span>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6 relative z-10 opacity-90">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-white/60">
                                        <span>Founder Requests</span>
                                        <span>5 / 10 left</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-1/2 bg-mint rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-white/60">
                                        <span>Detailed Metrics</span>
                                        <span>Limited</span>
                                    </div>
                                </div>

                                <Button className="w-full bg-white text-navy hover:bg-white/90 font-bold border-none mt-4">
                                    Upgrade to Pro
                                </Button>
                            </CardContent>
                        </Card>

                        <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-navy mb-3 text-sm">Unlock Ecosystem Insights</h3>
                            <ul className="space-y-3 text-xs text-gray-600">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-mint"></div>
                                    Priority collaboration notifications
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-mint"></div>
                                    Advanced sector heatmaps
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-mint"></div>
                                    Unlimited founder access requests
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// Icons
function HandshakeIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m11 17 2 2a1 1 0 1 0 3-3" />
            <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 2 0l.47-.28c2.63-1.57 6.3-1.01 7.82 23.36.19 1.15-.31 1.63-1.67 2.1z" /> {/* Simplified handshake visualization */}
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    )
}
function StarIcon(props: any) {
    return <Users {...props} /> // Fallback reusing existing icon safely
}

