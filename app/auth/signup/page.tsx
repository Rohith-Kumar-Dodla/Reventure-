"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ChevronRight, ChevronLeft } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const totalSteps = 2;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        startupName: "",
        location: "",
        stage: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        // Add validation check here ideally
        if (step < totalSteps) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        console.log("Signup:", formData);
        router.push("/onboarding");
    };

    return (
        <div className="min-h-screen bg-light-gray flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-navy/10 rounded-full blur-3xl" />

            <div className="w-full max-w-md z-10">
                <div className="text-center mb-8">
                    <Link href="/" className="text-3xl font-bold tracking-tight text-navy">
                        ReVenture<span className="text-cyan">.</span>
                    </Link>
                </div>

                <Card variant="glass" className="border-white/50 relative overflow-hidden">
                    <CardHeader>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-navy/50 uppercase tracking-wider">Step {step} of {totalSteps}</span>
                            <div className="h-1 bg-navy/10 w-24 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-cyan transition-all duration-300"
                                    style={{ width: `${(step / totalSteps) * 100}%` }}
                                />
                            </div>
                        </div>
                        <CardTitle>{step === 1 ? "Start your journey" : "Tell us about your startup"}</CardTitle>
                        <CardDescription>
                            {step === 1 ? "Create your founder account to get started." : "Basic details to set up your workspace."}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input id="password" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                    <div className="space-y-2">
                                        <Label htmlFor="startupName">Startup Name</Label>
                                        <Input id="startupName" name="startupName" placeholder="Acme Inc." value={formData.startupName} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="location">Country / City</Label>
                                        <Input id="location" name="location" placeholder="San Francisco, USA" value={formData.location} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="stage">Startup Stage</Label>
                                        <select
                                            id="stage"
                                            name="stage"
                                            className="flex h-11 w-full rounded-lg border border-navy/10 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
                                            value={formData.stage}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Stage</option>
                                            <option value="Idea">Idea Phase</option>
                                            <option value="MVP">MVP / Prototype</option>
                                            <option value="Early Traction">Early Traction</option>
                                            <option value="Growth">Growth</option>
                                        </select>
                                    </div>
                                </div>
                            )}
                        </form>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        {step > 1 ? (
                            <Button variant="ghost" onClick={handleBack} type="button">
                                <ChevronLeft className="mr-2 h-4 w-4" /> Back
                            </Button>
                        ) : (
                            <div /> // Spacer
                        )}

                        {step < totalSteps ? (
                            <Button onClick={handleNext} type="button" className="ml-auto">
                                Next Step <ChevronRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button onClick={handleSubmit} type="button" className="ml-auto bg-cyan text-navy hover:bg-cyan-hover font-bold">
                                Create Account <Check className="ml-2 h-4 w-4" />
                            </Button>
                        )}
                    </CardFooter>
                </Card>

                <p className="mt-8 text-center text-sm text-navy/60">
                    Already have an account?{" "}
                    <Link href="/auth/login" className="font-medium text-navy hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
