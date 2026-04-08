"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface InvestorNavProps {
    userName?: string;
    showSearch?: boolean;
}

export function InvestorNav({ userName = "John Doe", showSearch = true }: InvestorNavProps) {
    const pathname = usePathname();

    const navItems = [
        { label: "Overview", href: "/investor/dashboard" },
        { label: "Discovery", href: "/investor/discover" },
        { label: "Analytics", href: "/investor/analytics" },
        { label: "Messages", href: "/investor/messages" },
    ];

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shrink-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/investor/dashboard" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center group-hover:bg-navy-hover transition-colors">
                            <span className="text-white font-bold">R</span>
                        </div>
                        <span className="font-bold text-lg text-navy tracking-tight">
                            ReVenture
                            <span className="text-mint text-[10px] font-bold px-1.5 py-0.5 bg-navy/5 rounded ml-1 uppercase leading-none">Investor</span>
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/investor/dashboard" && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "transition-colors py-2 border-b-2",
                                        isActive
                                            ? "text-navy border-navy font-semibold"
                                            : "text-gray-500 border-transparent hover:text-navy hover:border-gray-200"
                                    )}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    {showSearch && (
                        <div className="relative hidden lg:block">
                            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search startups..."
                                className="pl-9 h-9 w-64 rounded-full bg-gray-50 border border-gray-200 text-sm focus:ring-4 focus:ring-navy/5 outline-none transition-all placeholder:text-gray-400"
                            />
                        </div>
                    )}

                    <div className="flex items-center gap-2 pr-4 border-r border-gray-100 hidden sm:flex">
                        <span className="text-[10px] font-bold text-navy/30 bg-gray-50 px-2 py-1 rounded-md flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> SECURE
                        </span>
                    </div>

                    <button className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 relative transition-colors group">
                        <Bell className="w-4 h-4 text-gray-600 group-hover:text-navy" />
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>

                    <div className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs ring-2 ring-offset-2 ring-gray-200 cursor-pointer shadow-sm hover:scale-105 transition-transform">
                        {userName.split(' ').map(n => n[0]).join('')}
                    </div>
                </div>
            </div>
        </header>
    );
}
