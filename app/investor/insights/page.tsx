"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, ShieldCheck, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PublicInsightsPage() {
    return (
        <div className="min-h-screen bg-light-gray text-navy">
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/investor" className="flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        <span className="font-bold text-lg tracking-tight">ReVenture</span>
                    </Link>
                    <Link href="/investor/apply">
                        <Button className="bg-navy text-white rounded-full">Request Full Access</Button>
                    </Link>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl font-bold">Ecosystem Insights</h1>
                    <p className="text-xl text-navy/60">Real-time macro signals from the collaborative startup ecosystem.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6 mt-16">
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <Users className="w-8 h-8 text-mint mb-4 mx-auto" />
                        <div className="text-4xl font-bold mb-1">128</div>
                        <div className="text-sm text-gray-500 font-medium">Verified Founders</div>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <Zap className="w-8 h-8 text-electric-green mb-4 mx-auto" />
                        <div className="text-4xl font-bold mb-1">456</div>
                        <div className="text-sm text-gray-500 font-medium">Active Collaborations</div>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <BarChart3 className="w-8 h-8 text-navy/40 mb-4 mx-auto" />
                        <div className="text-4xl font-bold mb-1">12</div>
                        <div className="text-sm text-gray-500 font-medium">Growth Sectors</div>
                    </div>
                </div>

                <div className="mt-20 text-left">
                    <h2 className="text-2xl font-bold mb-8">Sample Collaboration Logic</h2>
                    <div className="space-y-4">
                        {[
                            { sector: "Fintech + Logistics", outcome: "Reduced payment processing time by 70% through shared API infrastructure." },
                            { sector: "HealtTech + AI", outcome: "Validated 10k+ data points using federated learning across two platforms." },
                            { sector: "CleanTech + AgriTech", outcome: "Optimized water usage in 50+ farms using cross-sector IoT sensors." }
                        ].map((insight, i) => (
                            <div key={i} className="p-6 bg-white rounded-xl border border-gray-100 flex gap-4 items-start">
                                <div className="p-2 bg-navy/5 rounded-lg text-navy">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="font-bold text-sm uppercase tracking-wide text-navy/40 mb-1">{insight.sector}</div>
                                    <p className="text-navy/80">{insight.outcome}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-20 p-12 bg-navy rounded-3xl text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-mint/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <h3 className="text-2xl font-bold mb-4">Want deep access?</h3>
                    <p className="text-white/60 mb-8 max-w-md mx-auto">Verified investors get access to individual startup profiles, financial traction, and direct founder lines.</p>
                    <Link href="/investor/apply">
                        <Button className="bg-mint text-navy hover:bg-electric-green font-bold px-8 py-6 rounded-full text-lg">
                            Apply for Verified Access
                        </Button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
