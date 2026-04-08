"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Calendar, ArrowUpRight, MessageSquare } from "lucide-react";

// Mock Ecosystem Feed
const POSTS = [
    {
        id: 1,
        author: "Sarah Chen",
        role: "Founder @ FinServe",
        content: "Just learned a hard lesson about B2B sales cycles in SE Asia. Trust is everything. Don't rush the 'close', focus on the relationship. Happy to share my playbook if anyone is interested.",
        type: "Lesson Learned",
        tags: ["Sales", "B2B", "Expansion"],
        replies: 12,
        time: "3h ago"
    },
    {
        id: 2,
        author: "Marcus Ray",
        role: "Founder @ BuildIt",
        content: "We are looking for a beta partner to test our new inventory API. Ideally a logistics startup handling >1k orders/day. Free access for 6 months in exchange for feedback.",
        type: "Request",
        tags: ["Beta Testing", "Logistics", "API"],
        replies: 5,
        time: "5h ago"
    }
];

export default function EcosystemPage() {
    return (
        <PageLayout>
            <div className="max-w-4xl mx-auto p-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-navy">Founder Ecosystem</h1>
                        <p className="text-navy/60 mt-1">A closed community for verified founders. High signal, zero noise.</p>
                    </div>
                    <Button className="bg-cyan hover:bg-cyan-hover text-navy font-bold">Create Post</Button>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {/* Feed */}
                    <div className="col-span-2 space-y-6">
                        {POSTS.map((post) => (
                            <Card key={post.id} className="p-6 border-navy/5 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-navy to-cyan flex items-center justify-center text-white font-bold text-sm">
                                            {post.author.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-navy text-sm">{post.author}</h3>
                                            <p className="text-xs text-navy/40">{post.role}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-navy/30">{post.time}</span>
                                </div>

                                <div className="mb-4">
                                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-navy/5 text-navy/60 mb-2">
                                        {post.type}
                                    </span>
                                    <p className="text-navy/80 text-sm leading-relaxed whitespace-pre-line">
                                        {post.content}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-navy/5">
                                    <div className="flex gap-2">
                                        {post.tags.map(t => (
                                            <span key={t} className="text-xs text-cyan font-medium">#{t}</span>
                                        ))}
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-navy/50 hover:text-navy gap-2">
                                        <MessageSquare className="w-4 h-4" /> {post.replies} Replies
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Sidebar Widgets */}
                    <div className="space-y-6">
                        <div className="bg-navy text-white rounded-xl p-6 shadow-xl relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-2">Upcoming Meetups</h3>
                                <p className="text-white/60 text-sm mb-4">Connect with founders IRL.</p>
                                <div className="space-y-3">
                                    <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                        <div className="text-cyan font-bold text-xs uppercase mb-1">Tomorrow, 6 PM</div>
                                        <div className="font-medium text-sm">SaaS Founder Mixer</div>
                                        <div className="text-xs text-white/50 mt-1">San Francisco • 24 Attending</div>
                                    </div>
                                </div>
                                <Button size="sm" variant="secondary" className="w-full mt-4 bg-white text-navy hover:bg-white/90">
                                    View All Events
                                </Button>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan/20 rounded-full blur-3xl" />
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
