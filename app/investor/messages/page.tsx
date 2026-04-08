"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Search, Bell, ArrowLeft, Send,
    Calendar, FileText, Download,
    MoreVertical, ShieldCheck, Zap,
    Clock, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { STARTUPS } from "@/lib/mock-investor-data";

import { InvestorNav } from "@/components/investor/InvestorNav";

export default function InvestorMessagesPage() {
    const [selectedChat, setSelectedChat] = useState(STARTUPS[0]);
    const [message, setMessage] = useState("");

    const chats = [
        {
            startup: STARTUPS[0],
            lastMessage: "Looking forward to our discussion on Thursday.",
            time: "10m ago",
            unread: 2,
            status: "Discussion"
        },
        {
            startup: STARTUPS[1],
            lastMessage: "The Q4 financial summary has been uploaded.",
            time: "2h ago",
            unread: 0,
            status: "Diligence"
        },
        {
            startup: STARTUPS[3],
            lastMessage: "Founder approved your access request.",
            time: "1d ago",
            unread: 0,
            status: "New"
        },
    ];

    const mockMessages = [
        { sender: "founder", text: "Hi John, thanks for the interest in EcoLoop. I saw your request for metrics.", time: "Yesterday, 3:45 PM" },
        { sender: "investor", text: "Hi Sarah, your traction in the circular economy space is impressive. I'd love to understand the unit economics better.", time: "Yesterday, 4:10 PM" },
        { sender: "founder", text: "Absolutely. I've unlocked the financial summary for you. We are also doing a pilot with LogiCorp which I can walk you through.", time: "10:15 AM" },
        { sender: "investor", text: "Excellent. Looking forward to our discussion on Thursday.", time: "10:20 AM" },
    ];

    return (
        <div className="h-screen bg-light-gray flex flex-col overflow-hidden">
            <InvestorNav showSearch={false} />

            <main className="flex-1 flex overflow-hidden">
                {/* Conversations Sidebar */}
                <aside className="w-80 bg-white border-r border-gray-200 flex flex-col shrink-0">
                    <div className="p-4 border-b border-gray-100">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search connections..."
                                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-navy/20 transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {chats.map((chat, i) => (
                            <div
                                key={i}
                                onClick={() => setSelectedChat(chat.startup)}
                                className={`p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors relative ${selectedChat.id === chat.startup.id ? 'bg-mint/5 border-l-4 border-l-navy' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-navy text-sm">{chat.startup.name}</h3>
                                    <span className="text-[10px] text-gray-400 uppercase font-medium">{chat.time}</span>
                                </div>
                                <p className="text-xs text-gray-500 truncate pr-4">{chat.lastMessage}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 font-bold uppercase tracking-tighter">{chat.status}</span>
                                    {chat.unread > 0 && (
                                        <span className="bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{chat.unread}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Chat Area */}
                <section className="flex-1 flex flex-col bg-white">
                    {/* Chat Header */}
                    <div className="h-16 border-b border-gray-100 flex items-center justify-between px-6 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center text-white font-bold text-xl uppercase">
                                {selectedChat.logo}
                            </div>
                            <div>
                                <h2 className="font-bold text-navy">{selectedChat.name}</h2>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    <span className="text-xs text-gray-400 font-medium">Founder is online</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="text-xs gap-1.5 border-gray-200">
                                <Calendar className="w-3.5 h-3.5" /> Book 15m Call
                            </Button>
                            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
                        <div className="flex justify-center">
                            <span className="text-[10px] bg-white border border-gray-200 px-3 py-1 rounded-full text-gray-400 font-bold uppercase tracking-widest">
                                Connection approved on Jan 24, 2026
                            </span>
                        </div>

                        {mockMessages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.sender === 'investor' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[70%] ${msg.sender === 'investor' ? 'bg-navy text-white rounded-2xl rounded-tr-none' : 'bg-white border border-gray-100 text-navy rounded-2xl rounded-tl-none'} p-4 shadow-sm`}>
                                    <p className="text-sm leading-relaxed">{msg.text}</p>
                                    <div className={`text-[10px] mt-2 flex items-center gap-1 ${msg.sender === 'investor' ? 'text-white/60 justify-end' : 'text-gray-400'}`}>
                                        {msg.time}
                                        {msg.sender === 'investor' && <Check className="w-3 h-3" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-gray-100">
                        <div className="max-w-4xl mx-auto flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 focus-within:ring-2 focus-within:ring-navy/5 transition-all">
                            <textarea
                                rows={1}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Write a message..."
                                className="flex-1 py-2 px-3 bg-transparent border-none focus:outline-none text-sm resize-none"
                            />
                            <Button className="bg-navy text-white hover:bg-navy-hover h-9 w-9 p-0 rounded-lg shrink-0">
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Right Context Sidebar */}
                <aside className="w-72 bg-gray-50 border-l border-gray-200 overflow-y-auto hidden lg:block">
                    <div className="p-6 space-y-8">
                        {/* Context Header */}
                        <div>
                            <h3 className="text-[10px] font-bold text-navy/40 uppercase tracking-widest mb-4">Context</h3>
                            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="text-sm font-bold text-navy mb-1">{selectedChat.name}</div>
                                <div className="text-xs text-gray-500 mb-3">{selectedChat.industry} • {selectedChat.stage}</div>
                                <Link href={`/investor/startup/${selectedChat.id}`}>
                                    <Button variant="ghost" size="sm" className="w-full text-xs h-7 text-mint hover:bg-mint/10">View Full Profile</Button>
                                </Link>
                            </div>
                        </div>

                        {/* Shared Documents */}
                        <div>
                            <h3 className="text-[10px] font-bold text-navy/40 uppercase tracking-widest mb-4">Unlocked Documents</h3>
                            <div className="space-y-2">
                                {[
                                    { name: "Series A Pitch Deck", size: "2.4 MB", type: "PDF" },
                                    { name: "Financial Model V3", size: "1.2 MB", type: "XLSX" },
                                ].map((doc, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 hover:border-navy/20 cursor-pointer group transition-all">
                                        <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center">
                                            <FileText className="w-4 h-4 text-gray-400 group-hover:text-navy transition-colors" />
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="text-[11px] font-bold text-navy truncate">{doc.name}</div>
                                            <div className="text-[9px] text-gray-400 uppercase">{doc.type} • {doc.size}</div>
                                        </div>
                                        <Download className="w-3.5 h-3.5 text-gray-300 group-hover:text-navy transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Milestones */}
                        <div>
                            <h3 className="text-[10px] font-bold text-navy/40 uppercase tracking-widest mb-4">Recent Signals</h3>
                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-mint mt-1.5"></div>
                                    <div>
                                        <div className="text-xs font-bold text-navy">Collaboration Milestone</div>
                                        <p className="text-[10px] text-gray-500">Completed pilot with LogiTrans successfully.</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5"></div>
                                    <div>
                                        <div className="text-xs font-bold text-navy">Consistency Update</div>
                                        <p className="text-[10px] text-gray-500">Founder active score increased to 95.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Compliance Notice */}
                        <div className="p-4 bg-navy/5 rounded-xl border border-navy/10 text-center">
                            <Clock className="w-5 h-5 text-navy/40 mx-auto mb-2" />
                            <p className="text-[10px] text-navy/60 font-medium">
                                This secure channel will stay active as long as both parties remain engaged.
                            </p>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
}
