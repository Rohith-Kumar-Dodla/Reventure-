"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, FileText, CreditCard, Building } from "lucide-react";
import Link from "next/link";

const SETTINGS_SECTIONS = [
    { label: "General & Status", icon: Building, href: "/settings/general", desc: "Manage startup status, lifecycle, and basic info." },
    { label: "Privacy & Data", icon: Shield, href: "/settings/privacy", desc: "Control data visibility, export data, and compliance." },
    { label: "Audit Log", icon: FileText, href: "/settings/audit", desc: "View security events and activity history." },
    { label: "Subscription", icon: CreditCard, href: "/settings/billing", desc: "Manage your plan and billing details." },
];

export default function SettingsPage() {
    return (
        <PageLayout>
            <div className="max-w-4xl mx-auto p-8 space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-navy">Settings</h1>
                    <p className="text-navy/60 mt-1">Manage your account, privacy, and platform preferences.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {SETTINGS_SECTIONS.map((item) => (
                        <Link key={item.href} href={item.href}>
                            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-navy/5 group">
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-2 bg-navy/5 rounded-lg text-navy group-hover:bg-cyan/10 group-hover:text-cyan transition-colors">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <CardTitle className="text-lg text-navy">{item.label}</CardTitle>
                                    </div>
                                    <CardDescription>{item.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </PageLayout>
    )
}
