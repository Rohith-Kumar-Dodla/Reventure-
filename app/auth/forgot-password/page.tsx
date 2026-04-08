"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
    return (
        <div className="min-h-screen bg-light-gray flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link href="/" className="text-3xl font-bold tracking-tight text-navy">
                        ReVenture<span className="text-cyan">.</span>
                    </Link>
                </div>

                <Card variant="glass">
                    <CardHeader>
                        <CardTitle>Reset Password</CardTitle>
                        <CardDescription>
                            Enter your email address and we&apos;ll send you a reset link.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" required />
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button className="w-full">Send Reset Link</Button>
                        <Link href="/auth/login" className="flex items-center text-sm text-navy/60 hover:text-navy">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to login
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
