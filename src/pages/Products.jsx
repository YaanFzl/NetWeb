import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
    const [activeTab, setActiveTab] = useState('Cambium');

    const brands = [
        { name: 'Cambium', label: 'Cambium Networks', icon: 'ri-signal-tower-line' },
        { name: 'Kenbotong', label: 'Kenbotong', icon: 'ri-radar-line' },
        { name: 'Prism', label: 'Prism WiFi', icon: 'ri-wifi-line' },
        { name: 'Intracom', label: 'Intracom Telecom', icon: 'ri-broadcast-line' }
    ];

    const productData = {
        Cambium: [
            {
                category: 'Point-to-Point',
                icon: 'ri-arrow-left-right-line',
                description: 'Long-range wireless backhaul solutions',
                items: ['PTP 450i', 'PTP 550', 'PTP 670', 'PTP 820G']
            },
            {
                category: 'Point-to-Multipoint',
                icon: 'ri-share-circle-line',
                description: 'Scalable broadband distribution',
                items: ['PMP 450i SM', 'ePMP Force 300-16', 'ePMP Force 300-19', 'ePMP Force 300-25', 'ePMP Force 400C', 'ePMP 3000']
            },
            {
                category: 'Enterprise Wi-Fi',
                icon: 'ri-building-4-line',
                description: 'High-performance indoor/outdoor access points',
                items: ['cnPilot e410', 'cnPilot e510', 'cnPilot e600', 'cnPilot e700', 'XV2-2T0', 'XV2-2T1', 'XV2-2X', 'XE3-4', 'XE3-4TN']
            },
            {
                category: 'Residential Wi-Fi',
                icon: 'ri-home-wifi-line',
                description: 'Consumer-grade wireless solutions',
                items: ['cnPilot Home Series', 'Mesh Systems']
            },
            {
                category: 'Accessories',
                icon: 'ri-tools-line',
                description: 'Essential mounting and protection gear',
                items: ['Gigabit Surge Suppressor', 'Mounting Kits', 'Power Supplies']
            }
        ],
        Kenbotong: [
            {
                category: 'Sector Antennas',
                icon: 'ri-signal-tower-line',
                description: 'Directional coverage solutions',
                items: ['90° Sector', '120° Sector', '180° Sector']
            },
            {
                category: 'Omni Antennas',
                icon: 'ri-radar-line',
                description: '360° coverage antennas',
                items: ['5GHz Omni', '2.4GHz Omni', 'Dual-Band Omni']
            },
            {
                category: 'Dish Antennas',
                icon: 'ri-satellite-line',
                description: 'High-gain point-to-point',
                items: ['Parabolic Dishes', 'Grid Antennas']
            }
        ],
        Prism: [
            {
                category: 'Access Points',
                icon: 'ri-wifi-line',
                description: 'Managed Wi-Fi solutions',
                items: ['Indoor AP', 'Outdoor AP', 'Mesh AP']
            },
            {
                category: 'Controllers',
                icon: 'ri-server-line',
                description: 'Centralized network management',
                items: ['Cloud Controller', 'On-Premise Controller']
            }
        ],
        Intracom: [
            {
                category: 'Microwave Systems',
                icon: 'ri-broadcast-line',
                description: 'Licensed band backhaul',
                items: ['Split-Mount', 'All-Outdoor', 'Hybrid Systems']
            },
            {
                category: 'Millimeter Wave',
                icon: 'ri-signal-tower-fill',
                description: 'Ultra-high capacity links',
                items: ['E-Band', 'V-Band', 'W-Band']
            }
        ]
    };

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#C0A062]/5 to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6">
                            Product Catalog
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8 font-serif">
                            Enterprise-Grade <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">Wireless Solutions</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mb-10">
                            Explore our comprehensive portfolio of wireless networking equipment from the world's leading manufacturers.
                            Built for reliability, designed for scale.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link to="/contact" className="inline-flex items-center gap-2 text-[#C0A062] font-semibold hover:gap-4 transition-all">
                                Request a Quote <i className="ri-arrow-right-line"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Selector - Premium Tabs */}
            <section className="py-12 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap justify-center gap-4">
                        {brands.map((brand) => (
                            <button
                                key={brand.name}
                                onClick={() => setActiveTab(brand.name)}
                                className={`group relative px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${activeTab === brand.name
                                        ? 'bg-[#C0A062] text-black shadow-[0_0_30px_rgba(192,160,98,0.3)]'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <i className={`${brand.icon} text-xl`}></i>
                                    <span>{brand.label}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Categories Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {productData[activeTab]?.map((category, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card p-8 border border-white/10 hover:border-[#C0A062]/30 transition-all group relative overflow-hidden"
                                >
                                    {/* Hover Glow Effect */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                    <div className="relative z-10">
                                        {/* Icon */}
                                        <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mb-6 group-hover:scale-110 transition-transform">
                                            <i className={category.icon}></i>
                                        </div>

                                        {/* Category Title */}
                                        <h3 className="text-2xl font-bold mb-3 font-serif text-white">{category.category}</h3>
                                        <p className="text-gray-400 text-sm mb-6">{category.description}</p>

                                        {/* Product List */}
                                        <div className="space-y-2">
                                            {category.items.map((item, i) => (
                                                <div key={i} className="flex items-center gap-2 text-gray-300 text-sm hover:text-[#C0A062] transition-colors cursor-pointer">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C0A062]"></span>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* View Details Link */}
                                        <div className="mt-6 pt-6 border-t border-white/5">
                                            <button className="text-[#C0A062] text-sm font-semibold flex items-center gap-2 hover:gap-4 transition-all">
                                                View Specs <i className="ri-arrow-right-line"></i>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Why Choose Our Products - Feature Highlights */}
            <section className="py-24 bg-gradient-to-b from-transparent to-[#020617]/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Why Our Products?</h2>
                        <p className="text-gray-400 text-lg">Enterprise reliability meets cutting-edge innovation</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {[
                            { icon: 'ri-verified-badge-line', title: 'Certified Quality', desc: 'All products meet international standards' },
                            { icon: 'ri-customer-service-2-line', title: 'Expert Support', desc: '24/7 technical assistance included' },
                            { icon: 'ri-shield-check-line', title: 'Warranty Coverage', desc: 'Comprehensive manufacturer warranties' },
                            { icon: 'ri-truck-line', title: 'Fast Delivery', desc: 'Quick deployment across Indonesia' }
                        ].map((feature, i) => (
                            <div key={i} className="glass-card p-6 text-center border border-white/5 hover:border-[#C0A062]/30 transition-all">
                                <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mx-auto mb-4">
                                    <i className={feature.icon}></i>
                                </div>
                                <h4 className="text-lg font-bold mb-2 font-serif">{feature.title}</h4>
                                <p className="text-gray-400 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6 text-center">
                    <div className="glass-card p-12 md:p-16 max-w-4xl mx-auto border border-[#C0A062]/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C0A062]/10 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Need Help Choosing?</h2>
                            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                                Our technical team can help you select the perfect equipment for your specific requirements.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center">
                                <Link to="/contact" className="px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full hover:bg-[#D4AF37] transition-all hover:scale-105 shadow-[0_0_30px_rgba(192,160,98,0.3)]">
                                    Speak to an Expert
                                </Link>
                                <Link to="/solutions" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                                    View Solutions
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
