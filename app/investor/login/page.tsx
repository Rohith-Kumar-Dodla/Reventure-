"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function InvestorLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (typeof window !== 'undefined') {
            const storedEmail = localStorage.getItem('reventure_investor_email');

            if (storedEmail && storedEmail.toLowerCase() === email.toLowerCase()) {
                // Found user
                const item = localStorage.getItem('reventure_investor_status');
                const status = item ? item : 'pending';

                if (status === 'approved') {
                    router.push('/investor/dashboard');
                } else {
                    router.push('/investor/status');
                }
            } else {
                // For demo purposes, we might want to allow a "test" login or just say not found
                setError("No application found for this email. Please apply first.");
                setLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-light-gray flex flex-col items-center justify-center px-4">
            <div className="w-full max-w-sm mb-6">
                <Link href="/investor" className="flex items-center text-sm text-navy/60 hover:text-navy transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Link>
            </div>

            <Card className="w-full max-w-sm border-none shadow-xl">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-navy">Investor Login</CardTitle>
                    <CardDescription>Enter your email to check your application status</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Work Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                <Input
                                    id="email"
                                    type="email"
                                    className="pl-9"
                                    placeholder="name@company.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="text-sm text-red-500 font-medium bg-red-50 p-3 rounded-md border border-red-100">
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-navy hover:bg-navy-hover"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Access Portal"}
                        </Button>

                        <div className="text-center text-sm text-muted-foreground mt-4">
                            Don't have an account? <Link href="/investor/apply" className="text-navy font-semibold hover:underline">Apply here</Link>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Helper for the User to Test */}
            <div className="mt-8 p-4 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 max-w-sm bg-white/50">
                <p className="font-bold mb-1">Demo Helper:</p>
                <p>1. Apply first to set your email.</p>
                <p>2. Default status is 'pending'.</p>
                <p>3. To test 'approved', run this in console: <code className="bg-gray-100 px-1">localStorage.setItem('reventure_investor_status', 'approved')</code></p>
            </div>
        </div>
    );
}
