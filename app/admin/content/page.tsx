"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    BookOpen,
    Search,
    Filter,
    CheckCircle,
    XCircle,
    Eye,
    MessageSquare,
    Megaphone,
    Clock,
    User,
    ArrowRight
} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger
} from "@/components/ui/sheet";

const contentQueue = [
    {
        id: "CONT-501",
        type: "Collaboration Story",
        author: "Solaris Energy & TechFlow AI",
        title: "Pioneering Sustainable Grid Management",
        summary: "A joint case study on how AI optimized distribution for a 50MW solar farm.",
        status: "Pending Review",
        timestamp: "Yesterday",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat..."
    },
    {
        id: "CONT-505",
        type: "Ecosystem Announcement",
        author: "Admin Team",
        title: "New Integration Protocols V2",
        summary: "Updated guidelines for cross-startup data sharing.",
        status: "Draft",
        timestamp: "2h ago",
        body: "Detailed technical documentation for our new V2 protocols. This update affects all startups currently using the data synthesis API..."
    }
];

export default function ContentOversightPage() {
    const [selectedItem, setSelectedItem] = useState<any>(null);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Content & Announcements</h2>
                    <p className="text-slate-400">Review collaboration stories and publish platform-wide ecosystem updates.</p>
                </div>
                <div className="flex gap-3">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold">
                        <Megaphone className="w-4 h-4 mr-2" /> New Announcement
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Content Sidebar */}
                <div className="space-y-4">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">Filters</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {["All Content", "Stories", "Announcements", "Drafts"].map((filter, i) => (
                                <button key={filter} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${i === 0 ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                                    {filter}
                                </button>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">Guidelines</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <p className="text-[11px] text-slate-500 leading-relaxed italic">
                                    "Collaboration stories must protect proprietary data of both parties while highlighting ecosystem synergy."
                                </p>
                                <Button variant="link" className="p-0 h-auto text-[11px] text-blue-500">View Policy</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Queue */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                        <Search className="w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search drafts or stories..."
                            className="bg-transparent border-none text-sm text-white focus:outline-none flex-1"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {contentQueue.map((item) => (
                            <Card key={item.id} className="bg-[#1E293B]/50 border-slate-800 hover:border-slate-700 transition-all group">
                                <CardContent className="p-0">
                                    <div className="p-6 flex flex-col md:flex-row gap-6">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.type === 'Collaboration Story' ? 'bg-blue-500/10 text-blue-500' : 'bg-purple-500/10 text-purple-500'
                                            }`}>
                                            {item.type === 'Collaboration Story' ? <BookOpen className="w-6 h-6" /> : <Megaphone className="w-6 h-6" />}
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <div className="flex items-center gap-3">
                                                <Badge variant="outline" className="text-[10px] uppercase border-slate-700 text-slate-400">{item.type}</Badge>
                                                <span className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {item.timestamp}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                                                {item.summary}
                                            </p>
                                            <div className="flex items-center gap-4 pt-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 border border-slate-700">
                                                        <User className="w-3 h-3" />
                                                    </div>
                                                    <span className="text-xs text-slate-500">{item.author}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-row md:flex-col justify-end gap-2">
                                            <Sheet>
                                                <SheetTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800"
                                                        onClick={() => setSelectedItem(item)}
                                                    >
                                                        Review Detail <ArrowRight className="w-4 h-4 ml-2" />
                                                    </Button>
                                                </SheetTrigger>
                                                <SheetContent className="bg-[#0F172A] border-slate-800 text-white sm:max-w-2xl w-full overflow-y-auto">
                                                    <SheetHeader className="mb-8">
                                                        <SheetTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                                            {selectedItem?.type === 'Collaboration Story' ? <BookOpen className="text-blue-500" /> : <Megaphone className="text-purple-500" />}
                                                            Editorial Review
                                                        </SheetTitle>
                                                        <SheetDescription className="text-slate-400">
                                                            {selectedItem?.id}: Pending approval for platform distribution.
                                                        </SheetDescription>
                                                    </SheetHeader>

                                                    <article className="space-y-8 pb-12">
                                                        <section className="space-y-4">
                                                            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 space-y-4">
                                                                <h1 className="text-3xl font-black text-white italic tracking-tighter leading-none">
                                                                    {selectedItem?.title}
                                                                </h1>
                                                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                                                    <span>Author: {selectedItem?.author}</span>
                                                                    <span className="w-1 h-1 bg-slate-700 rounded-full" />
                                                                    <span>3 min read</span>
                                                                </div>
                                                                <div className="h-px bg-slate-800" />
                                                                <div className="text-slate-300 leading-loose text-base font-serif italic">
                                                                    {selectedItem?.body}
                                                                </div>
                                                            </div>
                                                        </section>

                                                        <section className="space-y-4 pt-4 border-t border-slate-800">
                                                            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Editorial Decision</h5>
                                                            <div className="grid grid-cols-2 gap-4">
                                                                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12">
                                                                    <CheckCircle className="w-4 h-4 mr-2" /> Approve & Publish
                                                                </Button>
                                                                <Button variant="outline" className="border-red-900 text-red-400 hover:bg-red-950/30 h-12">
                                                                    <XCircle className="w-4 h-4 mr-2" /> Request Revisions
                                                                </Button>
                                                            </div>
                                                            <textarea
                                                                className="w-full h-24 bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                                placeholder="Add editorial notes or revision requests..."
                                                            />
                                                        </section>
                                                    </article>
                                                </SheetContent>
                                            </Sheet>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
