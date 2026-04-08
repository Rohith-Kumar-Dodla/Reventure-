"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/button";
import { Copy, Handshake, GitMerge, DollarSign, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

interface RequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    startupName: string;
}

const COLLAB_TYPES = [
    { id: "skill", label: "Skill Exchange", icon: BrainCircuit, desc: "Swap expertise (e.g. Code for Design)" },
    { id: "revenue", label: "Revenue Share", icon: DollarSign, desc: "Joint venture with profit splitting" },
    { id: "product", label: "Product Integration", icon: GitMerge, desc: "Technical API or feature integration" },
    { id: "merger", label: "Merger Discussion", icon: Handshake, desc: "Explore combining companies" },
];

export function RequestModal({ isOpen, onClose, startupName }: RequestModalProps) {
    const [step, setStep] = useState(1);
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [message, setMessage] = useState("");

    const handleSubmit = () => {
        // Here you would send the API request
        console.log("Sending request to", startupName, selectedType, message);
        onClose();
        setStep(1);
        setSelectedType(null);
        setMessage("");
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Collaborate with ${startupName}`}>
            {step === 1 ? (
                <div className="space-y-6">
                    <p className="text-navy/70 text-sm">
                        Select the type of collaboration you are proposing. Be specific to increase acceptance rates.
                    </p>
                    <div className="grid grid-cols-1 gap-3">
                        {COLLAB_TYPES.map((type) => (
                            <div
                                key={type.id}
                                onClick={() => setSelectedType(type.id)}
                                className={cn(
                                    "flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200",
                                    selectedType === type.id
                                        ? "border-cyan bg-cyan/5 shadow-sm ring-1 ring-cyan"
                                        : "border-navy/10 hover:border-cyan/30 hover:bg-navy/[0.02]"
                                )}
                            >
                                <div className={cn("p-2 rounded-lg", selectedType === type.id ? "bg-cyan/10 text-cyan" : "bg-navy/5 text-navy/60")}>
                                    <type.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-navy text-sm">{type.label}</h4>
                                    <p className="text-xs text-navy/50 mt-1">{type.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end pt-2">
                        <Button
                            disabled={!selectedType}
                            onClick={() => setStep(2)}
                            className="bg-navy text-white hover:bg-navy-hover"
                        >
                            Next Step
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <h4 className="font-bold text-navy mb-2 text-sm">Your Proposal Message</h4>
                        <p className="text-xs text-navy/50 mb-3">
                            Keep it professional. Explain why this partnership brings value to both sides.
                        </p>
                        <textarea
                            className="w-full h-32 p-3 rounded-lg border border-navy/10 focus:border-cyan outline-none text-sm resize-none bg-light-gray/50"
                            placeholder={`Hi team at ${startupName}, we are looking to...`}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>

                    <div className="bg-amber-50 p-3 rounded-lg border border-amber-100 flex gap-2">
                        <div className="w-1 h-full bg-amber-400 rounded-full" />
                        <p className="text-xs text-amber-800">
                            <strong>Note:</strong> No chat will be opened until they accept this request. Make your first impression count.
                        </p>
                    </div>

                    <div className="flex justify-between pt-2">
                        <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                        <Button
                            disabled={message.length < 10}
                            onClick={handleSubmit}
                            className="bg-navy text-white hover:bg-navy-hover"
                        >
                            Send Request
                        </Button>
                    </div>
                </div>
            )}
        </Modal>
    );
}
