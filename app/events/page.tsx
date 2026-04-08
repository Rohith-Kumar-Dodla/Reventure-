"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Video, Users, Clock } from "lucide-react";

const EVENTS = [
    {
        id: 1,
        title: "SaaS Founders Mixer",
        type: "Offline",
        location: "San Francisco, CA",
        date: "Jan 28, 2026",
        time: "6:00 PM",
        attendees: 24,
        description: "A casual evening for SaaS founders to connect and share war stories.",
        isGoing: true
    },
    {
        id: 2,
        title: "Scaling with AI - Workshop",
        type: "Online",
        location: "Google Meet",
        date: "Feb 02, 2026",
        time: "10:00 AM PST",
        attendees: 156,
        description: "Deep dive into integrating LLMs into your B2B workflow.",
        isGoing: false
    }
];

export default function EventsPage() {
    return (
        <PageLayout>
            <div className="max-w-5xl mx-auto p-8 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-navy">Events</h1>
                        <p className="text-navy/60 mt-1">Connect with the community online and offline.</p>
                    </div>
                    <Button className="bg-navy hover:bg-navy-hover text-white">
                        <Calendar className="w-4 h-4 mr-2" /> Host Event
                    </Button>
                </div>

                <div className="space-y-4">
                    {EVENTS.map((event) => (
                        <Card key={event.id} className="p-0 overflow-hidden border-navy/5 flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-navy/5 p-6 md:w-48 flex flex-col items-center justify-center text-center border-r border-navy/5">
                                <span className="text-sm font-bold text-cyan uppercase tracking-wider">{event.date.split(" ")[0]}</span>
                                <span className="text-3xl font-bold text-navy">{event.date.split(" ")[1].replace(",", "")}</span>
                                <span className="text-sm text-navy/40">{event.time}</span>
                            </div>
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-navy">{event.title}</h3>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${event.type === 'Online' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-orange-50 text-orange-700 border-orange-100'}`}>
                                            {event.type}
                                        </span>
                                    </div>
                                    <p className="text-navy/70 text-sm mb-4">
                                        {event.description}
                                    </p>
                                    <div className="flex items-center gap-4 text-sm text-navy/50">
                                        <span className="flex items-center gap-1.5">
                                            {event.type === 'Online' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                                            {event.location}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Users className="w-4 h-4" /> {event.attendees} Going
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-navy/5 flex justify-end">
                                    <Button
                                        variant={event.isGoing ? "outline" : "primary"}
                                        className={event.isGoing ? "border-green-600 text-green-700 bg-green-50 hover:bg-green-100 hover:text-green-800" : "bg-navy text-white hover:bg-navy-hover"}
                                    >
                                        {event.isGoing ? "Attending" : "RSVP Now"}
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </PageLayout>
    );
}
