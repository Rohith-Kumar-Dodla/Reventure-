"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Check, Upload, Building2, User, Activity, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
    { id: 1, title: "Founder Profile", icon: User },
    { id: 2, title: "Startup Profile", icon: Building2 },
    { id: 3, title: "Deep Dive", icon: Activity },
    { id: 4, title: "Verification", icon: FileText },
];

export default function OnboardingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1
        role: "",
        linkedin: "",
        experience: "",
        // Step 2
        description: "",
        industry: "",
        productType: "",
        teamSize: "",
        status: "",
        // Step 3
        challenges: [] as string[],
        offerings: [] as string[],
        runway: 6,
        // Step 4
        verificationFile: null,
    });

    const handleNext = () => {
        if (currentStep < STEPS.length) {
            setCurrentStep(currentStep + 1);
        } else {
            // Submit
            console.log("Onboarding Complete:", formData);
            router.push("/dashboard"); // Redirect to dashboard which will show pending state
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const toggleChallenge = (value: string) => {
        setFormData(prev => ({
            ...prev,
            challenges: prev.challenges.includes(value)
                ? prev.challenges.filter(c => c !== value)
                : [...prev.challenges, value]
        }));
    };

    const toggleOffering = (value: string) => {
        setFormData(prev => ({
            ...prev,
            offerings: prev.offerings.includes(value)
                ? prev.offerings.filter(c => c !== value)
                : [...prev.offerings, value]
        }));
    };

    return (
        <div className="min-h-screen bg-light-gray flex flex-col">
            {/* Simple Header */}
            <header className="h-16 border-b border-navy/10 bg-white flex items-center px-8">
                <div className="font-bold text-xl text-navy">ReVenture<span className="text-cyan">.</span></div>
            </header>

            <div className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-5xl">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Sidebar Stepper */}
                    <div className="col-span-1 space-y-4 hidden md:block">
                        <h2 className="font-bold text-lg text-navy mb-4">Onboarding</h2>
                        <div className="space-y-2">
                            {STEPS.map((step) => {
                                const Icon = step.icon;
                                const isActive = step.id === currentStep;
                                const isCompleted = step.id < currentStep;
                                return (
                                    <div
                                        key={step.id}
                                        className={cn(
                                            "flex items-center gap-3 p-3 rounded-lg transition-colors border-l-2",
                                            isActive ? "bg-white border-cyan text-navy shadow-sm" : "border-transparent text-navy/50",
                                            isCompleted ? "text-cyan" : ""
                                        )}
                                    >
                                        <div className={cn("p-1.5 rounded-full", isActive ? "bg-cyan/10 text-cyan" : isCompleted ? "bg-emerald-50 text-emerald-500" : "bg-gray-100")}>
                                            {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                                        </div>
                                        <span className="text-sm font-medium">{step.title}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-span-1 md:col-span-3">
                        <Card variant="default" className="min-h-[500px] flex flex-col">
                            <CardHeader className="border-b border-navy/5 bg-navy/5_">
                                <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
                                <CardDescription>Step {currentStep} of {STEPS.length}</CardDescription>
                            </CardHeader>

                            <CardContent className="flex-1 py-8">
                                {currentStep === 1 && (
                                    <div className="space-y-6 max-w-lg animate-in slide-in-from-right-4">
                                        <div className="space-y-2">
                                            <Label>Your Role</Label>
                                            <div className="grid grid-cols-2 gap-4">
                                                {["Founder", "Co-Founder"].map((role) => (
                                                    <div
                                                        key={role}
                                                        className={cn(
                                                            "border rounded-lg p-4 cursor-pointer text-center hover:border-cyan transition-all",
                                                            formData.role === role ? "border-cyan bg-cyan/5 ring-1 ring-cyan" : "border-navy/10"
                                                        )}
                                                        onClick={() => setFormData({ ...formData, role })}
                                                    >
                                                        {role}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="linkedin">LinkedIn URL (Optional)</Label>
                                            <Input id="linkedin" name="linkedin" placeholder="https://linkedin.com/in/..." value={formData.linkedin} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="experience">Experience Level</Label>
                                            <select
                                                id="experience"
                                                name="experience"
                                                className="flex h-11 w-full rounded-lg border border-navy/10 bg-white px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-cyan"
                                                value={formData.experience}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Level</option>
                                                <option value="first-time">First-time Founder</option>
                                                <option value="experienced">Experienced Founder</option>
                                                <option value="serial">Serial Entrepreneur</option>
                                            </select>
                                        </div>
                                    </div>
                                )}

                                {currentStep === 2 && (
                                    <div className="space-y-6 max-w-lg animate-in slide-in-from-right-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="description">Startup Description</Label>
                                            <Textarea id="description" name="description" placeholder="Describe the problem you are solving and your solution..." className="h-24" value={formData.description} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Current Status</Label>
                                            <div className="grid grid-cols-3 gap-2">
                                                {["Active", "Struggling", "Near Shutdown"].map((status) => (
                                                    <div
                                                        key={status}
                                                        className={cn(
                                                            "border rounded-lg p-3 cursor-pointer text-center text-sm hover:border-cyan transition-all",
                                                            formData.status === status ? "border-cyan bg-cyan/5 ring-1 ring-cyan font-medium" : "border-navy/10"
                                                        )}
                                                        onClick={() => setFormData({ ...formData, status })}
                                                    >
                                                        {status}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="industry">Industry</Label>
                                                <Input id="industry" name="industry" placeholder="e.g. Fintech" value={formData.industry} onChange={handleChange} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="teamSize">Team Size</Label>
                                                <Input id="teamSize" name="teamSize" type="number" placeholder="e.g. 5" value={formData.teamSize} onChange={handleChange} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {currentStep === 3 && (
                                    <div className="animate-in slide-in-from-right-4 grid md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <Label className="text-base text-red-500 font-semibold">Biggest Challenges</Label>
                                            <div className="space-y-3">
                                                {["Tech Development", "Sales / BD", "Marketing", "Funding", "Team Building", "Product Market Fit"].map(item => (
                                                    <div key={item} className="flex items-center space-x-2 p-3 bg-red-50/50 rounded-lg border border-red-100 hover:border-red-200 transition-colors cursor-pointer" onClick={() => toggleChallenge(item)}>
                                                        <Checkbox id={`chal-${item}`} checked={formData.challenges.includes(item)} onChange={() => { }} className="data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500" />
                                                        <label htmlFor={`chal-${item}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer w-full text-navy/80">
                                                            {item}
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <Label className="text-base text-cyan font-semibold">What you can offer</Label>
                                            <div className="space-y-3">
                                                {["Tech Skills / Code", "Marketing Reach", "User Base", "Industry Network", "Product Design", "Sales Experiene"].map(item => (
                                                    <div key={item} className="flex items-center space-x-2 p-3 bg-cyan/5 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-colors cursor-pointer" onClick={() => toggleOffering(item)}>
                                                        <Checkbox id={`off-${item}`} checked={formData.offerings.includes(item)} onChange={() => { }} />
                                                        <label htmlFor={`off-${item}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer w-full text-navy/80">
                                                            {item}
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {currentStep === 4 && (
                                    <div className="animate-in slide-in-from-right-4 max-w-lg mx-auto text-center space-y-6">
                                        <div className="border-2 border-dashed border-navy/20 rounded-xl p-10 flex flex-col items-center justify-center bg-navy/5 hover:bg-navy/10 transition-colors cursor-pointer">
                                            <Upload className="h-10 w-10 text-navy/40 mb-4" />
                                            <h3 className="font-medium text-navy text-lg">Upload Verification Documents</h3>
                                            <p className="text-sm text-navy/60 mt-2 mb-4">
                                                Company Registration, GST, Pitch Deck, or Website Link
                                            </p>
                                            <Button variant="outline">Choose File</Button>
                                        </div>
                                        <p className="text-xs text-navy/50">
                                            Note: Your profile will be in &quot;Pending Verification&quot; status until our team reviews your documents.
                                            This usually takes 24-48 hours.
                                        </p>
                                    </div>
                                )}

                            </CardContent>

                            <CardFooter className="border-t border-navy/5 pt-6 bg-navy/5_ flex justify-between">
                                {currentStep > 1 ? (
                                    <Button variant="ghost" onClick={handleBack}>
                                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                                    </Button>
                                ) : <div></div>}

                                <Button onClick={handleNext} className={currentStep === 4 ? "bg-emerald-500 hover:bg-emerald-600 text-white" : ""}>
                                    {currentStep === 4 ? "Submit Profile" : "Continue"} {currentStep !== 4 && <ArrowRight className="ml-2 h-4 w-4" />}
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
