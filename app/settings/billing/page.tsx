"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, CreditCard, Sparkles } from "lucide-react";

export default function SubscriptionPage() {
    return (
        <PageLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Subscription Plan</h1>
                    <p className="text-navy/60">Scale your startup with the right tools.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Free Plan */}
                    <Card className="border-navy/10 relative">
                        <CardHeader>
                            <CardTitle className="text-xl">Bootstrap</CardTitle>
                            <CardDescription>For early-stage validation.</CardDescription>
                            <div className="mt-4">
                                <span className="text-3xl font-bold text-navy">$0</span>
                                <span className="text-gray-500">/mo</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Basic Startup Profile</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> 1 Active Collaboration</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Community Access</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full" disabled>Current Plan</Button>
                        </CardFooter>
                    </Card>

                    {/* Pro Plan */}
                    <Card className="border-2 border-cyan shadow-lg relative bg-white overflow-hidden">
                        <div className="absolute top-0 right-0 bg-cyan text-navy text-xs font-bold px-3 py-1 rounded-bl-lg">
                            POPULAR
                        </div>
                        <CardHeader>
                            <CardTitle className="text-xl flex items-center gap-2">
                                Growth
                                <Sparkles className="w-4 h-4 text-amber-500" />
                            </CardTitle>
                            <CardDescription>Scale operations & trust.</CardDescription>
                            <div className="mt-4">
                                <span className="text-3xl font-bold text-navy">$49</span>
                                <span className="text-gray-500">/mo</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan" /> <strong>Verified Status Badge</strong></li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan" /> Unlimited Collaborations</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan" /> Investor Visibility Controls</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan" /> Advanced Analytics</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full bg-navy hover:bg-navy-hover text-white shadow-lg shadow-cyan/20">Upgrade Now</Button>
                        </CardFooter>
                    </Card>

                    {/* Scale Plan */}
                    <Card className="border-navy/10 relative">
                        <CardHeader>
                            <CardTitle className="text-xl">Scale</CardTitle>
                            <CardDescription>For establishing dominance.</CardDescription>
                            <div className="mt-4">
                                <span className="text-3xl font-bold text-navy">$199</span>
                                <span className="text-gray-500">/mo</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-navy" /> Dedicated Success Manager</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-navy" /> API Access</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-navy" /> Priority Investor Matching</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Contact Sales</Button>
                        </CardFooter>
                    </Card>
                </div>

                {/* Billing History Placeholder */}
                <div className="mt-12 pt-8 border-t border-navy/10">
                    <h3 className="text-lg font-bold text-navy mb-4">Payment History</h3>
                    <div className="text-sm text-gray-500 italic">No payment history available.</div>
                </div>
            </div>
        </PageLayout>
    );
}
