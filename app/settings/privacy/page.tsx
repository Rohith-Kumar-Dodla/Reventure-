"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Download, Trash2, Eye } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
    return (
        <PageLayout>
            <div className="max-w-3xl mx-auto p-8 space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Privacy & Data Control</h1>
                    <p className="text-navy/60">Manage your data footprint and compliance preferences.</p>
                </div>

                <div className="space-y-6">
                    {/* Data Visibility Shortcut */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Visibility Settings</CardTitle>
                            <CardDescription>Control how your startup appears to investors and other founders.</CardDescription>
                        </CardHeader>
                        <CardFooter className="bg-gray-50/50 border-t border-gray-100 flex justify-between items-center py-4">
                            <span className="text-sm text-gray-500">Manage anonymous mode and public fields.</span>
                            <Link href="/investor-visibility">
                                <Button variant="outline" className="gap-2">
                                    <Eye className="w-4 h-4" /> Go to Investor Visibility
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>

                    {/* Data Export */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Data Portability</CardTitle>
                            <CardDescription>Download a copy of all data associated with your startup profile.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button variant="outline" className="gap-2 text-navy">
                                <Download className="w-4 h-4" /> Download Data Archive (JSON)
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Compliance */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Consent Management</CardTitle>
                            <CardDescription>Review what you have agreed to share.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 p-3 rounded-md border border-emerald-100">
                                <Check className="w-4 h-4" />
                                <span>Platform Terms of Service (Accepted Jan 2026)</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 p-3 rounded-md border border-emerald-100">
                                <Check className="w-4 h-4" />
                                <span>Data Processing Agreement (Accepted Jan 2026)</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Danger Zone */}
                    <div className="pt-8 border-t border-navy/10">
                        <h3 className="text-red-600 font-bold mb-4">Danger Zone</h3>
                        <Card className="border-red-100 bg-red-50/30">
                            <CardHeader>
                                <CardTitle className="text-lg text-red-700">Delete Account</CardTitle>
                                <CardDescription className="text-red-900/60">
                                    Permanently remove all data, collaborations, and profile information. This action cannot be undone.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <Button variant="danger" className="gap-2 bg-red-600 hover:bg-red-700">
                                    <Trash2 className="w-4 h-4" /> Request Data Deletion
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
