"use client";

import { motion } from "framer-motion";
import { Phone, CalendarCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-dark">
            {/* Dynamic Background
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1599880946222-29009919f9f5?q=80&w=2070&auto=format&fit=crop"
                    alt="Waterproofing background"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center mix-blend-overlay opacity-30"
                    quality={60}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-900 to-black mix-blend-multiply" />
            </div> */}

            {/* decorative blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[128px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-[128px] animate-pulse delay-1000" />

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6 backdrop-blur-md">
                        ✨ Premium Waterproofing Services in Delhi NCR
                    </span>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight tracking-tight">
                        Advanced Waterproofing & <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            Heat Protection
                        </span> Solutions
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto text-balance leading-relaxed">
                        Trusted by 500+ clients. We deliver leak-proof durability and energy efficiency for residential & commercial structures.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" size="lg" className="w-full sm:w-auto h-14 text-lg shadow-blue-900/50 hover:shadow-blue-600/50 hover:-translate-y-1" href="tel:+917678281211">
                            <Phone size={20} />
                            Call Now
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 text-lg border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white hover:text-brand-dark hover:-translate-y-1" href="/contact">
                            <CalendarCheck size={20} />
                            Get Free Inspection
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
            </motion.div>
        </section>
    );
}
