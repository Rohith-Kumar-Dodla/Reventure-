
import { ArrowRight, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface CollaborationStoryProps {
    story: {
        id: number;
        title: string;
        partners: string[];
        before: string;
        after: string;
        impact: string;
        image?: string;
    };
}

export function CollaborationStoryCard({ story }: CollaborationStoryProps) {
    return (
        <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group bg-white">
            <div className="flex flex-col md:flex-row h-full">
                {/* Visual Side */}
                <div className={`w-full md:w-32 lg:w-48 ${story.image || 'bg-gradient-to-br from-navy/5 to-navy/10'} p-6 flex items-center justify-center flex-shrink-0`}>
                    <TrendingUp className="w-8 h-8 text-navy/40" />
                </div>

                {/* Content Side */}
                <CardContent className="p-6 flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {story.partners.join(" + ")}
                    </div>
                    <h3 className="text-lg font-bold text-navy mb-3 group-hover:text-mint transition-colors">
                        {story.title}
                    </h3>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                            <span className="block text-gray-400 text-xs mb-1">Impact</span>
                            <span className="font-semibold text-green-600">{story.impact}</span>
                        </div>
                        <div>
                            <span className="block text-gray-400 text-xs mb-1">Outcome</span>
                            <span className="font-medium text-navy">{story.after}</span>
                        </div>
                    </div>

                    <div className="mt-auto">
                        <span className="text-sm font-semibold text-navy flex items-center gap-2 group-hover:gap-3 transition-all">
                            Read Story <ArrowRight className="w-4 h-4" />
                        </span>
                    </div>
                </CardContent>
            </div>
        </Card>
    );
}
