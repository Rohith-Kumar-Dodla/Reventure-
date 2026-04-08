"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-white/80 backdrop-blur-md border-navy/5 shadow-sm" : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tight text-navy">
                    ReVenture<span className="text-cyan">.</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#how-it-works" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
                        How it works
                    </Link>
                    <Link href="#features" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
                        Features
                    </Link>
                    <Link href="#about" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
                        About
                    </Link>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link href="/auth/login">
                        <Button variant="ghost" size="sm">
                            Log in
                        </Button>
                    </Link>
                    <Link href="/auth/signup">
                        <Button variant="primary" size="sm">
                            Apply as Founder
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-navy"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-navy/10 p-4 flex flex-col gap-4 shadow-lg animate-in slide-in-from-top-2">
                    <Link
                        href="#how-it-works"
                        className="text-base font-medium text-navy/70 hover:text-navy py-2"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        How it works
                    </Link>
                    <Link
                        href="#features"
                        className="text-base font-medium text-navy/70 hover:text-navy py-2"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Features
                    </Link>
                    <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start">
                            Log in
                        </Button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="primary" className="w-full">
                            Apply as Founder
                        </Button>
                    </Link>
                </div>
            )}
        </header>
    );
}
