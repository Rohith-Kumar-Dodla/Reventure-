
import Link from "next/link";
import { ArrowRight, Users, Activity, Briefcase, Zap } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface StartupCardProps {
    startup: {
        id: string;
        name: string;
        logo: string;
        industry: string;
        problem: string;
        stage: string;
        teamSize: number;
        collaborationStatus: string;
        collaborationBadge?: string;
        activityScore: number;
        matchReason?: string;
    };
    showMatchReason?: boolean;
}

export function StartupCard({ startup, showMatchReason = false }: StartupCardProps) {
    return (
        <Card className="flex flex-col h-full border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden bg-white">
            <CardContent className="p-6 flex-1">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center text-white font-bold text-lg">
                            {startup.logo}
                        </div>
                        <div>
                            <h3 className="font-bold text-navy text-lg leading-tight">{startup.name}</h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                <span className="flex items-center gap-1">
                                    <Briefcase className="w-3 h-3" /> {startup.industry}
                                </span>
                                <span>•</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-medium">
                                    {startup.stage}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Match Reason Tag */}
                {showMatchReason && startup.matchReason && (
                    <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mint/10 text-navy/70 text-xs font-semibold">
                        <Zap className="w-3 h-3 text-mint" />
                        {startup.matchReason}
                    </div>
                )}

                {/* Problem Statement */}
                <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {startup.problem}
                </p>

                {/* Metrics/Badges */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2 rounded">
                        <Users className="w-3.5 h-3.5" />
                        <span>{startup.teamSize} Members</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2 rounded">
                        <Activity className="w-3.5 h-3.5" />
                        <span>Activity: {startup.activityScore}%</span>
                    </div>
                </div>

                {/* Collaboration Badge */}
                {startup.collaborationBadge && (
                    <div className="px-3 py-1.5 bg-electric-green/10 text-navy-800 text-xs font-semibold rounded-md inline-block border border-electric-green/20">
                        ✨ {startup.collaborationBadge}
                    </div>
                )}
            </CardContent>

            <CardFooter className="p-6 pt-0 mt-auto border-t border-gray-50">
                <Link href={`/investor/startup/${startup.id}`} className="w-full mt-4">
                    <Button className="w-full bg-white border border-gray-200 text-navy hover:bg-gray-50 hover:border-navy hover:text-navy transition-all group-hover:bg-navy group-hover:text-white">
                        View Profile
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
