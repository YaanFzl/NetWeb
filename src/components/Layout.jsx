import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThreeBackground from './ThreeBackground';

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Teams', path: '/teams' },
        { name: 'Partners', path: '/partners' },
        { name: 'Customers', path: '/customers' },
        { name: 'Products', path: '/products' },
        { name: 'Solutions', path: '/solutions' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div className="layout min-h-screen flex flex-col">
            <ThreeBackground />

            {/* Floating Island Navbar */}
            <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-500 ${scrolled ? 'glass-nav shadow-2xl border-white/10' : 'bg-transparent border-transparent'} rounded-full px-8 py-4 border`}>
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#C0A062] to-[#EAB308] rounded-full flex items-center justify-center shadow-lg shadow-yellow-900/20">
                            <i className="ri-base-station-line text-black text-lg"></i>
                        </div>
                        <span className="font-serif tracking-wide text-gray-100">PT-SJN</span>
                    </Link>

                    <div className="hidden lg:flex items-center space-x-2">
                        {navLinks.slice(0, 6).map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive(item.path)
                                        ? 'bg-white/10 text-[#C0A062] shadow-inner'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Link to="/contact" className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#C0A062] text-black font-semibold text-sm hover:bg-[#D4AF37] transition-all shadow-[0_0_15px_rgba(192,160,98,0.3)]">
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-[#C0A062] text-2xl"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <i className={isMenuOpen ? 'ri-close-line' : 'ri-menu-4-line'}></i>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="lg:hidden absolute top-full left-0 w-full mt-4 glass-card p-4 flex flex-col gap-2 animate-fade-up border border-white/10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`p-3 rounded-xl text-base font-medium transition-colors ${isActive(link.path) ? 'bg-[#C0A062]/20 text-[#C0A062]' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>

            <main className="flex-grow relative z-10 pt-32">
                {children}
            </main>

            {/* Minimalist Footer */}
            <footer className="mt-20 border-t border-white/5 bg-[#020617] relative z-10">
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="space-y-6">
                            <Link to="/" className="text-2xl font-bold text-white flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-[#C0A062] to-[#EAB308] rounded-full flex items-center justify-center">
                                    <i className="ri-base-station-line text-black text-sm"></i>
                                </div>
                                <span className="font-serif">PT-SJN</span>
                            </Link>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Architecting the invisible infrastructure of the future.
                                Reliable, secure, and hyper-fast connectivity.
                            </p>
                            <div className="flex gap-4">
                                {['linkedin-fill', 'instagram-line', 'facebook-fill', 'twitter-x-line'].map((icon, i) => (
                                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#C0A062] hover:text-black transition-all hover:scale-110">
                                        <i className={`ri-${icon}`}></i>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-6 font-serif">Company</h4>
                            <ul className="space-y-3 text-gray-500 text-sm">
                                <li><Link to="/about" className="hover:text-[#C0A062] transition-colors">About Us</Link></li>
                                <li><Link to="/teams" className="hover:text-[#C0A062] transition-colors">Our Team</Link></li>
                                <li><Link to="/partners" className="hover:text-[#C0A062] transition-colors">Partners</Link></li>
                                <li><Link to="/customers" className="hover:text-[#C0A062] transition-colors">Customers</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-6 font-serif">Solutions</h4>
                            <ul className="space-y-3 text-gray-500 text-sm">
                                <li><Link to="/solutions" className="hover:text-[#C0A062] transition-colors">Smart Cities</Link></li>
                                <li><Link to="/solutions" className="hover:text-[#C0A062] transition-colors">Enterprise Networking</Link></li>
                                <li><Link to="/solutions" className="hover:text-[#C0A062] transition-colors">Fixed Wireless</Link></li>
                                <li><Link to="/products" className="hover:text-[#C0A062] transition-colors">Product Catalog</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-6 font-serif">Contact</h4>
                            <ul className="space-y-4 text-gray-500 text-sm">
                                <li className="flex items-start gap-3">
                                    <i className="ri-map-pin-line text-[#C0A062] mt-1"></i>
                                    <span>Jakarta, Indonesia</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <i className="ri-mail-line text-[#C0A062]"></i>
                                    <a href="mailto:info@pt-sjn.com" className="hover:text-[#C0A062]">info@pt-sjn.com</a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <i className="ri-phone-line text-[#C0A062]"></i>
                                    <a href="tel:+622112345678" className="hover:text-[#C0A062]">+62 21 1234 5678</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                        <p>© 2025 PT. Solusi Jaringan Nirkabel. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-[#C0A062]">Privacy Policy</a>
                            <a href="#" className="hover:text-[#C0A062]">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
