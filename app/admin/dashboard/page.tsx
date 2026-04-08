"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users,
    Briefcase,
    Rocket,
    Handshake,
    AlertTriangle,
    Clock,
    TrendingUp,
    CheckCircle2,
    Activity,
    ShieldAlert,
    MessageSquare,
    Zap
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
    const stats = [
        {
            title: "Pending Founders",
            value: "24",
            description: "Awaiting manual review",
            icon: Users,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
        },
        {
            title: "Pending Investors",
            value: "12",
            description: "Creditability check needed",
            icon: Briefcase,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            title: "Active Collaborations",
            value: "32",
            description: "Phase 2 tracking active",
            icon: Handshake,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
        },
        {
            title: "Total ECO-Health",
            value: "88%",
            description: "System stability score",
            icon: Activity,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
        },
    ];

    const alerts = [
        { id: 1, type: "danger", message: "High Backlog: Investor verifications > 10 items", time: "Just now" },
        { id: 2, type: "warning", message: "Anomaly: Unusual collaboration reject rate in FinTech", time: "2h ago" },
        { id: 3, type: "danger", message: "Escalation: Super Admin review needed for Case #772", time: "5h ago" },
    ];

    const ecosystemKPIs = [
        { label: "Startups Alive vs Revived", value: "85 / 12", trend: "+12%" },
        { label: "Active Collaborations", value: "32", trend: "+5%" },
        { label: "Investor Engagement Rate", value: "78%", trend: "+2.4%" },
        { label: "Verified Users Growth", value: "1,240", trend: "+18%" },
    ];

    const bottlenecks = [
        { label: "Pending Verifications", count: 36, status: "Critical", color: "bg-red-500" },
        { label: "Open Reports", count: 7, status: "Stable", color: "bg-emerald-500" },
        { label: "Verification Backlog", count: "4.2 days", status: "Warning", color: "bg-amber-500" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Ecosystem Intelligence</h2>
                    <p className="text-slate-400 mt-1">Operational insights and health monitoring for ReVenture Phase 3.</p>
                </div>
                <div className="flex gap-3">
                    <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-300 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        System Status: <span className="text-emerald-500 font-medium">Optimal</span>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-[#1E293B]/50 border-slate-800 hover:border-slate-700 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-slate-400">
                                {stat.title}
                            </CardTitle>
                            <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                            <p className="text-xs text-slate-500 mt-1">
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Anomaly Alerts (Non-intrusive) */}
            {alerts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {alerts.map((alert) => (
                        <div key={alert.id} className={cn(
                            "p-4 rounded-xl border flex items-start gap-3",
                            alert.type === 'danger' ? "bg-red-500/5 border-red-500/20" : "bg-amber-500/5 border-amber-500/20"
                        )}>
                            <AlertTriangle className={cn("w-5 h-5 mt-0.5", alert.type === 'danger' ? "text-red-500" : "text-amber-500")} />
                            <div>
                                <p className="text-sm font-medium text-white">{alert.message}</p>
                                <p className="text-xs text-slate-500 mt-1">{alert.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Ecosystem Health & Trends */}
                <div className="lg:col-span-2 space-y-8">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-blue-500" />
                                Ecosystem Health KPIs
                            </CardTitle>
                            <Badge variant="outline" className="text-blue-400 border-blue-400/20">Real-time</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-6">
                                {ecosystemKPIs.map((kpi) => (
                                    <div key={kpi.label} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                        <p className="text-xs text-slate-500 mb-1">{kpi.label}</p>
                                        <div className="flex items-end justify-between">
                                            <p className="text-xl font-bold text-white">{kpi.value}</p>
                                            <p className="text-xs text-emerald-500 font-medium">{kpi.trend}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 space-y-4">
                                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Sector Concentration</h4>
                                <div className="space-y-3">
                                    {[
                                        { sector: "FinTech", percentage: 35, color: "bg-blue-500" },
                                        { sector: "HealthTech", percentage: 25, color: "bg-emerald-500" },
                                        { sector: "CleanTech", percentage: 20, color: "bg-purple-500" },
                                        { sector: "AI/ML", percentage: 15, color: "bg-amber-500" },
                                        { sector: "Other", percentage: 5, color: "bg-slate-500" },
                                    ].map((item) => (
                                        <div key={item.sector} className="space-y-1">
                                            <div className="flex justify-between text-xs">
                                                <span className="text-slate-400">{item.sector}</span>
                                                <span className="text-slate-300 font-medium">{item.percentage}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                                <div className={cn("h-full rounded-full transition-all duration-500", item.color)} style={{ width: `${item.percentage}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white">Startup Health & Growth Lifecycle</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { label: "High Growth", count: 8, color: "bg-emerald-500", desc: "Top 10%" },
                                    { label: "Stable", count: 42, color: "bg-blue-500", desc: "On track" },
                                    { label: "At Risk", count: 3, color: "bg-amber-500", desc: "Low activity" },
                                    { label: "Inactive", count: 12, color: "bg-slate-500", desc: "No pitch updates" },
                                ].map((status) => (
                                    <div key={status.label} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center">
                                        <div className={`w-2 h-2 rounded-full ${status.color} mx-auto mb-2`} />
                                        <div className="text-2xl font-bold text-white">{status.count}</div>
                                        <div className="text-xs text-slate-500 uppercase font-semibold">{status.label}</div>
                                        <div className="text-[10px] text-slate-600 mt-1">{status.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* System Bottlenecks & Intelligence */}
                <div className="lg:col-span-1 space-y-8">
                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <Activity className="w-5 h-5 text-red-500" />
                                System Bottlenecks
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {bottlenecks.map((b, i) => (
                                <div key={i} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-sm font-semibold text-white">{b.label}</span>
                                        <Badge variant="outline" className={cn(
                                            "text-[10px] font-bold uppercase",
                                            b.status === 'Critical' ? "text-red-500 border-red-500/20" :
                                                b.status === 'Warning' ? "text-amber-500 border-amber-500/20" :
                                                    "text-emerald-500 border-emerald-500/20"
                                        )}>
                                            {b.status}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-2xl font-bold text-white">{b.count}</div>
                                        <div className="flex-1 h-1 bg-slate-800 rounded-full">
                                            <div className={cn("h-full rounded-full", b.color)} style={{ width: b.status === 'Critical' ? '80%' : b.status === 'Warning' ? '50%' : '20%' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1E293B]/50 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                                <Zap className="w-5 h-5 text-yellow-500" />
                                Investor Engagement
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { label: "Watchlist Trends", value: "High", desc: "+24% increase in saves" },
                                { label: "Permissioned Access", value: "85%", desc: "Approval rate" },
                                { label: "Direct Inquiries", value: "12", desc: "In the last 24h" },
                            ].map((item, i) => (
                                <div key={i} className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm text-slate-300">{item.label}</span>
                                        <span className="text-sm font-bold text-white">{item.value}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">{item.desc}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
