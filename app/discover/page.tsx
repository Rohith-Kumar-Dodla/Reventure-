"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { FilterSidebar } from "@/components/discover/FilterSidebar";
import { StartupCard, Startup } from "@/components/discover/StartupCard";
import { StartupDetail } from "@/components/discover/StartupDetail";
import { SidePanel } from "@/components/ui/SidePanel";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { RequestModal } from "@/components/requests/RequestModal";

// Mock Data
const MOCK_STARTUPS: Startup[] = [
    {
        id: "1",
        name: "OmniScale",
        description: "Automating cloud infrastructure scaling for non-tech founders.",
        industry: "SaaS",
        stage: "Early Traction",
        status: "Active",
        intent: "Partnership",
        strengths: ["DevOps", "Backend Architecture", "Automation"],
        needs: ["Sales Strategy", "UX Design", "Marketing"],
        isVerified: true,
        details: "We have built a robust backend engine that automatically scales AWS resources based on predictive traffic patterns. However, our frontend is bare-bones and we lack a sales pipeline. Looking for a partner with strong B2B sales experience."
    },
    {
        id: "2",
        name: "Stealth Fin",
        description: "Cross-border payment settlement layer for emerging markets.",
        industry: "Fintech",
        stage: "Idea",
        status: "Stealth",
        intent: "Skill Swap",
        strengths: ["Regulatory Compliance", "Banking APIs", "Finance"],
        needs: ["Full-stack Dev", "Mobile App Dev"],
        isVerified: true,
        details: "Building the rails for faster settlements in SE Asia. We have the banking licenses sorted but need a technical co-founder or strong dev team to build the MVP."
    },
    {
        id: "3",
        name: "GreenLoop",
        description: "Circular economy marketplace for industrial waste.",
        industry: "CleanTech",
        stage: "MVP",
        status: "Struggling",
        intent: "Merger",
        strengths: ["Industry Network", "Logistics", "Operations"],
        needs: ["Tech Platform", "Capital", "Pivot Strategy"],
        isVerified: true,
        details: "We have verified demand and suppliers but our current tech stack is unscalable and failing. We are running low on runway and open to merging with a logistics tech player who needs our network."
    },
    {
        id: "4",
        name: "MediFlow",
        description: "Streamlining patient intake for private clinics.",
        industry: "HealthTech",
        stage: "Scaling",
        status: "Active",
        intent: "Revenue Share",
        strengths: ["Product Market Fit", "User Base", "Sales"],
        needs: ["AI Integration", "Data Security Audit"],
        isVerified: true,
        details: "We are growing fast but need to integrate AI for transcription. Willing to offer revenue share to an AI startup that can integrate their model into our workflow."
    }
];

export default function DiscoverPage() {
    const [selectedStartup, setSelectedStartup] = useState<Startup | null>(null);
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [requestTarget, setRequestTarget] = useState<Startup | null>(null);

    const handleOpenRequest = (startup: Startup) => {
        setRequestTarget(startup);
        setIsRequestModalOpen(true);
        // Note: We might want to keep the side panel open or close it.
        // Typically, closing the side panel or keeping the modal on top is fine.
        // Let's keep the side panel? The modal will be z-index higher.
    };

    return (
        <PageLayout>
            <div className="flex h-full">
                {/* Filters */}
                <FilterSidebar />

                {/* Main Content */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* Search / Top Bar */}
                    <div className="p-6 border-b border-navy/5 bg-white/50 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-navy">Discover Startups</h1>
                            <p className="text-navy/60 mt-1">Find high-signal partners for serious collaboration.</p>
                        </div>
                        <div className="w-72 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
                            <Input
                                placeholder="Search by problem or skill..."
                                className="pl-10 bg-white border-navy/10 focus:border-cyan/50"
                            />
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                            {MOCK_STARTUPS.map((startup) => (
                                <StartupCard
                                    key={startup.id}
                                    startup={startup}
                                    onClick={() => setSelectedStartup(startup)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Detail Panel */}
            <SidePanel
                isOpen={!!selectedStartup}
                onClose={() => setSelectedStartup(null)}
                title="Startup Profile"
            >
                {selectedStartup && (
                    <StartupDetail
                        startup={selectedStartup}
                        onRequestCollaboration={() => handleOpenRequest(selectedStartup)}
                    />
                )}
            </SidePanel>

            {/* Request Modal */}
            <RequestModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
                startupName={requestTarget?.name || ""}
            />
        </PageLayout>
    );
}
