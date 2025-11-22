import React from 'react';
import { Link } from 'react-router-dom';

const Partners = () => {
    const partners = [
        {
            name: 'Cambium Networks',
            category: 'Primary Technology Partner',
            description: 'Official distributor of enterprise wireless solutions',
            icon: 'ri-signal-tower-line',
            tier: 'platinum'
        },
        {
            name: 'Cisco Systems',
            category: 'Network Infrastructure',
            description: 'Enterprise networking and security solutions',
            icon: 'ri-router-line',
            tier: 'gold'
        },
        {
            name: 'Ubiquiti Networks',
            category: 'Wireless Solutions',
            description: 'Scalable wireless networking equipment',
            icon: 'ri-wifi-line',
            tier: 'gold'
        },
        {
            name: 'MikroTik',
            category: 'Routing & Switching',
            description: 'Advanced routing and switching platforms',
            icon: 'ri-server-line',
            tier: 'silver'
        },
        {
            name: 'Huawei',
            category: 'Telecommunications',
            description: 'Global telecommunications infrastructure',
            icon: 'ri-global-line',
            tier: 'silver'
        },
        {
            name: 'TP-Link',
            category: 'Network Equipment',
            description: 'Reliable networking hardware solutions',
            icon: 'ri-router-fill',
            tier: 'silver'
        }
    ];

    const benefits = [
        {
            icon: 'ri-vip-crown-line',
            title: 'Authorized Distributor',
            description: 'Official partnerships ensuring genuine products and full warranty coverage'
        },
        {
            icon: 'ri-customer-service-2-line',
            title: 'Technical Support',
            description: 'Direct access to manufacturer technical teams and resources'
        },
        {
            icon: 'ri-price-tag-3-line',
            title: 'Competitive Pricing',
            description: 'Volume discounts and special pricing for enterprise deployments'
        },
        {
            icon: 'ri-graduation-cap-line',
            title: 'Training & Certification',
            description: 'Ongoing training programs to maintain cutting-edge expertise'
        }
    ];

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#C0A062]/5 to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6">
                            Strategic Partnerships
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8 font-serif">
                            Partnering with <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">Industry Leaders</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                            Our strategic partnerships with the world's leading technology manufacturers enable us to deliver
                            cutting-edge solutions backed by global expertise.
                        </p>
                    </div>
                </div>
            </section>

            {/* Partners Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Our Technology Partners</h2>
                        <p className="text-gray-400 text-lg">Trusted relationships with global innovators</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {partners.map((partner, index) => (
                            <div
                                key={index}
                                className="glass-card p-8 border border-white/10 hover:border-[#C0A062]/30 transition-all group relative overflow-hidden"
                            >
                                {/* Tier Badge */}
                                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase ${partner.tier === 'platinum' ? 'bg-[#C0A062]/20 text-[#C0A062]' :
                                        partner.tier === 'gold' ? 'bg-yellow-500/20 text-yellow-500' :
                                            'bg-gray-500/20 text-gray-400'
                                    }`}>
                                    {partner.tier}
                                </div>

                                {/* Hover Glow */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <div className="w-20 h-20 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-4xl mb-6 group-hover:scale-110 transition-transform">
                                        <i className={partner.icon}></i>
                                    </div>

                                    {/* Partner Info */}
                                    <h3 className="text-2xl font-bold mb-2 font-serif">{partner.name}</h3>
                                    <p className="text-[#C0A062] text-sm font-semibold uppercase tracking-wider mb-4">{partner.category}</p>
                                    <p className="text-gray-400 text-sm leading-relaxed">{partner.description}</p>

                                    {/* Learn More */}
                                    <div className="mt-6 pt-6 border-t border-white/5">
                                        <button className="text-[#C0A062] text-sm font-semibold flex items-center gap-2 hover:gap-4 transition-all">
                                            Learn More <i className="ri-arrow-right-line"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partnership Benefits */}
            <section className="py-24 bg-gradient-to-b from-transparent to-[#020617]/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Partnership Benefits</h2>
                        <p className="text-gray-400 text-lg">What our partnerships mean for you</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {benefits.map((benefit, i) => (
                            <div key={i} className="glass-card p-6 text-center border border-white/5 hover:border-[#C0A062]/30 transition-all">
                                <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mx-auto mb-4">
                                    <i className={benefit.icon}></i>
                                </div>
                                <h4 className="text-lg font-bold mb-2 font-serif">{benefit.title}</h4>
                                <p className="text-gray-400 text-sm">{benefit.description}</p>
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
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Become a Partner</h2>
                            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                                Interested in partnering with PT-SJN? Let's explore how we can grow together.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center">
                                <Link to="/contact" className="px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full hover:bg-[#D4AF37] transition-all hover:scale-105 shadow-[0_0_30px_rgba(192,160,98,0.3)]">
                                    Contact Partnership Team
                                </Link>
                                <Link to="/about" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                                    Learn About PT-SJN
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Partners;
