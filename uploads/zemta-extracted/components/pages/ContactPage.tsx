import React from 'react';

const ContactInfoItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-slate-800 text-emerald-400 rounded-full">
            {icon}
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="mt-1 text-stone-400">{children}</p>
        </div>
    </div>
);

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen animate-fadeIn">
       <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1557853197-a4b5358043a2?w=1920&h=1080&fit=crop&q=80"
          alt="İletişim"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">İletişim</h1>
          <p className="mt-2 text-lg text-stone-300">Size Yardımcı Olmak İçin Buradayız</p>
        </div>
      </div>

      <div className="bg-slate-900 py-16 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-12">
            <div>
                <h2 className="text-3xl font-bold text-white mb-6">Bize Mesaj Gönderin</h2>
                <form className="space-y-4">
                    <input type="text" placeholder="Adınız Soyadınız" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    <input type="email" placeholder="E-posta Adresiniz" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    <input type="text" placeholder="Konu" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    <textarea placeholder="Mesajınız" rows={5} className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
                    <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-md transition duration-300">Gönder</button>
                </form>
            </div>
            <div className="space-y-8">
                <ContactInfoItem title="Adres" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}>
                    Fatih Sultan Mehmet Mah, Zümrüt Sk, Osmangazi, Bursa
                </ContactInfoItem>
                <ContactInfoItem title="Telefon" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}>
                    +90 537 323 59 00
                </ContactInfoItem>
                 <ContactInfoItem title="E-posta" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}>
                    zamtainsaat@gmail.com
                </ContactInfoItem>
            </div>
        </div>
      </div>
      <div className="w-full h-96">
        <iframe
            className="w-full h-full"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://maps.google.com/maps?q=Fatih%20Sultan%20Mehmet%20Mahallesi,%20Z%C3%BCmr%C3%BCt%20Sokak,%20Osmangazi,%20Bursa&t=&z=15&ie=UTF8&iwloc=&output=embed"
            allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;