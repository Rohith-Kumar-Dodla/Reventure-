"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/dashboard");
    };

    return (
        <div className="min-h-screen bg-light-gray flex flex-col items-center justify-center p-4 relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan/5 rounded-l-full blur-3xl -z-10" />
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link href="/" className="text-3xl font-bold tracking-tight text-navy">
                        ReVenture<span className="text-cyan">.</span>
                    </Link>
                </div>

                <Card variant="glass">
                    <CardHeader>
                        <CardTitle>Welcome back</CardTitle>
                        <CardDescription>
                            Enter your credentials to access your dashboard.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <Link href="/auth/forgot-password" className="text-xs text-navy/60 hover:text-navy hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input id="password" type="password" required />
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={handleLogin}>Log in</Button>
                    </CardFooter>
                </Card>

                <p className="mt-8 text-center text-sm text-navy/60">
                    Don&apos;t have an account?{" "}
                    <Link href="/auth/signup" className="font-medium text-navy hover:underline">
                        Apply as Founder
                    </Link>
                </p>
            </div>
        </div>
    );
}
