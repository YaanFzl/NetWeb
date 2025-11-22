import React from 'react';
import { Link } from 'react-router-dom';

const Customers = () => {
    const customers = [
        {
            name: 'Google Indonesia',
            industry: 'Technology',
            solution: 'Enterprise Wi-Fi Infrastructure',
            icon: 'ri-google-fill',
            size: 'Enterprise'
        },
        {
            name: 'Amazon Web Services',
            industry: 'Cloud Computing',
            solution: 'Data Center Connectivity',
            icon: 'ri-cloud-line',
            size: 'Enterprise'
        },
        {
            name: 'Microsoft Indonesia',
            industry: 'Software & Technology',
            solution: 'Campus Network Deployment',
            icon: 'ri-microsoft-fill',
            size: 'Enterprise'
        },
        {
            name: 'Bank Mandiri',
            industry: 'Financial Services',
            solution: 'Secure Branch Connectivity',
            icon: 'ri-bank-line',
            size: 'Enterprise'
        },
        {
            name: 'Telkom Indonesia',
            industry: 'Telecommunications',
            solution: 'Wireless Backhaul Solutions',
            icon: 'ri-signal-tower-line',
            size: 'Enterprise'
        },
        {
            name: 'Pertamina',
            industry: 'Energy & Resources',
            solution: 'Remote Site Connectivity',
            icon: 'ri-oil-line',
            size: 'Enterprise'
        },
        {
            name: 'Unilever Indonesia',
            industry: 'Consumer Goods',
            solution: 'Manufacturing Wi-Fi',
            icon: 'ri-building-4-line',
            size: 'Corporate'
        },
        {
            name: 'Gojek',
            industry: 'Technology & Logistics',
            solution: 'Office Network Infrastructure',
            icon: 'ri-motorbike-line',
            size: 'Corporate'
        },
        {
            name: 'Tokopedia',
            industry: 'E-Commerce',
            solution: 'High-Density Wi-Fi',
            icon: 'ri-shopping-cart-line',
            size: 'Corporate'
        }
    ];

    const industries = [
        { name: 'Technology', count: '25+', icon: 'ri-computer-line' },
        { name: 'Finance', count: '30+', icon: 'ri-bank-line' },
        { name: 'Healthcare', count: '15+', icon: 'ri-hospital-line' },
        { name: 'Education', count: '20+', icon: 'ri-school-line' },
        { name: 'Government', count: '10+', icon: 'ri-government-line' },
        { name: 'Manufacturing', count: '18+', icon: 'ri-factory-line' }
    ];

    const testimonials = [
        {
            quote: "PT-SJN delivered a robust wireless infrastructure that scaled perfectly with our rapid growth.",
            author: "IT Director",
            company: "Leading Tech Company",
            icon: 'ri-double-quotes-l'
        },
        {
            quote: "Their 24/7 support and expertise in enterprise deployments made our network transformation seamless.",
            author: "Network Manager",
            company: "Financial Institution",
            icon: 'ri-double-quotes-l'
        },
        {
            quote: "Reliable, professional, and always delivering beyond expectations. A true technology partner.",
            author: "CTO",
            company: "E-Commerce Platform",
            icon: 'ri-double-quotes-l'
        }
    ];

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C0A062]/5 to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6">
                            Our Customers
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8 font-serif">
                            Trusted by <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">Industry Leaders</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                            From Fortune 500 companies to innovative startups, over 100 organizations trust PT-SJN
                            to power their critical wireless infrastructure.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-12 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
                        <div>
                            <h3 className="text-5xl font-bold text-[#C0A062] mb-2 font-serif">100+</h3>
                            <p className="text-gray-500 uppercase tracking-widest text-xs">Enterprise Clients</p>
                        </div>
                        <div>
                            <h3 className="text-5xl font-bold text-[#C0A062] mb-2 font-serif">98%</h3>
                            <p className="text-gray-500 uppercase tracking-widest text-xs">Satisfaction Rate</p>
                        </div>
                        <div>
                            <h3 className="text-5xl font-bold text-[#C0A062] mb-2 font-serif">10+</h3>
                            <p className="text-gray-500 uppercase tracking-widest text-xs">Years Experience</p>
                        </div>
                        <div>
                            <h3 className="text-5xl font-bold text-[#C0A062] mb-2 font-serif">24/7</h3>
                            <p className="text-gray-500 uppercase tracking-widest text-xs">Support</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Customer Logos Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Featured Customers</h2>
                        <p className="text-gray-400 text-lg">Organizations that rely on our expertise</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {customers.map((customer, index) => (
                            <div
                                key={index}
                                className="glass-card p-8 border border-white/10 hover:border-[#C0A062]/30 transition-all group relative overflow-hidden"
                            >
                                {/* Size Badge */}
                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#C0A062]/20 text-[#C0A062] text-xs font-bold uppercase">
                                    {customer.size}
                                </div>

                                {/* Hover Glow */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C0A062]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <div className="w-16 h-16 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-3xl mb-6 group-hover:scale-110 transition-transform">
                                        <i className={customer.icon}></i>
                                    </div>

                                    {/* Customer Info */}
                                    <h3 className="text-xl font-bold mb-2 font-serif">{customer.name}</h3>
                                    <p className="text-[#C0A062] text-xs font-semibold uppercase tracking-wider mb-3">{customer.industry}</p>
                                    <p className="text-gray-400 text-sm">{customer.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries Served */}
            <section className="py-24 bg-gradient-to-b from-transparent to-[#020617]/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Industries We Serve</h2>
                        <p className="text-gray-400 text-lg">Diverse expertise across multiple sectors</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
                        {industries.map((industry, i) => (
                            <div key={i} className="glass-card p-6 text-center border border-white/5 hover:border-[#C0A062]/30 transition-all group">
                                <div className="w-14 h-14 rounded-2xl bg-[#C0A062]/10 flex items-center justify-center text-[#C0A062] text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <i className={industry.icon}></i>
                                </div>
                                <h4 className="font-bold mb-1 font-serif">{industry.name}</h4>
                                <p className="text-[#C0A062] text-sm font-semibold">{industry.count}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">What Our Customers Say</h2>
                        <p className="text-gray-400 text-lg">Real feedback from real deployments</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {testimonials.map((testimonial, i) => (
                            <div key={i} className="glass-card p-8 border border-white/10 relative">
                                <i className={`${testimonial.icon} text-5xl text-[#C0A062]/20 mb-6`}></i>
                                <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                                <div className="border-t border-white/5 pt-4">
                                    <p className="font-bold text-white">{testimonial.author}</p>
                                    <p className="text-sm text-gray-400">{testimonial.company}</p>
                                </div>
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
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Join Our Growing Family</h2>
                            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                                Ready to experience the PT-SJN difference? Let's discuss how we can support your connectivity needs.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center">
                                <Link to="/contact" className="px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full hover:bg-[#D4AF37] transition-all hover:scale-105 shadow-[0_0_30px_rgba(192,160,98,0.3)]">
                                    Get Started Today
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

export default Customers;
