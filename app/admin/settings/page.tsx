"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ShieldCheck,
    Lock,
    Users,
    Key,
    Database,
    CheckCircle2,
    Clock,
    UserCircle,
    ShieldAlert
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
    const [tfaEnabled, setTfaEnabled] = useState(false);

    const adminRoles = [
        { name: "Rohith Admin", role: "Super Admin", access: "Full System", status: "Active" },
        { name: "Sarah Content", role: "Content Admin", access: "Content, Notifications", status: "Active" },
        { name: "Mike Moderation", role: "Admin", access: "Users, Reports", status: "Active" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Security & Compliance</h2>
                <p className="text-slate-400">Manage administrative access, system security, and platform standards.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Role-Based Access Control */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <Users className="w-5 h-5 text-blue-500" />
                                Admin Role Management
                            </CardTitle>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-500">Invite Admin</Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {adminRoles.map((admin) => (
                                    <div key={admin.name} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold border border-slate-700">
                                                {admin.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{admin.name}</p>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="text-[9px] uppercase border-blue-500/20 text-blue-400">{admin.role}</Badge>
                                                    <span className="text-[10px] text-slate-500">Access: {admin.access}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-white">Edit Permissions</Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Data Integrity Checks */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <Database className="w-5 h-5 text-emerald-500" />
                                System Integrity & Compliance
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                                    <div className="flex items-center gap-3 mb-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        <span className="text-xs font-bold text-white">Database Integrity</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500">Last verified: 2 hours ago. All cryptographic hashes match.</p>
                                </div>
                                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                                    <div className="flex items-center gap-3 mb-2">
                                        <ShieldCheck className="w-4 h-4 text-blue-500" />
                                        <span className="text-xs font-bold text-white">Audit Consistency</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500">100% of admin actions logged and immutable.</p>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full border-slate-800 text-slate-400 hover:text-white group">
                                <Clock className="w-4 h-4 mr-2 group-hover:text-blue-500" /> Run Full Compliance Audit
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    {/* Security Controls */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <Lock className="w-5 h-5 text-amber-500" />
                                Security Policies
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800">
                                <div>
                                    <p className="text-xs font-bold text-white">Two-Factor Auth</p>
                                    <p className="text-[10px] text-slate-500">Secure admin login with 2FA</p>
                                </div>
                                <button
                                    onClick={() => setTfaEnabled(!tfaEnabled)}
                                    className={cn(
                                        "w-10 h-5 rounded-full relative transition-colors duration-200",
                                        tfaEnabled ? "bg-blue-600" : "bg-slate-700"
                                    )}
                                >
                                    <div className={cn(
                                        "absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-200",
                                        tfaEnabled ? "left-6" : "left-1"
                                    )} />
                                </button>
                            </div>

                            <div className="space-y-3">
                                <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Constraints</h5>
                                <div className="p-3 bg-slate-900/50 border-l-2 border-amber-500 rounded-lg">
                                    <p className="text-xs text-slate-400 italic">"No automated decision-making outside flags is currently enabled in system core."</p>
                                </div>
                                <div className="p-3 bg-slate-900/50 border-l-2 border-blue-500 rounded-lg">
                                    <p className="text-xs text-slate-400 italic">"Founder private data leaks are structurally prevented via PII masking."</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Access Settings */}
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-purple-500" />
                                Admin Session
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                                <p className="text-[10px] text-slate-500">Current Session</p>
                                <p className="text-xs font-bold text-white mt-1">expires in 4h 22m</p>
                            </div>
                            <Button variant="outline" className="w-full text-red-500 border-red-500/20 hover:bg-red-500/10">
                                Revoke All Admin Sessions
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
