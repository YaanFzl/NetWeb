import React from 'react';
import { Link } from 'react-router-dom';

const Teams = () => {
    const leadership = [
        {
            name: 'Parlin Pasaribu',
            role: 'Chief Executive Officer',
            expertise: 'Strategic Leadership & Business Development',
            icon: 'ri-user-star-line'
        },
        {
            name: 'Indah Ratna Sari Harahap',
            role: 'Chief Operations Officer',
            expertise: 'Operations Management & Client Relations',
            icon: 'ri-user-settings-line'
        },
        {
            name: 'Arie Sucita',
            role: 'Chief Technology Officer',
            expertise: 'Network Architecture & Innovation',
            icon: 'ri-user-search-line'
        },
    ];

    const teamMembers = [
        {
            name: 'Salivan Dhoe',
            role: 'Senior Network Engineer',
            specialty: 'Wireless Infrastructure',
            icon: 'ri-signal-tower-line'
        },
        {
            name: 'Megan Oustin',
            role: 'Solutions Architect',
            specialty: 'Enterprise Deployments',
            icon: 'ri-building-4-line'
        },
        {
            name: 'Technical Team',
            role: 'Network Engineers',
            specialty: 'Installation & Configuration',
            icon: 'ri-tools-line'
        },
        {
            name: 'Support Team',
            role: 'Technical Support',
            specialty: '24/7 Customer Care',
            icon: 'ri-customer-service-2-line'
        },
    ];

    const certifications = [
        { name: 'Cambium Certified', icon: 'ri-verified-badge-line' },
        { name: 'Network Specialists', icon: 'ri-shield-check-line' },
        { name: 'Industry Experts', icon: 'ri-award-line' },
        { name: 'Continuous Training', icon: 'ri-graduation-cap-line' }
    ];

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C0A062]/5 to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6">
                            Our Team
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8 font-serif">
                            Meet the Experts <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">Behind the Network</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                            Our team holds industry-recognized certifications and decades of combined experience,
                            ensuring world-class expertise for every deployment.
                        </p>
                    </div>
                </div>
            </section>

            {/* Certifications Bar */}
            <section className="py-12 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        {certifications.map((cert, i) => (
                            <div key={i} className="flex items-center gap-3 justify-center">
                                <div className="w-10 h-10 rounded-full bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062]">
                                    <i className={cert.icon}></i>
                                </div>
                                <span className="text-gray-300 font-semibold text-sm">{cert.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Leadership Team</h2>
                        <p className="text-gray-400 text-lg">Guiding PT-SJN's vision and strategic direction</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {leadership.map((leader, index) => (
                            <div
                                key={index}
                                className="glass-card p-8 border border-white/10 hover:border-[#C0A062]/30 transition-all group relative overflow-hidden"
                            >
                                {/* Hover Glow */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative z-10">
                                    {/* Avatar */}
                                    <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#C0A062]/20 to-[#C0A062]/5 flex items-center justify-center text-[#C0A062] text-4xl group-hover:scale-110 transition-transform border border-[#C0A062]/20">
                                        <i className={leader.icon}></i>
                                    </div>

                                    {/* Info */}
                                    <h3 className="text-2xl font-bold mb-2 text-center font-serif">{leader.name}</h3>
                                    <p className="text-[#C0A062] text-sm font-semibold uppercase tracking-wider text-center mb-4">{leader.role}</p>
                                    <p className="text-gray-400 text-sm text-center leading-relaxed">{leader.expertise}</p>

                                    {/* Divider */}
                                    <div className="w-12 h-1 bg-[#C0A062]/30 mx-auto mt-6"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Members Section */}
            <section className="py-24 bg-gradient-to-b from-transparent to-[#020617]/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Our Expert Team</h2>
                        <p className="text-gray-400 text-lg">Certified professionals dedicated to your success</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="glass-card p-6 border border-white/5 hover:border-[#C0A062]/30 transition-all group text-center"
                            >
                                {/* Icon */}
                                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl group-hover:scale-110 transition-transform">
                                    <i className={member.icon}></i>
                                </div>

                                {/* Info */}
                                <h4 className="text-xl font-bold mb-2 font-serif">{member.name}</h4>
                                <p className="text-[#C0A062] text-xs font-semibold uppercase tracking-wider mb-3">{member.role}</p>
                                <p className="text-gray-400 text-sm">{member.specialty}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Values */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">What Drives Us</h2>
                        <p className="text-gray-400 text-lg">The principles that unite our team</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                icon: 'ri-lightbulb-flash-line',
                                title: 'Continuous Learning',
                                desc: 'We stay ahead of industry trends through ongoing training and certification programs.'
                            },
                            {
                                icon: 'ri-team-line',
                                title: 'Collaborative Spirit',
                                desc: 'Every project benefits from our collective expertise and cross-functional teamwork.'
                            },
                            {
                                icon: 'ri-heart-line',
                                title: 'Client-Centric',
                                desc: 'Your success is our mission. We go above and beyond to deliver exceptional results.'
                            }
                        ].map((value, i) => (
                            <div key={i} className="glass-card p-8 border border-white/10 hover:border-[#C0A062]/30 transition-all text-center group">
                                <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                                    <i className={value.icon}></i>
                                </div>
                                <h4 className="text-xl font-bold mb-3 font-serif">{value.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Our Team CTA */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6 text-center">
                    <div className="glass-card p-12 md:p-16 max-w-4xl mx-auto border border-[#C0A062]/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C0A062]/10 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="w-20 h-20 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-4xl mx-auto mb-8">
                                <i className="ri-briefcase-line"></i>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Join Our Team</h2>
                            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                                We're always looking for talented individuals who are passionate about wireless technology
                                and delivering exceptional customer experiences.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center">
                                <Link to="/contact" className="px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full hover:bg-[#D4AF37] transition-all hover:scale-105 shadow-[0_0_30px_rgba(192,160,98,0.3)]">
                                    View Open Positions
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

export default Teams;
