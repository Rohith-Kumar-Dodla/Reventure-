"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // For Phase 1, we'll just simulate a successful login
        // In a real app, we'd verify credentials here
        if (email && password) {
            router.push("/admin/dashboard");
        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Subtle background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-900/50 rounded-full blur-[120px]" />

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-10">
                    <Link href="/" className="text-3xl font-bold tracking-tight text-white">
                        ReVenture<span className="text-blue-500"> Admin</span>
                    </Link>
                    <p className="mt-2 text-slate-400">Internal Access Only</p>
                </div>

                <Card className="bg-[#1E293B]/50 border-slate-800 backdrop-blur-xl">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl text-white">Sign in</CardTitle>
                        <CardDescription className="text-slate-400">
                            Enter your admin credentials to continue
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-slate-300">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@reventure.com"
                                    className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-slate-300">Password</Label>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    className="bg-slate-900/50 border-slate-700 text-white"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white border-none h-11"
                            onClick={handleLogin}
                        >
                            Access Dashboard
                        </Button>
                    </CardFooter>
                </Card>

                <p className="mt-8 text-center text-xs text-slate-500 uppercase tracking-widest">
                    Secured by ReVenture Auth
                </p>
            </div>
        </div>
    );
}
