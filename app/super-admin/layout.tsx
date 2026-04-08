"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    ShieldAlert,
    Users,
    Activity,
    Lock,
    ClipboardList,
    LogOut,
    Eye,
    Zap,
    Scale,
    Terminal
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const sidebarLinks = [
    { name: "Platform Intelligence", href: "/super-admin", icon: LayoutDashboard },
    { name: "Market Expansion", href: "/super-admin/expansion", icon: Activity },
    { name: "Partner Governance", href: "/super-admin/partners", icon: Users },
    { name: "Monetization Intelligence", href: "/super-admin/monetization", icon: Zap },
    { name: "Ecosystem Health", href: "/super-admin/health", icon: Activity },
    { name: "Roadmap & Vision", href: "/super-admin/roadmap", icon: ClipboardList },
    { name: "Crisis Management", href: "/super-admin/crisis", icon: ShieldAlert },
    { name: "Admin Governance", href: "/super-admin/governance", icon: Scale },
    { name: "Policy Engine", href: "/super-admin/policies", icon: ShieldAlert },
    { name: "Compliance & Audit", href: "/super-admin/logs", icon: Terminal },
];

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Don't show sidebar on login page
    if (pathname === "/super-admin/login") {
        return <>{children}</>;
    }

    return (
        <div className="flex h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-zinc-800 selection:text-white">
            {/* Sidebar */}
            <aside className="w-72 border-r border-zinc-900 bg-[#050505] flex flex-col relative z-30">
                <div className="p-8 pb-10">
                    <Link href="/super-admin" className="flex flex-col gap-1">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                                <ShieldAlert className="w-5 h-5 text-black" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tighter">
                                REV<span className="text-zinc-500">CORE</span>
                            </span>
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-zinc-600 mt-2">
                            Super Admin Terminal
                        </p>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group relative",
                                    isActive
                                        ? "text-white bg-zinc-900/50 border border-zinc-800/50"
                                        : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 w-1 h-5 bg-white rounded-r-full"
                                    />
                                )}
                                <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-white" : "text-zinc-600 group-hover:text-zinc-400")} />
                                <span className="font-medium text-sm tracking-tight">{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6 mt-auto border-t border-zinc-900">
                    <div className="mb-6 px-4">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">System Online</span>
                        </div>
                    </div>

                    <Link
                        href="/super-admin/login"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-900/50 transition-all border border-transparent hover:border-zinc-800"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="font-medium text-sm">Terminate Session</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Visual noise/grain overlay */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                {/* Header */}
                <header className="h-20 border-b border-zinc-900 flex items-center justify-between px-10 bg-[#050505]/80 backdrop-blur-xl z-20">
                    <div>
                        <h1 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em]">
                            {sidebarLinks.find(l => l.href === pathname)?.name || "Access level: ROOT"}
                        </h1>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-6">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest leading-none mb-1">Session Node</span>
                                <span className="text-xs font-mono text-zinc-400">#7F2-990-2A1</span>
                            </div>
                            <div className="w-px h-6 bg-zinc-900" />
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="text-xs font-bold text-white uppercase tracking-wider">Master Control</p>
                                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Active</p>
                                </div>
                                <div className="w-10 h-10 bg-zinc-900 rounded-lg border border-zinc-800 flex items-center justify-center group cursor-pointer hover:border-zinc-600 transition-all">
                                    <Users className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-[#050505] relative z-10">
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                        {children}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
