import React from 'react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';

const Home = () => {
    return (
        <div className="relative">
            {/* Immersive Hero Section */}
            <section className="relative h-screen w-full overflow-hidden flex items-center">
                <Hero3D />

                <div className="container mx-auto px-6 relative z-10 pointer-events-none">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 pointer-events-auto"> {/* Reduced width to avoid overlap */}
                            <span className="inline-block py-1 px-3 rounded-full bg-[#C0A062]/10 border border-[#C0A062]/30 text-[#C0A062] text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                                Premium Connectivity
                            </span>
                            <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-8 tracking-tighter font-serif">
                                CONNECTING <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0A062] to-[#FDE047]">THE WORLD</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light">
                                We architect the invisible infrastructure of the digital age.
                                Secure, scalable, and hyper-fast wireless solutions for a boundless world.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <Link to="/solutions" className="group relative px-8 py-4 bg-[#C0A062] text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(192,160,98,0.4)]">
                                    <span className="relative z-10 flex items-center gap-2">
                                        Explore Systems <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                                    </span>
                                </Link>
                                <Link to="/contact" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                                    Partner With Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[#C0A062]">
                    <i className="ri-arrow-down-line text-2xl"></i>
                </div>
            </section>

            {/* Highlights Section - Asymmetrical */}
            <section className="py-32 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl md:text-5xl font-bold font-serif">Beyond Speed. <br /><span className="text-[#94A3B8]">Reliability Defined.</span></h2>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                In an era where downtime is obsolete, we provide the backbone for mission-critical operations. From smart cities to remote industrial complexes, our networks never sleep.
                            </p>
                            <ul className="space-y-4">
                                {['99.99% Uptime Guarantee', 'Military-Grade Encryption', 'AI-Driven Network Optimization'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-lg">
                                        <span className="w-12 h-[1px] bg-[#C0A062]"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="glass-card p-8 md:p-12 rotate-3 hover:rotate-0 transition-transform duration-500 border border-white/10">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C0A062]/20 rounded-full blur-3xl"></div>
                                <h3 className="text-3xl font-bold mb-6">The SJN Standard</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white/5 rounded-lg text-[#C0A062]">
                                            <i className="ri-speed-line text-2xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl mb-1">Hyper-Low Latency</h4>
                                            <p className="text-gray-500 text-sm">Real-time data transmission for critical applications.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white/5 rounded-lg text-[#C0A062]">
                                            <i className="ri-shield-check-line text-2xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl mb-1">Ironclad Security</h4>
                                            <p className="text-gray-500 text-sm">End-to-end encryption protecting your data assets.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Editorial Industries Section */}
            <section className="py-32 relative z-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#020617]/10 to-transparent pointer-events-none"></div>
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                        <div>
                            <span className="text-[#C0A062] font-bold tracking-widest uppercase mb-2 block">Sectors</span>
                            <h2 className="text-5xl md:text-7xl font-bold text-white font-serif">Empowering <br /> Industries</h2>
                        </div>
                        <Link to="/solutions" className="text-gray-400 hover:text-[#C0A062] transition-colors text-lg border-b border-gray-700 pb-1 mt-8 md:mt-0">
                            View All Solutions <i className="ri-arrow-right-up-line ml-1"></i>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { name: 'Smart Cities', icon: 'ri-building-2-line', img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=600' },
                            { name: 'Logistics', icon: 'ri-truck-line', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600' },
                            { name: 'Healthcare', icon: 'ri-hospital-line', img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=600' },
                            { name: 'Government', icon: 'ri-government-line', img: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80&w=600' },
                            { name: 'Mining', icon: 'ri-hammer-line', img: 'https://images.unsplash.com/photo-1518558997970-4ddc236affcd?auto=format&fit=crop&q=80&w=600' },
                            { name: 'Hospitality', icon: 'ri-hotel-line', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600' }
                        ].map((industry, index) => (
                            <div key={index} className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer border border-white/5">
                                <img src={industry.img} alt={industry.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-[#C0A062] text-xl group-hover:bg-[#C0A062] group-hover:text-black transition-colors">
                                        <i className={industry.icon}></i>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white group-hover:translate-x-2 transition-transform font-serif">{industry.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Bar - Minimalist */}
            <section className="py-20 border-t border-white/5 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {[
                            { label: 'Years Experience', value: '10+' },
                            { label: 'Satisfaction Rate', value: '98%' },
                            { label: 'Projects Delivered', value: '100+' },
                            { label: 'Support', value: '24/7' }
                        ].map((stat, index) => (
                            <div key={index}>
                                <h3 className="text-5xl font-bold text-white mb-2 font-serif">{stat.value}</h3>
                                <p className="text-gray-500 uppercase tracking-widest text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
