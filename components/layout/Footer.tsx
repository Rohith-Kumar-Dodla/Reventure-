import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-navy text-white pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold tracking-tight text-white mb-4 block">
                            ReVenture<span className="text-cyan">.</span>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed">
                            The collaboration platform for early-stage founders to survive and thrive together.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-cyan">Platform</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">How it Works</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Success Stories</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-cyan">Company</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-cyan">Legal</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-white/40">
                    <p>&copy; {new Date().getFullYear()} ReVenture Inc. All rights reserved.</p>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 text-xs text-white/30 text-center max-w-4xl mx-auto leading-relaxed">
                    <p>
                        ReVenture is a collaboration platform for startups. We do not broker investments, offer financial advice, or guarantee funding.
                        All investor interactions are opt-in and founder-controlled. We prioritize founder privacy and data sovereignty above all else.
                    </p>
                </div>
            </div>
        </footer>
    )
}
