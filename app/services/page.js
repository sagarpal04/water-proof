import { Droplets, Umbrella, Layers, Box, Zap, Sun, CheckCircle } from "lucide-react";

export const metadata = {
    title: "Our Services | Kumar Waterproofing Solution",
    description: "Comprehensive waterproofing and heat protection services including Chemical, Membrane, PU Injection, and more.",
};

const serviceData = [
    {
        icon: Droplets,
        title: "Chemical Waterproofing",
        desc: "Advanced chemical solutions for complete moisture protection.",
        features: [
            "Polymer modified coating",
            "Acrylic based coating",
            "Crystalline waterproofing",
            "Bituminous waterproofing"
        ]
    },
    {
        icon: Umbrella,
        title: "Membrane Waterproofing",
        desc: "Durable membrane layers for high-traffic and critical areas.",
        features: [
            "APP & SBS membrane",
            "EPDM & PVC membrane",
            "HDPE & TPO membrane",
            "Self-adhesive membrane"
        ]
    },
    {
        icon: Layers,
        title: "Traditional Treatments",
        desc: "Time-tested waterproofing methods for long-lasting results.",
        features: [
            "Brick bat coba",
            "Mud phuska",
            "Kota stone waterproofing",
            "Brick jelly treatment"
        ]
    },
    {
        icon: Box,
        title: "PU & Epoxy Systems",
        desc: "High-performance coatings for industrial and commercial needs.",
        features: [
            "PU injection grouting",
            "PU coatings",
            "Epoxy flooring",
            "Industrial protective coatings"
        ]
    },
    {
        icon: Zap,
        title: "Insulation & Lightweight Systems",
        desc: "Thermal insulation solutions to reduce energy costs.",
        features: [
            "PUF & XPS insulation",
            "EPS insulation",
            "Vermiculite & Perlite",
            "Lightweight foam concrete"
        ]
    },
    {
        icon: Sun,
        title: "Heat & Energy Solutions",
        desc: "Innovative technologies to keep your building cool.",
        features: [
            "Heat reflective coatings",
            "Cool roof technology",
            "Thermostatic tiles",
            "Greenhouse concepts"
        ]
    }
];

export default function ServicesPage() {
    return (
        <div className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Our Services</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        We provide a wide range of specialized waterproofing and utility services tailored to protect your property.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceData.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                            <div className="mb-6 inline-block p-4 rounded-xl bg-blue-50 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                <service.icon size={32} />
                            </div>

                            <h3 className="text-2xl font-bold mb-3 text-brand-dark">{service.title}</h3>
                            <p className="text-gray-600 mb-6">{service.desc}</p>

                            <ul className="space-y-3">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                                        <CheckCircle className="shrink-0 text-brand-accent mt-0.5" size={16} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
