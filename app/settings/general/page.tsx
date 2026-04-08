"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Check, PauseCircle, Archive, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function GeneralSettingsPage() {
    const [status, setStatus] = useState<'active' | 'paused' | 'archived'>('active');

    return (
        <PageLayout>
            <div className="max-w-3xl mx-auto p-8 space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy">General Settings</h1>
                    <p className="text-navy/60">Manage your startup's operating status.</p>
                </div>

                {/* Startup Lifecycle */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Startup Lifecycle Status</CardTitle>
                        <CardDescription>
                            Update your current operating status. This affects your visibility in the discovery pool.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div
                            onClick={() => setStatus('active')}
                            className={cn(
                                "flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all",
                                status === 'active' ? "border-emerald-500 bg-emerald-50/50" : "border-gray-100 hover:border-gray-200"
                            )}
                        >
                            <div className={cn("mt-1 p-1 rounded-full", status === 'active' ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-400")}>
                                <Check className="w-4 h-4" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-navy">Active & Stable</h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Your startup is operating normally. You are visible in search and can accept collaboration requests.
                                </p>
                            </div>
                        </div>

                        <div
                            onClick={() => setStatus('paused')}
                            className={cn(
                                "flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all",
                                status === 'paused' ? "border-amber-500 bg-amber-50/50" : "border-gray-100 hover:border-gray-200"
                            )}
                        >
                            <div className={cn("mt-1 p-1 rounded-full", status === 'paused' ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-400")}>
                                <PauseCircle className="w-4 h-4" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-navy">Paused</h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Temporarily hide your startup from discovery. Existing collaborations remain active.
                                </p>
                            </div>
                        </div>

                        <div
                            onClick={() => setStatus('archived')}
                            className={cn(
                                "flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all",
                                status === 'archived' ? "border-gray-500 bg-gray-50/50" : "border-gray-100 hover:border-gray-200"
                            )}
                        >
                            <div className={cn("mt-1 p-1 rounded-full", status === 'archived' ? "bg-gray-500 text-white" : "bg-gray-100 text-gray-400")}>
                                <Archive className="w-4 h-4" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-navy">Archived</h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Project is shut down or indefinitely suspended. Profile becomes read-only and hidden from search.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end border-t border-gray-100 pt-6">
                        <Button className="bg-navy text-white">Save Status Changes</Button>
                    </CardFooter>
                </Card>
            </div>
        </PageLayout>
    );
}
