import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="relative">
            {/* Editorial Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C0A062]/5 to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6">
                            About PT-SJN
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8 font-serif">
                            Building the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">Invisible</span> Infrastructure
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                            For over a decade, we've been architecting the wireless networks that power Indonesia's digital transformation.
                            From smart cities to remote industrial sites, our solutions connect what matters most.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Story - Premium Layout */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Story */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 font-serif">Our Story</h2>
                                <div className="w-20 h-1 bg-[#C0A062] mb-8"></div>
                            </div>

                            <p className="text-lg text-gray-300 leading-relaxed">
                                <strong className="text-white">PT. Solusi Jaringan Nirkabel (SJN)</strong> emerged from a simple belief:
                                that reliable connectivity is no longer a luxury—it's the foundation of modern business.
                            </p>

                            <p className="text-lg text-gray-300 leading-relaxed">
                                As a premier telecommunication distributor specializing in Wireless and Networking solutions,
                                we've built our reputation on delivering enterprise-grade infrastructure that never sleeps.
                            </p>

                            <p className="text-lg text-gray-300 leading-relaxed">
                                Today, we proudly serve <strong className="text-[#C0A062]">over 100 corporate customers</strong>,
                                from Fortune 500 companies to innovative startups, all trusting us to keep their operations connected.
                            </p>
                        </div>

                        {/* Right: Key Highlights */}
                        <div className="glass-card p-10 border border-white/10">
                            <h3 className="text-2xl font-bold mb-8 font-serif">What Sets Us Apart</h3>
                            <div className="space-y-6">
                                {[
                                    { icon: 'ri-shield-check-line', title: 'Authorized Distributor', desc: 'Official partner of Cambium Networks, bringing world-class solutions to Indonesia.' },
                                    { icon: 'ri-team-line', title: '100+ Enterprise Clients', desc: 'Trusted by leading corporations across multiple industries.' },
                                    { icon: 'ri-time-line', title: '10+ Years Experience', desc: 'A decade of proven expertise in wireless infrastructure.' },
                                    { icon: 'ri-customer-service-2-line', title: '24/7 Support', desc: 'Round-the-clock technical assistance and monitoring.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 group">
                                        <div className="w-12 h-12 rounded-xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-2xl flex-shrink-0 group-hover:bg-[#C0A062] group-hover:text-black transition-all">
                                            <i className={item.icon}></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white mb-1">{item.title}</h4>
                                            <p className="text-sm text-gray-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission - Side by Side Premium Cards */}
            <section className="py-24 bg-gradient-to-b from-transparent to-[#020617]/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Our North Star</h2>
                        <p className="text-gray-400 text-lg">The principles that guide every decision we make</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* Vision */}
                        <div className="glass-card p-12 border border-white/10 relative overflow-hidden group hover:border-[#C0A062]/30 transition-all">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl group-hover:bg-[#C0A062]/10 transition-all"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mb-6">
                                    <i className="ri-eye-line"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-6 font-serif">Our Vision</h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    To be the premier strategic managed IT partner for businesses, enabling them to be the absolute best
                                    at what they do through technology.
                                </p>
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="glass-card p-12 border border-white/10 relative overflow-hidden group hover:border-[#C0A062]/30 transition-all">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl group-hover:bg-[#C0A062]/10 transition-all"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mb-6">
                                    <i className="ri-compass-3-line"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-6 font-serif">Our Mission</h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    To provide reliable, innovative, and secure connectivity solutions that drive business growth
                                    and improve the quality of life for our community.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values - Icon Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Our Values</h2>
                        <p className="text-gray-400 text-lg">The foundation of everything we build</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {[
                            { icon: 'ri-lightbulb-flash-line', title: 'Innovation', desc: 'Constantly pushing the boundaries of what\'s possible' },
                            { icon: 'ri-shield-star-line', title: 'Reliability', desc: '99.99% uptime is our standard, not our goal' },
                            { icon: 'ri-user-heart-line', title: 'Customer First', desc: 'Your success is our only metric that matters' },
                            { icon: 'ri-leaf-line', title: 'Sustainability', desc: 'Building networks that respect our planet' }
                        ].map((value, i) => (
                            <div key={i} className="glass-card p-8 text-center border border-white/5 hover:border-[#C0A062]/30 transition-all group">
                                <div className="w-20 h-20 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-4xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                                    <i className={value.icon}></i>
                                </div>
                                <h4 className="text-xl font-bold mb-3 font-serif">{value.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section - Minimalist */}
            <section className="py-20 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center max-w-5xl mx-auto">
                        {[
                            { value: '10+', label: 'Years in Business' },
                            { value: '100+', label: 'Enterprise Clients' },
                            { value: '99.99%', label: 'Network Uptime' },
                            { value: '24/7', label: 'Technical Support' }
                        ].map((stat, i) => (
                            <div key={i}>
                                <h3 className="text-5xl font-bold text-[#C0A062] mb-2 font-serif">{stat.value}</h3>
                                <p className="text-gray-500 uppercase tracking-widest text-xs">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partnership Highlight - Cambium Networks */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="glass-card p-12 md:p-16 max-w-5xl mx-auto border border-[#C0A062]/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C0A062]/10 rounded-full blur-3xl"></div>

                        <div className="relative z-10 text-center">
                            <div className="w-20 h-20 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-4xl mx-auto mb-8">
                                <i className="ri-hand-heart-line"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">Authorized Cambium Networks Partner</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-3xl mx-auto">
                                As an official distributor of <strong className="text-white">Cambium Networks</strong>,
                                we bring world-class wireless broadband solutions to Indonesia. This partnership allows us to deliver
                                enterprise-grade infrastructure trusted by Fortune 500 companies worldwide.
                            </p>
                            <Link to="/partners" className="inline-flex items-center gap-2 text-[#C0A062] font-semibold hover:gap-4 transition-all">
                                Learn About Our Partnerships <i className="ri-arrow-right-line"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Ready to Transform Your Network?</h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                        Let's discuss how we can architect a connectivity solution that scales with your ambitions.
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center">
                        <Link to="/contact" className="px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full hover:bg-[#D4AF37] transition-all hover:scale-105 shadow-[0_0_30px_rgba(192,160,98,0.3)]">
                            Schedule a Consultation
                        </Link>
                        <Link to="/solutions" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                            Explore Solutions
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
