import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "Homeowner, Noida",
        content: "Excellent waterproofing service! My roof leakage issue was resolved completely. The team is very professional.",
        rating: 5,
    },
    {
        name: "Sunil Verma",
        role: "Facility Manager, Gurgaon",
        content: "Kumar Waterproofing handled our commercial basement project efficiently. Highly recommended for industrial needs.",
        rating: 5,
    },
    {
        name: "Amit Sharma",
        role: "Architect, Delhi",
        content: "I have worked with many vendors, but their attention to detail and material quality is unmatched.",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-brand-light">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-brand-primary font-semibold tracking-wider uppercase text-sm">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mt-2">What Our Clients Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                            <Quote className="absolute top-8 right-8 text-blue-100" size={48} />
                            <div className="flex gap-1 mb-6 text-brand-accent">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-8 relative z-10">"{item.content}"</p>
                            <div>
                                <h3 className="font-bold text-brand-dark">{item.name}</h3>
                                <p className="text-sm text-gray-500">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
