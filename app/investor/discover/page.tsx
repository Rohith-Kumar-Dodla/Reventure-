
"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Bell, SlidersHorizontal, ArrowDownUp, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StartupCard } from "@/components/investor/StartupCard";
import { STARTUPS } from "@/lib/mock-investor-data";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
    SheetClose
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { InvestorNav } from "@/components/investor/InvestorNav";

export default function StartupDiscoveryPage() {
    // State for filters
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
    const [selectedStages, setSelectedStages] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string[]>([]);

    // Mock Options
    const industries = ["Fintech", "HealthTech", "CleanTech", "AgriTech", "SaaS", "DeepTech"];
    const stages = ["Idea", "MVP", "Revenue", "Scale"];
    const collaStatus = ["Solo", "Recently Collaborated", "Actively Collaborating"];

    // Filter Logic
    const filteredStartups = STARTUPS.filter(startup => {
        const matchesSearch = startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            startup.problem.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(startup.industry);
        const matchesStage = selectedStages.length === 0 || selectedStages.includes(startup.stage);

        // Simple mapping for status filter matching strictly or loosely
        // In real app, this would be robust. Here we just exclude if filter is set and no match.
        // But STARTUPS data uses "Actively Collaborating" etc strings directly.
        const matchesStatus = selectedStatus.length === 0 || selectedStatus.includes(startup.collaborationStatus);

        return matchesSearch && matchesIndustry && matchesStage && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-light-gray flex flex-col">
            <InvestorNav />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full">
                {/* Page Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-navy mb-2">Startup Discovery</h1>
                        <p className="text-gray-500">Explore verified startups ranked by collaborative equity.</p>
                    </div>
                </div>

                {/* Filters & Controls */}
                <div className="flex flex-col md:flex-row gap-4 mb-8 sticky top-20 z-20 bg-light-gray py-2 -mx-2 px-2 md:mx-0 md:px-0">

                    {/* Filter Sheet (Mobile/Desktop friendly slide-over or simple dropdowns) */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="gap-2 border-gray-300">
                                <Filter className="w-4 h-4" /> Filters
                                {(selectedIndustries.length + selectedStages.length + selectedStatus.length) > 0 && (
                                    <span className="bg-navy text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                                        {selectedIndustries.length + selectedStages.length + selectedStatus.length}
                                    </span>
                                )}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetHeader>
                                <SheetTitle>Filter Startups</SheetTitle>
                                <SheetDescription>Refine your search by industry, stage, and collaboration status.</SheetDescription>
                            </SheetHeader>
                            <div className="py-6 space-y-6">
                                {/* Industry */}
                                <div className="space-y-4">
                                    <h4 className="font-medium text-sm text-navy">Industry</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {industries.map((industry) => (
                                            <div key={industry} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`filter-${industry}`}
                                                    checked={selectedIndustries.includes(industry)}
                                                    onCheckedChange={(checked) => {
                                                        if (checked) setSelectedIndustries([...selectedIndustries, industry]);
                                                        else setSelectedIndustries(selectedIndustries.filter(i => i !== industry));
                                                    }}
                                                />
                                                <Label htmlFor={`filter-${industry}`} className="text-sm font-normal text-gray-600">{industry}</Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Stage */}
                                <div className="space-y-4">
                                    <h4 className="font-medium text-sm text-navy">Stage</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {stages.map((stage) => (
                                            <div key={stage} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`filter-${stage}`}
                                                    checked={selectedStages.includes(stage)}
                                                    onCheckedChange={(checked) => {
                                                        if (checked) setSelectedStages([...selectedStages, stage]);
                                                        else setSelectedStages(selectedStages.filter(s => s !== stage));
                                                    }}
                                                />
                                                <Label htmlFor={`filter-${stage}`} className="text-sm font-normal text-gray-600">{stage}</Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="space-y-4">
                                    <h4 className="font-medium text-sm text-navy">Collaboration Status</h4>
                                    <div className="space-y-2">
                                        {collaStatus.map((status) => (
                                            <div key={status} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`filter-${status}`}
                                                    checked={selectedStatus.includes(status)}
                                                    onCheckedChange={(checked) => {
                                                        if (checked) setSelectedStatus([...selectedStatus, status]);
                                                        else setSelectedStatus(selectedStatus.filter(s => s !== status));
                                                    }}
                                                />
                                                <Label htmlFor={`filter-${status}`} className="text-sm font-normal text-gray-600">{status}</Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <SheetFooter>
                                <Button
                                    className="w-full bg-navy text-white hover:bg-navy-hover"
                                    onClick={() => document.getElementById('close-sheet')?.click()}
                                >
                                    Apply Filters
                                </Button>
                            </SheetFooter>
                            <SheetClose id="close-sheet" className="hidden" />
                        </SheetContent>
                    </Sheet>

                    <div className="hidden md:flex items-center gap-2">
                        {/* Quick Pills for common filters if we wanted them, or just showing active tags */}
                        {selectedIndustries.map(i => (
                            <span key={i} className="inline-flex items-center gap-1 bg-white border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium text-navy shadow-sm">
                                {i} <X className="w-3 h-3 cursor-pointer text-gray-400 hover:text-red-500" onClick={() => setSelectedIndustries(selectedIndustries.filter(x => x !== i))} />
                            </span>
                        ))}
                    </div>

                    <div className="ml-auto flex items-center gap-3 w-full md:w-auto">
                        <Select defaultValue="collaborated">
                            <SelectTrigger className="w-full md:w-[180px] bg-white">
                                <div className="flex items-center gap-2">
                                    <ArrowDownUp className="w-4 h-4 text-gray-500" />
                                    <SelectValue placeholder="Sort by" />
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="collaborated">Most Collaborated</SelectItem>
                                <SelectItem value="viewed">Most Viewed</SelectItem>
                                <SelectItem value="active">Recently Active</SelectItem>
                                <SelectItem value="newest">Newest</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Results - Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredStartups.length > 0 ? (
                        filteredStartups.map((startup) => (
                            <StartupCard
                                key={startup.id}
                                startup={startup}
                                showMatchReason={true}
                            />
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-lg text-gray-500 font-medium">No startups match your filters.</p>
                            <Button variant="link" onClick={() => {
                                setSelectedIndustries([]);
                                setSelectedStages([]);
                                setSelectedStatus([]);
                                setSearchQuery("");
                            }}>Clear all filters</Button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
