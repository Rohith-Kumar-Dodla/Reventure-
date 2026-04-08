"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Check, Shield, AlertCircle } from "lucide-react";

// Mock log data
const AUDIT_LOGS = [
    { id: 1, action: "Login", ip: "192.168.1.1", location: "San Francisco, US", date: "Today, 10:23 AM", status: "Success" },
    { id: 2, action: "Profile Updated", ip: "192.168.1.1", location: "San Francisco, US", date: "Today, 10:45 AM", status: "Success" },
    { id: 3, action: "Visibility Changed", ip: "192.168.1.1", location: "San Francisco, US", date: "Yesterday, 4:20 PM", status: "Success" },
    { id: 4, action: "Data Export", ip: "192.168.1.1", location: "San Francisco, US", date: "Jan 24, 2026", status: "Success" },
    { id: 5, action: "Login Attempt", ip: "45.2.1.2", location: "Unknown", date: "Jan 20, 2026", status: "Failed" },
];

export default function AuditLogPage() {
    return (
        <PageLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Audit Log</h1>
                    <p className="text-navy/60">Security events and account activity history.</p>
                </div>

                <Card>
                    <div className="relative overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Event</th>
                                    <th scope="col" className="px-6 py-3">Date</th>
                                    <th scope="col" className="px-6 py-3">IP Address</th>
                                    <th scope="col" className="px-6 py-3">Location</th>
                                    <th scope="col" className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {AUDIT_LOGS.map((log) => (
                                    <tr key={log.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-navy">
                                            {log.action}
                                        </td>
                                        <td className="px-6 py-4">
                                            {log.date}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">
                                            {log.ip}
                                        </td>
                                        <td className="px-6 py-4">
                                            {log.location}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${log.status === 'Success'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                    : 'bg-red-50 text-red-700 border-red-100'
                                                }`}>
                                                {log.status === 'Success' ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </PageLayout>
    );
}
