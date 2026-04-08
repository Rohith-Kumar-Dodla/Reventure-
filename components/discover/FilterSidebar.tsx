"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Filter } from "lucide-react";

export function FilterSidebar() {
    return (
        <div className="w-64 flex-shrink-0 border-r border-navy/5 p-6 space-y-8 bg-white/50 h-full overflow-y-auto hidden lg:block">
            <div className="flex items-center gap-2 text-navy font-bold pb-4 border-b border-navy/5">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
            </div>

            {/* Industry */}
            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-navy/70">Industry</h4>
                <div className="space-y-2">
                    {["Fintech", "HealthTech", "SaaS", "E-commerce", "AI/ML"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`ind-${item}`} />
                            <Label htmlFor={`ind-${item}`} className="text-sm font-normal text-navy/80">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stage */}
            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-navy/70">Stage</h4>
                <div className="space-y-2">
                    {["Idea", "MVP", "Early Traction", "Scaling"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`stage-${item}`} />
                            <Label htmlFor={`stage-${item}`} className="text-sm font-normal text-navy/80">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Intent */}
            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-navy/70">Collaboration Intent</h4>
                <div className="space-y-2">
                    {["Skill Swap", "Co-Marketing", "Technical Integration", "Merger Discussion"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`intent-${item}`} />
                            <Label htmlFor={`intent-${item}`} className="text-sm font-normal text-navy/80">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Status - Explicitly analytical */}
            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-navy/70">Status</h4>
                <div className="space-y-2">
                    {["Active Growth", "Stable", "Pivot Mode", "Distressed/Near Shutdown"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`status-${item}`} />
                            <Label htmlFor={`status-${item}`} className="text-sm font-normal text-navy/80">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
