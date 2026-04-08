import { Button } from "@/components/ui/button";
import { Startup } from "./StartupCard";
import { BadgeCheck, Building2, TrendingUp, Users, Target, ShieldAlert, CheckCircle2 } from "lucide-react";

interface StartupDetailProps {
    startup: Startup;
    onRequestCollaboration: () => void;
}

export function StartupDetail({ startup, onRequestCollaboration }: StartupDetailProps) {
    return (
        <div className="space-y-8">
            {/* Header Info */}
            <div className="space-y-4">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-2xl font-bold text-navy flex items-center gap-2">
                            {startup.name}
                            {startup.isVerified && <BadgeCheck className="text-cyan h-6 w-6" />}
                        </h3>
                        <p className="text-navy/60 font-medium">{startup.industry} • {startup.stage}</p>
                    </div>
                    {/* Intent Badge */}
                    <div className="bg-gradient-to-r from-navy to-navy/90 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md">
                        Open to: {startup.intent}
                    </div>
                </div>

                <p className="text-lg text-navy/80 leading-relaxed font-light border-l-4 border-cyan pl-4 bg-cyan/5 py-4 rounded-r-lg">
                    {startup.description}
                </p>
            </div>

            {/* Core Stats / info grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-light-gray rounded-xl border border-navy/5">
                    <div className="flex items-center gap-2 mb-2 text-navy/60 font-semibold text-sm uppercase">
                        <TrendingUp className="w-4 h-4" /> Current Status
                    </div>
                    <div className="font-bold text-navy">{startup.status}</div>
                </div>
                <div className="p-4 bg-light-gray rounded-xl border border-navy/5">
                    <div className="flex items-center gap-2 mb-2 text-navy/60 font-semibold text-sm uppercase">
                        <Users className="w-4 h-4" /> Team Size
                    </div>
                    <div className="font-bold text-navy">Small (1-5)</div>
                </div>
            </div>

            {/* Deep Dive */}
            <div className="space-y-6">
                <div>
                    <h4 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                        <CheckCircle2 className="text-emerald-500 w-5 h-5" /> What We Offer (Strengths)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {startup.strengths.map((s) => (
                            <span key={s} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md font-medium text-sm">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                        <ShieldAlert className="text-amber-500 w-5 h-5" /> Help Needed (Challenges)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {startup.needs.map((n) => (
                            <span key={n} className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-md font-medium text-sm">
                                {n}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Detailed Description */}
            <div className="prose prose-sm prose-navy max-w-none">
                <h4 className="text-lg font-bold text-navy mb-2">About the Startup</h4>
                <p className="text-navy/70">
                    {startup.details || "This startup is operating in stealth mode with a focus on solving core infrastructure problems. They have strong technical foundations but require assistance in go-to-market strategies."}
                </p>
            </div>

            {/* Action */}
            <div className="pt-8 border-t border-navy/10 sticky bottom-0 bg-white/95 backdrop-blur py-4 -mx-6 px-6 -mb-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <Button
                    className="w-full bg-navy hover:bg-navy-hover text-white h-12 text-lg shadow-xl shadow-navy/20 transition-transform active:scale-[0.99]"
                    onClick={onRequestCollaboration}
                >
                    Request Collaboration
                </Button>
                <p className="text-center text-xs text-navy/40 mt-3">
                    Sending a request initiates a professional connection discussion.
                </p>
            </div>
        </div>
    );
}
