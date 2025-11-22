import React from 'react';

const SolutionItem = ({ title, index }) => (
    <div className="glass-card p-8 flex items-start gap-6 hover:bg-white/40 transition-all duration-300">
        <span className="text-4xl font-bold text-blue-100">0{index + 1}</span>
        <div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-600 text-sm">
                Tailored technology solutions designed to meet the specific needs of the {title.toLowerCase()} sector.
            </p>
        </div>
    </div>
);

const Solutions = () => {
    const solutions = [
        "Smart Cities",
        "Transportation & Logistics",
        "Healthcare",
        "State & Local Government",
        "Mining & Minerals",
        "Hospitality",
        "Enterprise Networking",
        "Fixed Wireless Broadband"
    ];

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="mb-6">Our Solutions</h1>
                <p className="text-xl text-gray-600">
                    Elevate your company’s potential with our reliable and efficient technology solutions.
                    Flexible, Simple, and Scalable.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {solutions.map((solution, index) => (
                    <SolutionItem key={index} title={solution} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Solutions;
