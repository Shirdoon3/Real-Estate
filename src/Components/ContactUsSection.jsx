import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const ContactUsSection = () => {
    // Xogta Xafiiska
    const contactInfo = [
        {
            icon: FaMapMarkerAlt,
            title: 'Goobtayada',
            details: '99 Fifth Avenue, 3rd Floor, San Francisco, CA 1680'
        },
        {
            icon: FaPhone,
            title: 'Naga Soo Wac',
            details: '(123) 456-7890'
        },
        {
            icon: FaEnvelope,
            title: 'Email Noo Soo Dir',
            details: 'hi@justhome.com'
        },
    ];

    // Foomka Xog-dirista
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Foomka waa la diray! (Tusaale ahaan)');
        // Halkaan waxaad ku dari kartaa logic-ka dirista xogta (e.g., Axios post request)
    };

    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto max-w-6xl px-6 lg:px-12">

                {/* Cinwaanka Guud */}
                <div className="text-center mb-12">
                    <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">Nala Soo Xiriir</h3>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A]">
                        Haddii aad qabto Wax Su'aal ah
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-10">

                    {/* === Qaybta Foomka Xog-Dirista (Bidix) === */}
                    <div className="w-full lg:w-2/3 bg-gray-50 p-8 md:p-10 rounded-xl shadow">
                        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Noo Soo Gudbi Farriin</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Magaca iyo Email-ka */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Magacaaga Oo Saddexan</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        placeholder="Magacaaga..."
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email-kaaga</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        placeholder="example@email.com"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Cinwaanka (Subject) */}
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Cinwaanka Farriinta</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    placeholder="Guriga Aanu Rabno ama Su'aal..."
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Farriinta (Message) */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Farriintaada</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    required
                                    placeholder="Faahfaahi waxaad u baahan tahay..."
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                ></textarea>
                            </div>

                            {/* Badhanka Dirista */}
                            <button
                                type="submit"
                                className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
                            >
                                Dir Farriinta
                            </button>
                        </form>
                    </div>

                    {/* === Qaybta Xogta Xiriirka (Midig) === */}
                    <div className="w-full lg:w-1/3 space-y-8 p-6 bg-white rounded-xl lg:mt-6">

                        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">Macluumaadkeena</h3>

                        {contactInfo.map((item, index) => (
                            <div key={index} className="flex items-start space-x-4">
                                <div className="flex-shrink-0 mt-1">
                                    <item.icon className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-lg font-semibold text-gray-900">{item.title}</p>
                                    <p className="text-gray-600">{item.details}</p>
                                </div>
                            </div>
                        ))}

                        {/* Tusaale Google Map (Badal oo ku dar iframe Google Maps ah) */}
                        <div className="pt-4">
                            <div className="w-full h-40 bg-gray-200 rounded-lg overflow-hidden">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.27991482634!2d-74.25987568719196!3d40.69767006702862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c250b4c4c2e6df%3A0x6f1e5b8f8a4f1!2sNew%20York%2C%20USA!5e0!3m2!1sen!2s!4v1693242345678!5m2!1sen!2s"
                                    width="100%"
                                    height="160"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsSection;