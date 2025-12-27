import { ShieldCheck, Award, MapPin, Clock } from "lucide-react";

const highlights = [
    {
        icon: Clock,
        title: "10+ Years Experience",
        description: "Decades of expertise in delivering top-notch waterproofing solutions.",
    },
    {
        icon: ShieldCheck,
        title: "Long-Term Warranty",
        description: "We stand by our work with extensive warranties on all services.",
    },
    {
        icon: MapPin,
        title: "Pan Delhi-NCR Service",
        description: "Serving Ghaziabad, Noida, Delhi, Gurgaon, and surrounding areas.",
    },
    {
        icon: Award,
        title: "Trusted Brands",
        description: "We use only premium materials from certified manufacturers like Dr. Fixit & Sika.",
    },
];

export default function Highlights() {
    return (
        <section className="py-16 bg-white shrink-0">
            <div className="container mx-auto px-4">
                <h2 className="sr-only">Key Highlights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="p-4 bg-brand-light rounded-full text-brand-primary mb-4">
                                <item.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-brand-dark">{item.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
