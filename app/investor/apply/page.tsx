"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Loader2, Building2, User, Globe, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const SECTORS = [
    "B2B SaaS", "Fintech", "Healthtech", "Deep Tech",
    "Consumer", "Cleantech", "Edtech", "Web3", "Industrial", "Logistics"
];

const INVESTOR_TYPES = ["Angel Investor", "Venture Capital", "Micro Fund", "Corporate VC", "Family Office"];

export default function InvestorApplyPage() {
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: Form, 2: Success
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        investorType: "",
        orgName: "",
        sectors: [] as string[],
        geography: "",
        linkedin: "",
        website: "",
        note: "",
        agreed: false
    });

    const toggleSector = (sector: string) => {
        setFormData(prev => ({
            ...prev,
            sectors: prev.sectors.includes(sector)
                ? prev.sectors.filter(s => s !== sector)
                : [...prev.sectors, sector]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.agreed) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Store mimic state
        if (typeof window !== 'undefined') {
            localStorage.setItem('reventure_investor_status', 'pending');
            localStorage.setItem('reventure_investor_email', formData.email);
        }

        setIsSubmitting(false);
        setStep(2);
    };

    if (step === 2) {
        return (
            <div className="min-h-screen bg-light-gray flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full"
                >
                    <Card className="border-none shadow-2xl overflow-hidden">
                        <div className="h-2 bg-gradient-to-r from-mint to-electric-green" />
                        <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                <CheckCircle2 className="w-8 h-8 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy mb-2">Application Received</h2>
                            <p className="text-navy/60 mb-8 max-w-xs mx-auto">
                                Thank you for your interest in ReVenture. Your profile is currently under review by our team.
                            </p>

                            <div className="bg-light-gray rounded-lg p-4 w-full mb-8 text-left">
                                <div className="text-xs font-bold uppercase tracking-wider text-navy/40 mb-1">Status</div>
                                <div className="flex items-center gap-2 text-amber-600 font-semibold">
                                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                                    Pending Verification
                                </div>
                            </div>

                            <div className="grid gap-3 w-full">
                                <Button variant="outline" onClick={() => router.push('/investor')}>
                                    Return to Home
                                </Button>
                                <Button variant="ghost" onClick={() => router.push('/investor/status')}>
                                    Check Status
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-light-gray py-12 px-4 sm:px-6">
            <div className="max-w-2xl mx-auto">
                <Link href="/investor" className="inline-flex items-center text-sm text-navy/60 hover:text-navy mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Investor Portal
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-navy mb-3">Request Investor Access</h1>
                    <p className="text-navy/60">
                        ReVenture is a closed ecosystem. We verify every investor to maintain quality and trust.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card className="border-gray-200 shadow-md">
                        <CardContent className="p-8 space-y-8">

                            {/* Personal Info */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-navy flex items-center gap-2 border-b pb-2">
                                    <User className="w-4 h-4" /> Identity
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName">Full Name</Label>
                                        <Input
                                            id="fullName"
                                            required
                                            placeholder="Jane Doe"
                                            value={formData.fullName}
                                            onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Work Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            required
                                            placeholder="jane@fund.com"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="investorType">Investor Type</Label>
                                    <select
                                        id="investorType"
                                        className="w-full h-10 px-3 py-2 border rounded-md border-input bg-background text-sm ring-offset-background focus:ring-2 focus:ring-ring focus:outline-none"
                                        required
                                        value={formData.investorType}
                                        onChange={e => setFormData({ ...formData, investorType: e.target.value })}
                                    >
                                        <option value="" disabled>Select type...</option>
                                        {INVESTOR_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Organization Info */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-navy flex items-center gap-2 border-b pb-2">
                                    <Building2 className="w-4 h-4" /> Professional Details
                                </h3>
                                <div className="space-y-2">
                                    <Label htmlFor="orgName">Organization / Fund Name</Label>
                                    <Input
                                        id="orgName"
                                        required
                                        placeholder="Aura Ventures"
                                        value={formData.orgName}
                                        onChange={e => setFormData({ ...formData, orgName: e.target.value })}
                                    />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="linkedin">LinkedIn Profile</Label>
                                        <div className="relative">
                                            <Linkedin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                            <Input
                                                id="linkedin"
                                                className="pl-9"
                                                required
                                                placeholder="linkedin.com/in/..."
                                                value={formData.linkedin}
                                                onChange={e => setFormData({ ...formData, linkedin: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="website">Website (Optional)</Label>
                                        <div className="relative">
                                            <Globe className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                            <Input
                                                id="website"
                                                className="pl-9"
                                                placeholder="auraventures.com"
                                                value={formData.website}
                                                onChange={e => setFormData({ ...formData, website: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Sector Focus</Label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {SECTORS.map(sector => (
                                            <button
                                                key={sector}
                                                type="button"
                                                onClick={() => toggleSector(sector)}
                                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${formData.sectors.includes(sector)
                                                        ? 'bg-navy text-white border-navy'
                                                        : 'bg-white text-navy/70 border-gray-200 hover:border-navy/30'
                                                    }`}
                                            >
                                                {sector}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="geography">Geography Focus</Label>
                                    <Input
                                        id="geography"
                                        placeholder="e.g. North America, SEA, Global"
                                        value={formData.geography}
                                        onChange={e => setFormData({ ...formData, geography: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Note */}
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="note">What kind of startups are you interested in?</Label>
                                    <Textarea
                                        id="note"
                                        placeholder="We are looking for..."
                                        className="min-h-[100px]"
                                        value={formData.note}
                                        onChange={e => setFormData({ ...formData, note: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 border-t">
                                <div className="flex items-start space-x-3">
                                    <Checkbox
                                        id="agreed"
                                        checked={formData.agreed}
                                        onCheckedChange={(c) => setFormData({ ...formData, agreed: c as boolean })}
                                    />
                                    <div className="grid gap-1.5 leading-none">
                                        <label
                                            htmlFor="agreed"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                            I understand that ReVenture does not guarantee deal flow or investment opportunities.
                                        </label>
                                        <p className="text-xs text-muted-foreground">
                                            By applying, you agree to our respectful community guidelines.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-12 text-base font-semibold bg-navy hover:bg-navy-hover transition-all"
                                disabled={isSubmitting || !formData.agreed}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                                    </>
                                ) : (
                                    "Submit Application"
                                )}
                            </Button>

                        </CardContent>
                    </Card>
                </form>
            </div>
        </div>
    );
}
