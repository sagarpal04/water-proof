import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-white pt-16 pb-8">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Brand Info */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 text-white">Kumar Waterproofing</h2>
                    <p className="text-gray-400 mb-6">
                        Trusted experts in waterproofing and heat protection services for residential and commercial projects across Delhi NCR.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" aria-label="Visit our Facebook page" className="p-3 hover:text-brand-accent transition-colors block"><Facebook size={24} /></a>
                        <a href="#" aria-label="Visit our Instagram profile" className="p-3 hover:text-brand-accent transition-colors block"><Instagram size={24} /></a>
                        <a href="#" aria-label="Visit our Twitter profile" className="p-3 hover:text-brand-accent transition-colors block"><Twitter size={24} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-brand-accent">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                        <li><Link href="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
                        <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
                        <li><Link href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-brand-accent">Contact Us</h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-gray-300">
                            <MapPin className="shrink-0 text-brand-accent" size={20} />
                            <p>
                                Head Office: Vandana Enclave, Ghaziabad/Noida, UP - 201020<br />
                                Branch: Shakarpur, Delhi - 110092
                            </p>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                            <Phone className="shrink-0 text-brand-accent" size={20} />
                            <div>
                                <a href="tel:+917678281211" className="block hover:text-white">+91 7678281211</a>
                                <a href="tel:+919211303081" className="block hover:text-white">+91 9211303081</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                            <Mail className="shrink-0 text-brand-accent" size={20} />
                            <a href="mailto:kumarwaterproofingsolution@gmail.com" className="hover:text-white break-all">
                                kumarwaterproofingsolution@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="h-64 md:h-auto rounded-lg overflow-hidden border border-gray-700">
                    <iframe
                        title="Google Map Location of Kumar Waterproofing Solution Head Office"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.1123456789!2d77.345678!3d28.612345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzQ0LjQiTiA3N8KwMjAnNDQuNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                &copy; 2025 Kumar Waterproofing Solution. All rights reserved.
            </div>
        </footer>
    );
}
