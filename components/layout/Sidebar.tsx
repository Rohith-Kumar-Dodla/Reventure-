"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Compass, Users, GitMerge, Settings, LogOut, Inbox, Calendar, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Discover Startups", icon: Compass, href: "/discover" },
    { label: "Collaboration Requests", icon: Inbox, href: "/requests" },
    { label: "Active Collaborations", icon: GitMerge, href: "/collaborations" },
    { label: "Ecosystem", icon: Users, href: "/ecosystem" },
    { label: "Events", icon: Calendar, href: "/events" },
    { label: "Investor Visibility", icon: Eye, href: "/investor-visibility" },
    { label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();

    return (
        <aside className={cn("w-64 bg-navy text-white flex flex-col h-screen sticky top-0 md:flex hidden", className)}>
            <div className="p-6">
                <Link href="/" className="text-2xl font-bold tracking-tight text-white">
                    ReVenture<span className="text-cyan">.</span>
                </Link>
            </div>

            <nav className="flex-1 px-4 space-y-2 py-4">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium",
                                isActive ? "bg-cyan/10 text-cyan" : "text-white/60 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-white/10">
                <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/60 hover:text-red-400 hover:bg-white/5 w-full transition-colors cursor-pointer">
                    <LogOut className="h-5 w-5" />
                    Log out
                </button>
            </div>
        </aside>
    );
}
