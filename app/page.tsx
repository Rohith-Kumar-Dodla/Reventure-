"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Shield, Users, Rocket, Zap, TrendingUp, Lock, X } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-light-gray flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-cyan/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-2/3 bg-gradient-to-r from-navy/5 to-transparent blur-3xl rounded-full" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-navy/10 shadow-sm text-sm font-medium text-navy/70 mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
                </span>
                Join 500+ founders rebuilding together
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-navy mb-6 leading-tight"
              >
                Where Struggling Startups <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy via-cyan to-navy">Collaborate and Survive</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-navy/60 mb-10 max-w-2xl mx-auto cursor-default"
              >
                Discover, collaborate, and rebuild with complementary startups.
                <br className="hidden md:block" />
                No funding promises, only real collaboration.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <Link href="/auth/signup">
                  <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg shadow-xl shadow-cyan/20">
                    Apply as Founder <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-lg bg-white/50 backdrop-blur-sm">
                    Existing User Login
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 bg-white border-y border-navy/5">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-cyan font-bold tracking-wider uppercase text-sm mb-2 block">The Reality</span>
                <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">Why do 90% of startups fail?</h2>
                <p className="text-lg text-navy/70 mb-6">
                  It&apos;s not always the product. It&apos;s isolation, lack of complementary skills, and running out of runway before finding product-market fit.
                </p>
                <ul className="space-y-4">
                  {[
                    "Building in silos without feedback",
                    "Lack of technical or marketing co-founders",
                    "Burning cash on hired help instead of equity swaps",
                    "Emotional burnout from facing challenges alone"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-navy/80">
                      <div className="h-6 w-6 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                        <X className="h-4 w-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan/20 to-navy/20 blur-3xl rounded-full -z-10" />
                <div className="glass-card p-8 rounded-2xl relative z-10 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-8">
                    <div className="h-3 w-3 bg-red-400 rounded-full" />
                    <div className="h-12 w-12 bg-navy/5 rounded-lg flex items-center justify-center">
                      <TrendingUp className="text-navy h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-navy mb-2">The Solution?</h3>
                  <p className="text-navy/60">
                    Collaborative survival. By pooling resources, skills, and networks, startups can extend their runway and accelerate growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-light-gray relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-cyan font-bold tracking-wider uppercase text-sm mb-2 block">Process</span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">How ReVenture Works</h2>
              <p className="text-lg text-navy/60">
                A structured path from isolation to powerful collaboration.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Users, title: "Create Profile", desc: "Build your founder and startup profile." },
                { icon: Shield, title: "Get Verified", desc: "We ensure every member is legitimate." },
                { icon: Zap, title: "Discover Matches", desc: "Find complementary startups to partner with." },
                { icon: Rocket, title: "Collaborate", desc: "Execute projects and grow together." }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center relative group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-lg shadow-navy/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-navy/5">
                    <step.icon className="h-8 w-8 text-cyan" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">{step.title}</h3>
                  <p className="text-navy/60">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-16 bg-navy text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Built on Trust</h2>
                <p className="text-white/60">We prioritize privacy and genuine connections.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Users className="h-6 w-6 text-mint" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Founder First</div>
                    <div className="text-sm text-white/50">Built by founders</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Lock className="h-6 w-6 text-mint" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Privacy First</div>
                    <div className="text-sm text-white/50">Your data is yours</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Shield className="h-6 w-6 text-mint" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Verified Only</div>
                    <div className="text-sm text-white/50">No spam, real people</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
