"use client";

import {
    ClipboardList,
    FileText,
    History,
    Save,
    Search,
    ChevronRight,
    Lock,
    Eye,
    Globe,
    ShieldCheck,
    AlertCircle,
    Download,
    EyeOff,
    ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const legalDocuments = [
    { id: "DOC-TOS", name: "Terms of Service", lastUpdated: "Jan 10, 2026", version: "4.2.0", status: "Active" },
    { id: "DOC-PRIV", name: "Privacy Policy", lastUpdated: "Jan 12, 2026", version: "3.1.2", status: "Active" },
    { id: "DOC-DISC", name: "Investment Disclaimer", lastUpdated: "Dec 15, 2025", version: "2.0.1", status: "Active" },
    { id: "DOC-RETE", name: "Data Retention Policy", lastUpdated: "Jan 20, 2026", version: "1.5.0", status: "Draft" },
    { id: "DOC-COOK", name: "Cookie Declaration", lastUpdated: "Nov 22, 2025", version: "1.0.4", status: "Active" }
];

const retentionRules = [
    { entity: "User Activity Logs", period: "2 Years", action: "Archive & Anonymize" },
    { entity: "Direct Messages", period: "5 Years", action: "Permanent Delete" },
    { entity: "Investment Proofs", period: "10 Years", action: "Cold Storage" },
    { entity: "Startup Pitch Decks", period: "7 Years", action: "Archive" }
];

export default function LegalCompliancePage() {
    const [selectedDoc, setSelectedDoc] = useState(legalDocuments[0]);

    return (
        <div className="space-y-10 pb-20">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <ClipboardList className="w-5 h-5 text-zinc-500" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Compliance Protocol</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Legal & Compliance</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium max-w-2xl">
                        Manage the platform's legal foundation. Update governing documents, configure data retention requirements, and oversee compliance status.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Version History
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        Publish Update
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Document Selector Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden">
                        <div className="p-4 border-b border-zinc-900 bg-zinc-900/20 flex items-center justify-between">
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2">Master Documents</span>
                            <button className="p-1.5 text-zinc-600 hover:text-white transition-colors">
                                <Search className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="p-2 space-y-1">
                            {legalDocuments.map((doc) => (
                                <button
                                    key={doc.id}
                                    onClick={() => setSelectedDoc(doc)}
                                    className={cn(
                                        "w-full p-4 rounded-xl flex items-center justify-between group transition-all text-left",
                                        selectedDoc.id === doc.id ? "bg-zinc-900 border border-zinc-800" : "hover:bg-zinc-900/50"
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "w-10 h-10 rounded-lg flex items-center justify-center border transition-colors",
                                            selectedDoc.id === doc.id ? "bg-zinc-950 border-zinc-800 text-white" : "bg-transparent border-zinc-900 text-zinc-600 group-hover:border-zinc-800"
                                        )}>
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className={cn("text-sm font-bold transition-colors", selectedDoc.id === doc.id ? "text-white" : "text-zinc-500 group-hover:text-zinc-300")}>{doc.name}</h4>
                                            <span className="text-[10px] font-mono text-zinc-700 group-hover:text-zinc-600 transition-colors uppercase">v{doc.version} • {doc.status}</span>
                                        </div>
                                    </div>
                                    <ChevronRight className={cn("w-4 h-4 transition-all", selectedDoc.id === doc.id ? "text-white opacity-100" : "text-zinc-800 opacity-0 group-hover:opacity-100")} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Stats / Compliance Check */}
                    <div className="p-6 bg-zinc-900/10 border border-zinc-800/50 rounded-2xl space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Compliance Health</h4>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded tracking-tighter">Verified</span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-500 font-medium">GDPR / DSAR Response</span>
                                <span className="text-xs font-mono text-zinc-300 font-bold">L-0 (Active)</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-500 font-medium">Data Residency</span>
                                <span className="text-xs font-mono text-zinc-300 font-bold">Multi-Node</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Document Editor Component */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden flex flex-col h-[600px]">
                        <div className="p-6 border-b border-zinc-900 flex items-center justify-between bg-zinc-900/40 backdrop-blur-md">
                            <div className="flex items-center gap-6">
                                <div>
                                    <h3 className="text-lg font-bold text-white tracking-tight">{selectedDoc.name}</h3>
                                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">Master Instance: {selectedDoc.id}</p>
                                </div>
                                <div className="h-8 w-px bg-zinc-800" />
                                <div className="flex gap-4">
                                    <button className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">
                                        <Eye className="w-4 h-4" />
                                        Preview
                                    </button>
                                    <button className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">
                                        <ExternalLink className="w-4 h-4" />
                                        Public Link
                                    </button>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="p-2 bg-zinc-950 border border-zinc-900 rounded-lg text-zinc-500 hover:text-white transition-all">
                                    <Download className="w-4 h-4" />
                                </button>
                                <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-400 hover:text-white transition-all uppercase tracking-widest">
                                    Edit Content
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 p-10 overflow-y-auto bg-zinc-950/20 select-none">
                            <div className="max-w-3xl mx-auto space-y-8 opacity-40 blur-[1px]">
                                <div className="h-6 w-3/4 bg-zinc-900 rounded" />
                                <div className="space-y-4">
                                    <div className="h-4 w-full bg-zinc-900/50 rounded" />
                                    <div className="h-4 w-full bg-zinc-900/50 rounded" />
                                    <div className="h-4 w-5/6 bg-zinc-900/50 rounded" />
                                </div>
                                <div className="h-6 w-1/2 bg-zinc-900 rounded" />
                                <div className="space-y-4">
                                    <div className="h-4 w-full bg-zinc-900/50 rounded" />
                                    <div className="h-4 w-full bg-zinc-900/50 rounded" />
                                    <div className="h-4 w-full bg-zinc-900/50 rounded" />
                                    <div className="h-4 w-3/4 bg-zinc-900/50 rounded" />
                                </div>
                                <div className="h-40 w-full bg-zinc-900/20 rounded-xl border border-dashed border-zinc-800" />
                            </div>

                            {/* Editor Overlay */}
                            <div className="absolute inset-x-0 bottom-0 top-[88px] flex items-center justify-center bg-zinc-950/10 backdrop-blur-[2px]">
                                <div className="bg-zinc-900/80 border border-zinc-800 p-8 rounded-2xl text-center max-w-sm shadow-2xl">
                                    <Lock className="w-10 h-10 text-zinc-600 mx-auto mb-4" />
                                    <h4 className="text-white font-bold mb-2 uppercase tracking-tighter">Draft Access Required</h4>
                                    <p className="text-zinc-500 text-xs leading-relaxed mb-6 font-medium">
                                        You are currently viewing the <span className="text-emerald-500">Live Production Instance</span>. To edit this document, you must first create a new <code className="bg-zinc-950 px-1 py-0.5 rounded text-zinc-400">DOC-EDIT</code> branch.
                                    </p>
                                    <button className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-all">
                                        Create New Version Branch
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data Retention Rules Table */}
                    <div className="space-y-6 pt-4">
                        <div className="flex items-center gap-3 px-2">
                            <Globe className="w-5 h-5 text-zinc-500" />
                            <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Data Retention Matrix</h3>
                        </div>
                        <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-zinc-900/40 border-b border-zinc-900">
                                        <th className="px-6 py-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Target Entity Class</th>
                                        <th className="px-6 py-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Retention Period</th>
                                        <th className="px-6 py-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Lifecycle Action</th>
                                        <th className="px-6 py-4"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-900">
                                    {retentionRules.map((rule) => (
                                        <tr key={rule.entity} className="group hover:bg-zinc-900/40 transition-all">
                                            <td className="px-6 py-5">
                                                <span className="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">{rule.entity}</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors uppercase tracking-widest">{rule.period}</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                                    <span className="text-xs font-medium text-zinc-500">{rule.action}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <button className="text-[10px] font-bold text-zinc-700 hover:text-white uppercase tracking-widest transition-colors">
                                                    Configure
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-4 mx-2">
                            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-zinc-600 font-medium leading-relaxed italic">
                                Note: Changing retention periods may trigger immediate data lifecycle operations (cleanup/archiving) across all nodes.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
