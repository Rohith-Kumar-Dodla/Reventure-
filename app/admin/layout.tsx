"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    Briefcase,
    Rocket,
    Handshake,
    ClipboardList,
    LogOut,
    Bell,
    Settings,
    ShieldCheck,
    ShieldAlert,
    MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Founders", href: "/admin/founders", icon: Users },
    { name: "Investors", href: "/admin/investors", icon: Briefcase },
    { name: "Startups", href: "/admin/startups", icon: Rocket },
    { name: "Collaborations", href: "/admin/collaborations", icon: Handshake },
    { name: "Moderation", href: "/admin/moderation", icon: ShieldAlert },
    { name: "Content Control", href: "/admin/content", icon: MessageSquare },
    { name: "Governance", href: "/admin/governance", icon: ShieldCheck },
    { name: "System Notices", href: "/admin/notifications", icon: Bell },
    { name: "Audit Logs", href: "/admin/logs", icon: ClipboardList },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Don't show sidebar on login page
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    return (
        <div className="flex h-screen bg-[#0F172A] text-slate-200 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-800 bg-[#0F172A] flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <Link href="/admin/dashboard" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">
                            ReVenture<span className="text-blue-500"> Admin</span>
                        </span>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                                    isActive
                                        ? "bg-blue-600/10 text-blue-400 border border-blue-600/20"
                                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                                )}
                            >
                                <Icon className={cn("w-5 h-5", isActive ? "text-blue-500" : "text-slate-500")} />
                                <span className="font-medium">{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Link
                        href="/admin/settings"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer transition-all"
                    >
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Admin Settings</span>
                    </Link>
                    <Link
                        href="/admin/login"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden bg-[#0F172A]">
                {/* Header */}
                <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0F172A]/50 backdrop-blur-sm z-20">
                    <div className="flex items-center gap-4">
                        <h1 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
                            {sidebarLinks.find(l => l.href === pathname)?.name || "Admin Panel"}
                        </h1>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative text-slate-400 hover:text-white transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0F172A]"></span>
                        </button>
                        <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
                            <div className="text-right">
                                <p className="text-sm font-semibold text-white">Rohith Admin</p>
                                <p className="text-xs text-slate-500">Super Admin</p>
                            </div>
                            <div className="w-9 h-9 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                                RA
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {children}
                </div>
            </main>
        </div>
    );
}
