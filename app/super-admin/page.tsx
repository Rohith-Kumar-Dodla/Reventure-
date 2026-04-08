"use client";

import {
    Users,
    ShieldAlert,
    Activity,
    MessageSquare,
    AlertTriangle,
    ArrowUpRight,
    Search,
    Filter,
    ArrowDownRight,
    Zap,
    Scale,
    HeartPulse,
    ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const strategicInsights = [
    { name: "Startup Survival Rate", value: "84.2%", change: "+2.4%", trend: "up", icon: HeartPulse, description: "Post-revival recovery tracking" },
    { name: "Collab Success Ratio", value: "68%", change: "+15%", trend: "up", icon: Zap, description: "Active partnership conversion" },
    { name: "Investor Depth", value: "4.2x", change: "Steady", trend: "neutral", icon: Users, description: "Average capital touchpoints" },
    { name: "Growth Velocity", value: "1.8", change: "+0.3", trend: "up", icon: Activity, description: "Ecosystem network expansion" },
];

const ecosystemHeatmaps = [
    { region: "North America", velocity: 85, activeNodes: 1240, status: "High Growth" },
    { region: "Western Europe", velocity: 62, activeNodes: 890, status: "Stabilizing" },
    { region: "Southeast Asia", velocity: 94, activeNodes: 560, status: "Hyper Growth" },
    { region: "MENA", velocity: 41, activeNodes: 150, status: "Emerging" },
];

export default function SuperAdminDashboard() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Platform Intelligence</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Strategic oversight and ecosystem trajectory analytics.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all uppercase tracking-widest">
                        Generate Report
                    </button>
                    <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest">
                        Strategy Room
                    </button>
                </div>
            </div>

            {/* Strategic Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {strategicInsights.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={stat.name}
                            className="bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-2xl hover:border-zinc-700 transition-all group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl group-hover:border-zinc-600 transition-all">
                                    <Icon className="w-5 h-5 text-zinc-400" />
                                </div>
                                <div className={cn(
                                    "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full",
                                    stat.trend === "up" ? "text-emerald-500 bg-emerald-500/5" : "text-zinc-500 bg-zinc-500/5"
                                )}>
                                    {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : null}
                                    {stat.change}
                                </div>
                            </div>
                            <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.name}</h3>
                            <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                            <p className="text-[10px] text-zinc-600 mt-2 font-medium">{stat.description}</p>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sector Growth Heatmap */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                            <Activity className="w-5 h-5 text-zinc-400" />
                            <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Ecosystem Heatmap</h3>
                        </div>
                        <div className="flex gap-2">
                            <button className="text-[10px] font-bold px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-500 rounded-lg hover:text-white transition-colors uppercase tracking-widest leading-none">
                                Geography
                            </button>
                            <button className="text-[10px] font-bold px-3 py-1 bg-zinc-800 border border-zinc-700 text-white rounded-lg hover:text-white transition-colors uppercase tracking-widest leading-none">
                                Sector
                            </button>
                        </div>
                    </div>

                    <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl p-6">
                        <div className="space-y-6">
                            {ecosystemHeatmaps.map((item) => (
                                <div key={item.region} className="space-y-2">
                                    <div className="flex justify-between items-end px-1">
                                        <div>
                                            <span className="text-xs font-bold text-white">{item.region}</span>
                                            <span className="ml-3 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{item.status}</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-zinc-400">{item.activeNodes} Nodes</span>
                                    </div>
                                    <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden flex">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.velocity}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className={cn(
                                                "h-full rounded-full transition-all duration-1000",
                                                item.velocity > 80 ? "bg-white" : "bg-zinc-700"
                                            )}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Growth Trends */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <ArrowUpRight className="w-5 h-5 text-zinc-400" />
                        <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Strategic Trends</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="p-5 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl">
                            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Founder-Investor Synergy</h4>
                            <div className="h-32 flex items-end gap-2 px-2">
                                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex-1 bg-zinc-800 rounded-t-sm group-hover:bg-zinc-600 transition-colors"
                                    />
                                ))}
                            </div>
                            <div className="flex justify-between mt-4 text-[10px] font-bold text-zinc-700 uppercase tracking-widest">
                                <span>Aug</span>
                                <span>Sep</span>
                                <span>Oct</span>
                                <span>Nov</span>
                            </div>
                        </div>

                        <div className="p-5 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl">
                            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Churn Signal Detection</h4>
                            <div className="flex items-center justify-between bg-zinc-950 p-4 rounded-xl border border-zinc-900">
                                <div>
                                    <p className="text-2xl font-bold text-white tracking-tight">0.8%</p>
                                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Negative Trend</p>
                                </div>
                                <div className="p-3 bg-emerald-500/5 rounded-full">
                                    <ArrowDownRight className="w-5 h-5 text-emerald-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
