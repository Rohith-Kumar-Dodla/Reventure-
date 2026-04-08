"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, Activity, Plus, Settings2, Power, Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const regions = [
    { id: 1, name: "North America", status: "Active", nodes: 1240, language: "English", compliance: "SEC/FINRA", health: 92 },
    { id: 2, name: "European Union", status: "Active", nodes: 890, language: "Multi (24)", compliance: "GDPR/MiFID II", health: 88 },
    { id: 3, name: "Southeast Asia", status: "Active", nodes: 560, language: "Multi (11)", compliance: "MAS/OJK", health: 95 },
    { id: 4, name: "India", status: "Active", nodes: 420, language: "English/Hindi", compliance: "RBI/SEBI", health: 84 },
    { id: 5, name: "Latin America", status: "Beta", nodes: 150, language: "Spanish/Port.", compliance: "Variable", health: 76 },
    { id: 6, name: "Middle East", status: "Beta", nodes: 85, language: "Arabic/English", compliance: "ADGM/DIFC", health: 62 },
];

export default function ExpansionControl() {
    const [selectedRegion, setSelectedRegion] = useState(regions[0]);

    return (
        <div className="space-y-10">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Market Expansion</h2>
                    <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-medium">Control global reach and region-specific ecosystem parameters.</p>
                </div>
                <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Initialize New Region
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Region List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {regions.map((region) => (
                            <motion.button
                                whileHover={{ y: -2 }}
                                key={region.id}
                                onClick={() => setSelectedRegion(region)}
                                className={cn(
                                    "p-6 rounded-2xl border text-left transition-all group",
                                    selectedRegion.id === region.id
                                        ? "bg-zinc-900 border-zinc-700 ring-1 ring-zinc-700"
                                        : "bg-zinc-900/30 border-zinc-800/50 hover:border-zinc-700"
                                )}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg group-hover:border-zinc-700 transition-colors">
                                        <Globe className={cn("w-5 h-5", selectedRegion.id === region.id ? "text-white" : "text-zinc-500")} />
                                    </div>
                                    <span className={cn(
                                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter",
                                        region.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                                    )}>
                                        {region.status}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1">{region.name}</h3>
                                <div className="flex items-center gap-4 mt-4">
                                    <div>
                                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Active Nodes</p>
                                        <p className="text-sm font-mono text-zinc-400">{region.nodes}</p>
                                    </div>
                                    <div className="w-px h-8 bg-zinc-800" />
                                    <div>
                                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Health</p>
                                        <p className="text-sm font-mono text-zinc-400">{region.health}%</p>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Control Panel */}
                <div className="space-y-6">
                    <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-3xl sticky top-10">
                        <div className="flex items-center gap-3 mb-8">
                            <Settings2 className="w-5 h-5 text-zinc-400" />
                            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Control: {selectedRegion.name}</h3>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Operational Status</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="flex flex-col items-center gap-2 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl group hover:bg-emerald-500/20 transition-all">
                                        <Power className="w-5 h-5 text-emerald-500" />
                                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Online</span>
                                    </button>
                                    <button className="flex flex-col items-center gap-2 p-4 bg-zinc-950 border border-zinc-900 rounded-xl group hover:bg-red-500/10 hover:border-red-500/20 transition-all">
                                        <Power className="w-5 h-5 text-zinc-600 group-hover:text-red-500" />
                                        <span className="text-[10px] font-bold text-zinc-600 group-hover:text-red-500 uppercase tracking-widest">Offboard</span>
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Localization & Compliance</h4>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <Languages className="w-4 h-4 text-zinc-500" />
                                            <span className="text-xs font-bold text-zinc-400">Primary Language</span>
                                        </div>
                                        <span className="text-xs font-mono text-white">{selectedRegion.language}</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <MapPin className="w-4 h-4 text-zinc-500" />
                                            <span className="text-xs font-bold text-zinc-400">Jurisdiction</span>
                                        </div>
                                        <span className="text-xs font-mono text-white">{selectedRegion.compliance}</span>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-4 bg-white text-black rounded-xl text-xs font-bold hover:bg-zinc-200 transition-all uppercase tracking-widest mt-4">
                                Save Regional Config
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
