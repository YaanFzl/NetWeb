import React from 'react';

const LocationCard = ({ city, address, phone, mapLink }) => (
    <div className="glass-card p-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="ri-map-pin-2-fill text-blue-600"></i> {city}
        </h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">{address}</p>
        <div className="flex flex-col gap-2 text-sm">
            <a href={`tel:${phone}`} className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                <i className="ri-phone-fill text-blue-500"></i> {phone}
            </a>
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                <i className="ri-direction-fill"></i> Get Directions
            </a>
        </div>
    </div>
);

const Contact = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="mb-6">Contact Us</h1>
                <p className="text-xl text-gray-600">
                    We’re here to help. Reach out to us for any inquiries about our products or solutions.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                {/* Contact Form */}
                <div className="glass-card p-8 md:p-10">
                    <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="Doe" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="john@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="How can we help you?"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-full justify-center">Send Message</button>
                    </form>
                </div>

                {/* Locations */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold">Our Locations</h2>
                    <LocationCard
                        city="Jakarta, Indonesia"
                        address="Jalan RS. Fatmawati Raya No.15 Komplek Golden Plaza, Blok A32, RT.8/RW.6, Gandaria Sel., Kec. Cilandak, Kota Jakarta Selatan, 12420"
                        phone="(817) 575-6220"
                        mapLink="https://goo.gl/maps/KDAyy1xUd72Zsj7r7"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <LocationCard
                            city="Atlanta, Georgia"
                            address="3565 Piedmont Rd NE Building 2, Suite 200, Atlanta GA 30222"
                            phone="(404) 551-52222"
                            mapLink="#"
                        />
                        <LocationCard
                            city="Kansas City, Kansas"
                            address="12421 W. 151st St., Suite 100 Olathe, KS 66000"
                            phone="(325) 221-9900"
                            mapLink="#"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
