import { ShieldCheck, Users, Target } from "lucide-react";

export const metadata = {
    title: "About Us | Kumar Waterproofing Solution",
    description: "Learn about our 10+ years of experience in waterproofing and heat protection services in Delhi NCR.",
};

export default function AboutPage() {
    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">About Us</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Kumar Waterproofing Solution is a trusted name in the industry, delivering high-quality solutions to protect buildings from water damage and heat exposure.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 text-brand-primary">Our Expertise</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            With years of expertise and a dedicated team of professionals, we ensure durability, efficiency, and long-term protection for residential, commercial, and industrial spaces.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Our commitment to excellence and customer satisfaction has made us a preferred choice for leading brands and prestigious institutions across India. We combine traditional expertise with modern waterproofing technologies to deliver superior results.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                            {[
                                "10+ Years Experience",
                                "Advanced Technology",
                                "Certified Experts",
                                "Pan India Service"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-brand-dark font-medium">
                                    <ShieldCheck className="text-brand-accent" size={20} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl bg-slate-100">
                        {/* Placeholder for About Image */}
                        <div className="absolute inset-0 bg-blue-100 flex items-center justify-center text-blue-300">
                            <Users size={64} />
                        </div>
                    </div>
                </div>

                {/* Mission/Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
                    <div className="bg-brand-primary p-8 rounded-2xl">
                        <Target className="mb-4" size={40} />
                        <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                        <p className="opacity-90">
                            To provide top-tier waterproofing and thermal insulation services that enhance the longevity and safety of structures, ensuring peace of mind for our clients.
                        </p>
                    </div>
                    <div className="bg-brand-dark p-8 rounded-2xl">
                        <ShieldCheck className="mb-4 text-brand-accent" size={40} />
                        <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
                        <p className="opacity-90">
                            To be the most trusted and preferred partner for waterproofing solutions across India, known for innovation, quality, and commitment.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
