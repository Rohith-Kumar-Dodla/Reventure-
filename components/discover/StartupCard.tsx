import { BadgeCheck, ArrowRight, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Startup {
    id: string;
    name: string;
    description: string; // One-line problem statement
    industry: string;
    stage: string;
    strengths: string[];
    needs: string[];
    intent: "Merger" | "Partnership" | "Revenue Share" | "Skill Swap";
    isVerified: boolean;
    status: "Active" | "Struggling" | "Pivot" | "Stealth";
    details?: string; // Full description
}

interface StartupCardProps {
    startup: Startup;
    onClick: () => void;
}

export function StartupCard({ startup, onClick }: StartupCardProps) {
    const intentColor = {
        "Merger": "bg-purple-100 text-purple-700 border-purple-200",
        "Partnership": "bg-blue-100 text-blue-700 border-blue-200",
        "Revenue Share": "bg-emerald-100 text-emerald-700 border-emerald-200",
        "Skill Swap": "bg-amber-100 text-amber-700 border-amber-200",
    }[startup.intent];

    return (
        <Card
            className="group hover:shadow-lg transition-all duration-300 border-navy/5 hover:border-cyan/50 cursor-pointer overflow-hidden bg-white/80 backdrop-blur-sm"
            onClick={onClick}
        >
            <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-navy group-hover:text-cyan transition-colors">
                                {startup.status === "Stealth" ? "Stealth Startup" : startup.name}
                            </h3>
                            {startup.isVerified && (
                                <Shield className="w-4 h-4 text-cyan fill-cyan/10" />
                            )}
                        </div>
                        <div className="flex gap-2 text-xs font-medium text-navy/50 uppercase tracking-wider">
                            <span>{startup.industry}</span>
                            <span>•</span>
                            <span>{startup.stage}</span>
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${intentColor}`}>
                        {startup.intent}
                    </span>
                </div>

                <p className="text-navy/70 text-sm leading-relaxed border-l-2 border-navy/10 pl-3 italic">
                    "{startup.description}"
                </p>

                <div className="space-y-3 pt-2">
                    <div>
                        <p className="text-xs font-semibold text-navy/40 mb-1.5 uppercase">Offering</p>
                        <div className="flex flex-wrap gap-2">
                            {startup.strengths.slice(0, 3).map((s) => (
                                <span key={s} className="px-2 py-1 bg-navy/5 text-navy/70 text-xs rounded-md">
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-navy/40 mb-1.5 uppercase">Seeking</p>
                        <div className="flex flex-wrap gap-2">
                            {startup.needs.slice(0, 3).map((n) => (
                                <span key={n} className="px-2 py-1 bg-red-50 text-red-600/80 text-xs rounded-md">
                                    {n}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-2 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    <Button size="sm" variant="ghost" className="text-cyan hover:text-cyan-hover hover:bg-cyan/5 p-0 h-auto font-medium">
                        View Details <ArrowRight className="ml-1 w-4 h-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
