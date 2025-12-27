"use client";

import { motion } from "framer-motion";

const brands = [
    "Dr. Fixit", "Zydex", "STP Limited", "Sika", "Fosroc", "X-Chem", "MYK Arment"
];

const clients = [
    "Shiv Nadar University", "Subway", "Chaayos", "R.S. Maitri Healthcare",
    "Udupi Café", "Eros Mall", "Carbon Gym", "S.B. Fabtex Pvt Ltd",
    "SKN (Gurgaon)", "Nirman India Constructions"
];

export default function Brands() {
    return (
        <section className="py-20 bg-white">
            {/* Brands We Work With */}
            <div className="container mx-auto px-4 mb-20">
                <h2 className="text-center text-xl font-semibold text-gray-500 mb-10 uppercase tracking-wider">
                    Trusted Partners & Brands
                </h2>
                <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand, i) => (
                        <span key={i} className="text-2xl md:text-3xl font-bold text-slate-400 hover:text-brand-primary transition-colors cursor-default">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>

            {/* Notable Clients */}
            <div className="container mx-auto px-4">
                <div className="bg-brand-dark rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-600/20 pattern-grid-lg opacity-10" />
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 relative z-10">Notable Clients</h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
                        {clients.map((client, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white/10 backdrop-blur-sm p-4 rounded-lg flex items-center justify-center text-sm md:text-base font-medium min-h-[80px]"
                            >
                                {client}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
