import React from 'react';
import { IoHomeOutline, IoPeopleOutline, IoTimeOutline } from 'react-icons/io5';

const AboutUsSection = () => {
    // Xogta Faahfaahinta Aasaasiga ah ee Shirkadda
    const stats = [
        {
            icon: IoHomeOutline,
            count: '150+',
            label: 'Guryo La Iibiyay',
            description: 'Waannu iibinnay guryo ka badan 150 oo dhan magaalada.'
        },
        {
            icon: IoPeopleOutline,
            count: '500+',
            label: 'Macaamiil Faraxsan',
            description: 'Macaamiil faraxsan oo aad u badan ayaa naga helay guryo.'
        },
        {
            icon: IoTimeOutline,
            count: '10 Sano',
            label: 'Khibrad Suuqa',
            description: 'Waxaan leenahay khibrad ka badan 10 sano oo aan ku dhisnay kalsooni.'
        },
    ];

    // URL-yada Sawirada Tusaalaha ah
    const imageUrls = {
        team: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZhbWlseSUyMGRpbm5lcnxlbnwwfHwwfHx8MA%3D%3D",
        office: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D",
    };

    return (
        <div className="py-20 bg-gray-50">
            <div className="container mx-auto max-w-7xl px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* === Qaybta Bidix (Sawirrada) === */}
                <div className="relative w-full lg:w-1/2 h-[550px] flex items-center justify-center">

                    {/* Sawirka Weyn ee Xafiiska */}
                    <img
                        className="w-[400px] h-[500px] object-cover rounded-xl shadow-2xl z-10"
                        src={imageUrls.office}
                        alt="Modern Real Estate Office"
                    />

                    {/* Sawirka Yare ee Kooxda (Ku dul yaal dhinaca) */}
                    <img
                        className="absolute z-10 top-0 right-0 w-[300px] h-[200px] object-cover rounded-xl shadow transform translate-x-1/4 translate-y-1/4 lg:translate-x-0"
                        src={imageUrls.team}
                        alt="Real Estate Team"
                    />
                </div>

                {/* === Qaybta Midig (Qoraalka iyo Stats-ka) === */}
                <div className="w-full lg:w-1/2 lg:pl-10">
                    {/* <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">Ku saabsan Shirkadda</h3> */}
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A1A] mb-6 leading-tight">
                        Waxaan Ka dhignaa Raadinta Guriga Mid Fudud
                    </h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Shirkadda **JustHome** waxa ay ka go'an tahay in ay kuu hesho gurigaaga riyada adigoo aan dhib badan ku qabin. Waxaan ku takhasusnay iibka, kirooyinka iyo maamulka guryaha ee magaalada.
                    </p>
                    <p className="text-gray-500 mb-10">
                        Waxaan aaminsannahay in hufnaanta, kalsoonida, iyo aqoonta suuqa ay yihiin furaha guusha. Kooxdayadu waa khubaro diyaarka u ah inay ku caawiyaan tallaabo kasta.
                    </p>

                    {/* Stats-ka (Kaararka Gaagaaban) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index} className="p-4 bg-white rounded-lg shadow-md border-t-4 border-blue-600">
                                <stat.icon className="w-8 h-8 text-blue-600 mb-3" />
                                <p className="text-2xl font-bold text-[#1A1A1A]">{stat.count}</p>
                                <p className="text-sm text-gray-700 font-semibold">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsSection;