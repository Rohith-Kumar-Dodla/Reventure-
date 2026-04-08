"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MessageSquare, ListTodo, Calendar, Files, Settings, Send } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// I'll implement a simple Chat component inline for now or separating it.
// "Professional Chat: No emojis, no reactions, no typing indicators."

const MOCK_MESSAGES = [
    { id: 1, sender: "DataFlow", text: "We have finalized the API schema. Please review the attached documentation.", time: "10:30 AM" },
    { id: 2, sender: "Me", text: "Thanks. I will have my team look at it by EOD.", time: "10:35 AM" },
    { id: 3, sender: "DataFlow", text: "Great. Let's schedule a sync for Friday to discuss implementation details.", time: "11:00 AM" }
];

export default function WorkspacePage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState("overview");
    const [messageInput, setMessageInput] = useState("");
    const [messages, setMessages] = useState(MOCK_MESSAGES);

    const handleSendMessage = () => {
        if (!messageInput.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: "Me", text: messageInput, time: "Just now" }]);
        setMessageInput("");
    };

    return (
        <PageLayout className="flex flex-col h-screen overflow-hidden">
            {/* Header */}
            <header className="bg-white border-b border-navy/5 p-4 flex items-center justify-between shadow-sm z-10">
                <div>
                    <h1 className="text-xl font-bold text-navy flex items-center gap-2">
                        DataFlow <span className="text-navy/20">/</span> Product Integration
                        <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100 ml-2">Active</span>
                    </h1>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm"><Settings className="w-4 h-4 mr-2" /> Settings</Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Content Area */}
                <div className="flex-1 overflow-y-auto bg-light-gray p-6">
                    <div className="grid grid-cols-3 gap-6">
                        {/* Main Main */}
                        <div className="col-span-2 space-y-6">
                            {/* Goals / Milestones */}
                            <div className="bg-white p-6 rounded-xl border border-navy/5 shadow-sm">
                                <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
                                    <ListTodo className="w-4 h-4 text-cyan" /> Milestones & Goals
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-light-gray/50 rounded-lg">
                                        <div className="w-5 h-5 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center text-white text-xs">✓</div>
                                        <span className="text-navy/40 line-through text-sm">Kickoff Meeting</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white border border-navy/10 rounded-lg">
                                        <div className="w-5 h-5 rounded-full border-2 border-navy/20" />
                                        <span className="text-navy font-medium text-sm">API Schema Finalization</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white border border-navy/10 rounded-lg opacity-60">
                                        <div className="w-5 h-5 rounded-full border-2 border-navy/20" />
                                        <span className="text-navy text-sm">Integration Testing</span>
                                    </div>
                                </div>
                            </div>

                            {/* Shared Notes/Docs */}
                            <div className="bg-white p-6 rounded-xl border border-navy/5 shadow-sm">
                                <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
                                    <Files className="w-4 h-4 text-amber-500" /> Shared Resources
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 border border-navy/10 rounded-lg flex items-center gap-3 hover:border-cyan/50 cursor-pointer transition-colors bg-light-gray/30">
                                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded flex items-center justify-center font-bold text-xs">DOC</div>
                                        <div>
                                            <div className="text-sm font-semibold text-navy">API_Spec_v1.pdf</div>
                                            <div className="text-xs text-navy/40">Uploaded 2h ago</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Chat Sidebar (Right) */}
                        <div className="col-span-1 bg-white border-l border-navy/5 flex flex-col h-full rounded-xl border overflow-hidden shadow-sm">
                            <div className="p-4 border-b border-navy/5 bg-navy/5">
                                <h3 className="font-bold text-navy flex items-center gap-2 text-sm">
                                    <MessageSquare className="w-4 h-4" /> Professional Chat
                                </h3>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.sender === "Me" ? "self-end items-end ml-auto" : "items-start")}>
                                        <div className={cn(
                                            "p-3 rounded-lg text-sm leading-relaxed",
                                            msg.sender === "Me" ? "bg-navy text-white rounded-br-none" : "bg-light-gray text-navy rounded-bl-none"
                                        )}>
                                            {msg.text}
                                        </div>
                                        <span className="text-[10px] text-navy/30 mt-1 font-medium">{msg.sender} • {msg.time}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 border-t border-navy/5 bg-light-gray/30">
                                <div className="flex gap-2">
                                    <input
                                        className="flex-1 bg-white border border-navy/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-cyan/50"
                                        placeholder="Type a professional message..."
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                    />
                                    <Button className="w-9 h-9 bg-navy hover:bg-navy-hover text-white p-0" onClick={handleSendMessage}>
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
