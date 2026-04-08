"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Lock, Send } from "lucide-react";

interface RequestAccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    startupName: string;
    onSuccess: () => void;
}

export function RequestAccessModal({ isOpen, onClose, startupName, onSuccess }: RequestAccessModalProps) {
    const [step, setStep] = useState<"form" | "success">("form");
    const [purpose, setPurpose] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setStep("success");
        setTimeout(() => {
            onSuccess();
            onClose();
            // Reset for next time after close animation
            setTimeout(() => setStep("form"), 500);
        }, 2000);
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={step === "form" ? `Request Access to ${startupName}` : ""}
            className="sm:max-w-xl"
        >
            {step === "form" ? (
                <div className="space-y-6">
                    <div className="bg-navy/5 p-4 rounded-lg flex gap-3 text-sm text-navy/80">
                        <Lock className="w-5 h-5 text-navy/60 shrink-0" />
                        <p>
                            You are requesting access to <strong>financials, pitch deck, and deeper metrics</strong>.
                            The founder will review your profile before approving.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-navy">Purpose of Interest <span className="text-red-500">*</span></label>
                            <Select onValueChange={setPurpose}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a reason..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="metrics">Review Detailed Metrics</SelectItem>
                                    <SelectItem value="connect">Connect with Founders</SelectItem>
                                    <SelectItem value="schedule">Schedule Discussion</SelectItem>
                                    <SelectItem value="diligence">Due Diligence</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-navy">Message to Founder <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <Textarea
                                placeholder="Briefly explain your investment thesis or why/how you can help..."
                                className="min-h-[120px]"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button
                            className="bg-navy text-white hover:bg-navy-hover"
                            onClick={handleSubmit}
                            disabled={!purpose || isSubmitting}
                        >
                            {isSubmitting ? "Sending Request..." : "Send Request"}
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-mint/20 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-8 h-8 text-mint" />
                    </div>
                    <h2 className="text-2xl font-bold text-navy mb-2">Request Sent!</h2>
                    <p className="text-gray-500 max-w-xs">
                        {startupName}'s founders have been notified. You'll be alerted once they approve your access.
                    </p>
                </div>
            )}
        </Modal>
    );
}
