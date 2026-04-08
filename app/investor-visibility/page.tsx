"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Eye, Shield, Lock, Users, LineChart, CheckCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function InvestorVisibilityPage() {
    const [visibilityEnabled, setVisibilityEnabled] = useState(false);
    const [visibilityMode, setVisibilityMode] = useState<'anonymous' | 'named'>('anonymous');
    const [dataSharing, setDataSharing] = useState({
        overview: true,
        collaboration: false,
        health: false,
        team: false
    });

    // Mock data for views
    const views = 24;

    const toggleDataSharing = (key: keyof typeof dataSharing) => {
        setDataSharing(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <PageLayout>
            <div className="p-8 max-w-5xl mx-auto space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-navy mb-2">Investor Visibility</h1>
                    <p className="text-gray-600 max-w-2xl">
                        Control how and when your startup appears to potential investors.
                        We prioritize your privacy and ensure you remain in control of your data.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Settings Column */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Master Toggle Card */}
                        <Card className="border-cyan/20 shadow-sm relative overflow-hidden">
                            <div className={cn("absolute inset-0 pointer-events-none transition-opacity duration-500", visibilityEnabled ? "opacity-10 bg-cyan/5" : "opacity-0")} />
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="flex items-center gap-2">
                                            <Eye className="h-5 w-5 text-cyan" />
                                            Enable Visibility
                                        </CardTitle>
                                        <CardDescription>
                                            Allow verified investors to discover your startup profile.
                                        </CardDescription>
                                    </div>
                                    <div className="flex items-center">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                checked={visibilityEnabled}
                                                onChange={() => setVisibilityEnabled(!visibilityEnabled)}
                                            />
                                            <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-cyan"></div>
                                        </label>
                                    </div>
                                </div>
                            </CardHeader>
                        </Card>

                        {/* Configuration Panel - Only visible when enabled */}
                        <div className={cn("space-y-6 transition-all duration-500", !visibilityEnabled && "opacity-50 pointer-events-none grayscale")}>

                            {/* Visibility Mode */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Visibility Mode</CardTitle>
                                    <CardDescription>Choose how much identity information is revealed initially.</CardDescription>
                                </CardHeader>
                                <CardContent className="grid md:grid-cols-2 gap-4">
                                    <div
                                        onClick={() => setVisibilityMode('anonymous')}
                                        className={cn(
                                            "p-4 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50",
                                            visibilityMode === 'anonymous' ? "border-cyan bg-cyan/5" : "border-gray-100"
                                        )}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <Shield className="h-5 w-5 text-navy" />
                                            {visibilityMode === 'anonymous' && <CheckCircle className="h-4 w-4 text-cyan" />}
                                        </div>
                                        <h3 className="font-semibold text-navy">Anonymous Profile</h3>
                                        <p className="text-sm text-gray-500 mt-1">Investors see your metrics and sector, but not your name or brand until you approve a request.</p>
                                    </div>

                                    <div
                                        onClick={() => setVisibilityMode('named')}
                                        className={cn(
                                            "p-4 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50",
                                            visibilityMode === 'named' ? "border-cyan bg-cyan/5" : "border-gray-100"
                                        )}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <Users className="h-5 w-5 text-navy" />
                                            {visibilityMode === 'named' && <CheckCircle className="h-4 w-4 text-cyan" />}
                                        </div>
                                        <h3 className="font-semibold text-navy">Named Profile</h3>
                                        <p className="text-sm text-gray-500 mt-1">Full transparency. Investors can see your company name and branding immediately.</p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Data Sharing Permissions */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Data Sharing Permissions</CardTitle>
                                    <CardDescription>Select specifically what data points are visible in your snapshot.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-gray-50 transition-colors">
                                        <Checkbox
                                            id="overview"
                                            checked={dataSharing.overview}
                                            onChange={() => toggleDataSharing('overview')}
                                        />
                                        <div className="space-y-1">
                                            <Label htmlFor="overview" className="text-base font-medium">Startup Overview</Label>
                                            <p className="text-sm text-gray-500">Industry, problem statement, and solution summary.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-gray-50 transition-colors">
                                        <Checkbox
                                            id="collaboration"
                                            checked={dataSharing.collaboration}
                                            onChange={() => toggleDataSharing('collaboration')}
                                        />
                                        <div className="space-y-1">
                                            <Label htmlFor="collaboration" className="text-base font-medium">Collaboration Status</Label>
                                            <p className="text-sm text-gray-500">Number of active partnerships and completed projects.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-gray-50 transition-colors">
                                        <Checkbox
                                            id="health"
                                            checked={dataSharing.health}
                                            onChange={() => toggleDataSharing('health')}
                                        />
                                        <div className="space-y-1">
                                            <Label htmlFor="health" className="text-base font-medium">High-level Health Indicators</Label>
                                            <p className="text-sm text-gray-500">Growth trajectory (percentage only) and runway runway range.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-gray-50 transition-colors">
                                        <Checkbox
                                            id="team"
                                            checked={dataSharing.team}
                                            onChange={() => toggleDataSharing('team')}
                                        />
                                        <div className="space-y-1">
                                            <Label htmlFor="team" className="text-base font-medium">Team Size & Composition</Label>
                                            <p className="text-sm text-gray-500">Headcount range and key role distribution.</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex items-center gap-3 p-4 bg-amber/10 text-amber-700 rounded-lg border border-amber/20 text-sm">
                                <AlertTriangle className="h-5 w-5 shrink-0" />
                                <p><strong>Disclaimer:</strong> Enabling investor visibility allows discovery but does not guarantee contact, meetings, or funding. ReVenture does not broker investments.</p>
                            </div>

                            <div className="flex justify-end gap-3">
                                <Button variant="outline">Cancel Changes</Button>
                                <Button className="bg-navy hover:bg-navy-hover text-white">Save Visibility Settings</Button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Stats Column */}
                    <div className="space-y-6">
                        {/* Stats Card */}
                        <Card className="bg-gradient-to-br from-navy to-[#1a3b66] text-white border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2 text-white">
                                    <LineChart className="h-5 w-5 text-cyan" />
                                    Performance
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-white/60 text-sm font-medium mb-1">CUMULATIVE VIEWS (30 DAYS)</p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-4xl font-bold font-mono">{visibilityEnabled ? views : 0}</span>
                                            <span className="text-sm text-cyan">+12%</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/10">
                                        <p className="text-xs text-white/50 leading-relaxed">
                                            * Views indicate investors who clicked on your profile card. No personal investor data is shared with you to maintain ecosystem neutrality.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Privacy Commitment */}
                        <Card className="bg-white/50 backdrop-blur border-dashed">
                            <CardHeader>
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-gray-400" />
                                    Privacy Guarantee
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-gray-600 space-y-3">
                                <p>
                                    ReVenture prioritizes founder privacy. You can toggle "Anonymous Mode" at any time to hide your brand identity while still showing metrics.
                                </p>
                                <p>
                                    We do not sell your data. We do not allow unsolicited messaging from investors.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
