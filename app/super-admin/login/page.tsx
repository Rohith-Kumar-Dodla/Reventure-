"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert, Lock, User, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function SuperAdminLogin() {
    const [step, setStep] = useState(1); // 1: Login, 2: 2FA
    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [twoFactorCode, setTwoFactorCode] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate step 1 success
        setTimeout(() => {
            setStep(2);
            setLoading(false);
        }, 1000);
    };

    const handle2FA = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate success and redirect
        setTimeout(() => {
            router.push("/super-admin");
            setLoading(false);
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans selection:bg-zinc-800 selection:text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,17,17,1)_0%,rgba(5,5,5,1)_100%)]" />

            {/* Ambient Background Glow */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-900/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-800/10 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-md"
            >
                <div className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 p-8 rounded-2xl shadow-2xl">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center mb-4 border border-zinc-700/50 shadow-inner">
                            <ShieldAlert className="w-7 h-7 text-zinc-400" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Access Control</h1>
                        <p className="text-zinc-500 text-sm mt-1 uppercase tracking-widest font-medium">ReVenture Super Admin</p>
                    </div>

                    {step === 1 ? (
                        <form onSubmit={handleLogin} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider ml-1">Identity</label>
                                <div className="relative group">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 px-10 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all"
                                        placeholder="Super Admin ID"
                                        value={credentials.username}
                                        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider ml-1">Access Key</label>
                                <div className="relative group">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 px-10 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all"
                                        placeholder="Enter key"
                                        value={credentials.password}
                                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-zinc-400 border-t-black rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Verify Identity
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handle2FA} className="space-y-5">
                            <div className="p-4 bg-zinc-800/30 border border-white/5 rounded-lg mb-4 text-center">
                                <p className="text-zinc-400 text-sm">Two-factor authentication is required</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider ml-1">Verification Code</label>
                                <div className="relative group">
                                    <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                    <input
                                        type="text"
                                        required
                                        maxLength={6}
                                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 px-10 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-600 transition-all tracking-[0.5em] font-mono text-center"
                                        placeholder="000 000"
                                        value={twoFactorCode}
                                        onChange={(e) => setTwoFactorCode(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-zinc-400 border-t-black rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Complete Authorization
                                        <ShieldCheck className="w-4 h-4" />
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full text-zinc-500 text-xs hover:text-zinc-300 transition-colors uppercase tracking-widest font-medium"
                            >
                                Back to login
                            </button>
                        </form>
                    )}
                </div>

                <div className="mt-8 text-center px-4">
                    <p className="text-zinc-600 text-[10px] uppercase tracking-widest leading-relaxed">
                        Authorized Personnel Only • IP Address Logged • Critical Systems Access
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
