import Link from "next/link";
import { ArrowRight, Droplets, Umbrella, Layers, Box, Zap, Sun } from "lucide-react";

const services = [
    {
        icon: Droplets,
        title: "Chemical Waterproofing",
        desc: "Polymer, acrylic, crystalline & bituminous systems.",
    },
    {
        icon: Umbrella,
        title: "Membrane Waterproofing",
        desc: "APP, EPDM, HDPE, SBS, PVC & TPO membranes.",
    },
    {
        icon: Layers,
        title: "Traditional Treatments",
        desc: "Brick bat coba, mud phuska, kota stone & brick jelly.",
    },
    {
        icon: Box,
        title: "PU & Epoxy Systems",
        desc: "PU injection grouting, coatings & epoxy flooring.",
    },
    {
        icon: Zap,
        title: "Insulation Systems",
        desc: "PUF, XPS, EPS, vermiculite & foam concrete.",
    },
    {
        icon: Sun,
        title: "Heat & Energy Solutions",
        desc: "Heat reflective coatings & cool roof technology.",
    },
];

export default function ServicesPreview() {
    return (
        <section className="py-24 bg-brand-light relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
                        Why Choose Us
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Premium Services</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        We offer comprehensive waterproofing and insulation solutions tailored to your specific needs, using world-class materials.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100 relative top-0 hover:-top-2"
                        >
                            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-brand-primary group-hover:from-brand-primary group-hover:to-brand-secondary group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-lg group-hover:scale-110">
                                <service.icon size={32} />
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-brand-dark group-hover:text-brand-primary transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 mb-8 leading-relaxed">
                                {service.desc}
                            </p>

                            <Link
                                href="/services"
                                className="inline-flex items-center text-brand-primary font-bold group-hover:translate-x-2 transition-transform duration-300"
                            >
                                Learn More <span className="sr-only">about {service.title}</span> <ArrowRight size={18} className="ml-2" />
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <Link
                        href="/services"
                        className="inline-flex items-center px-8 py-4 rounded-full bg-brand-dark text-white font-semibold hover:bg-brand-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        View All Services <ArrowRight size={20} className="ml-2" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
