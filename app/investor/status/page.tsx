"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Clock, XCircle, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function InvestorStatusPage() {
    const router = useRouter();
    const [status, setStatus] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check status
        if (typeof window !== 'undefined') {
            const storedStatus = localStorage.getItem('reventure_investor_status');
            const email = localStorage.getItem('reventure_investor_email');

            if (!email) {
                router.push('/investor/login');
                return;
            }

            // Simulate network check
            setTimeout(() => {
                setStatus(storedStatus || 'pending');
                setLoading(false);
            }, 800);
        }
    }, [router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-light-gray flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-navy animate-spin" />
            </div>
        );
    }

    // Approved State
    if (status === 'approved') {
        // Auto redirect or show success?
        // Let's show success briefly then option to click.
        return (
            <div className="min-h-screen bg-light-gray flex items-center justify-center p-6">
                <Card className="max-w-md w-full border-none shadow-2xl overflow-hidden">
                    <div className="h-2 bg-electric-green" />
                    <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-green-100/50 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h1 className="text-2xl font-bold text-navy mb-2">Access Approved</h1>
                        <p className="text-navy/60 mb-8 max-w-xs mx-auto">
                            Your profile has been verified. Welcome to the ReVenture ecosystem.
                        </p>
                        <Button
                            onClick={() => router.push('/investor/dashboard')}
                            className="w-full bg-navy hover:bg-navy-hover text-white font-semibold h-12"
                        >
                            Enter Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Rejected State
    if (status === 'rejected') {
        return (
            <div className="min-h-screen bg-light-gray flex items-center justify-center p-6">
                <Card className="max-w-md w-full border-none shadow-xl">
                    <div className="h-2 bg-gray-400" />
                    <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <XCircle className="w-8 h-8 text-gray-500" />
                        </div>
                        <h1 className="text-2xl font-bold text-navy mb-2">Application Update</h1>
                        <p className="text-navy/60 mb-6 text-sm leading-relaxed max-w-sm mx-auto">
                            Thank you for your interest in ReVenture. At this time, we are unable to approve your investor access. We focus on specific sectors and investment stages that may not match your current profile.
                        </p>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 w-full mb-6">
                            <p className="text-xs text-gray-500">
                                You may reapply in 30 days if your investment focus changes.
                            </p>
                        </div>
                        <Button variant="outline" onClick={() => router.push('/investor')} className="w-full">
                            Return to Home
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Default: Pending State
    return (
        <div className="min-h-screen bg-light-gray flex items-center justify-center p-6">
            <Card className="max-w-md w-full border-none shadow-xl">
                <div className="h-2 bg-amber-400" />
                <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                        <Clock className="w-8 h-8 text-amber-500" />
                    </div>
                    <h1 className="text-2xl font-bold text-navy mb-2">Pending Verification</h1>
                    <p className="text-navy/60 mb-6 max-w-xs mx-auto">
                        Your application is currently being reviewed by our team.
                    </p>

                    <div className="space-y-4 w-full">
                        <div className="bg-white border border-gray-100 p-4 rounded-xl text-left shadow-sm">
                            <h3 className="text-sm font-semibold text-navy mb-1">Expected Timeline</h3>
                            <p className="text-sm text-navy/60">Typically completed within 2-3 business days.</p>
                        </div>

                        <div className="bg-white border border-gray-100 p-4 rounded-xl text-left shadow-sm">
                            <h3 className="text-sm font-semibold text-navy mb-1">Next Steps</h3>
                            <p className="text-sm text-navy/60">We may contact you via LinkedIn for additional verification if needed.</p>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 w-full">
                        <Button variant="outline" className="w-full">
                            Update Profile Details
                        </Button>
                        <Button variant="ghost" onClick={() => router.push('/investor')} className="text-navy/50">
                            Back to Home
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
