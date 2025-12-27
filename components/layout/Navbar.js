"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Color Logic:
    // If Scrolled OR NOT Home page -> Dark Text (Glass or White BG)
    // If Top AND Home page -> White Text (Transparent Hero BG)
    const shouldUseDarkText = isScrolled || !isHome;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass shadow-md py-2" : isHome ? "bg-transparent py-4" : "bg-white/90 backdrop-blur-md shadow-sm py-2"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className={`text-2xl font-bold transition-colors ${shouldUseDarkText ? "text-brand-primary" : "text-white"}`}>
                    Kumar<span className={shouldUseDarkText ? "text-brand-dark" : "text-brand-accent"}>Pro</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`font-medium transition-colors ${shouldUseDarkText
                                ? "text-brand-dark hover:text-brand-primary"
                                : "text-white/90 hover:text-white"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button variant={shouldUseDarkText ? "primary" : "secondary"} size="sm" className="ml-4" href="tel:+917678281211">
                        <Phone size={18} />
                        Call Now
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden ${shouldUseDarkText ? "text-brand-dark" : "text-white"}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle mobile menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium text-brand-dark hover:text-brand-primary py-4 block border-b border-gray-50"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Button className="w-full justify-center" href="tel:+917678281211">
                                <Phone size={18} />
                                Call Now
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
