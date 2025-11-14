
import React from 'react';
import type { Page as PageType } from '../types';

interface FooterProps {
  navigateTo: (page: PageType) => void;
}

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-emerald-400 transition-colors">
    {children}
  </a>
);

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  return (
    <footer className="bg-slate-950/50 border-t border-slate-800 text-stone-400 py-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-lg font-bold text-white mb-4 tracking-wider">Zemta İnşaat</h3>
          <p className="text-sm">Toprağa değer, geleceğe yön verir.</p>
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
            <SocialIcon href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </SocialIcon>
            <SocialIcon href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.25-9.75a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" clipRule="evenodd" /></svg>
            </SocialIcon>
             <SocialIcon href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 10.934V20h-3.033V10.934h3.033zM10.43 7.522c0 .965.806 1.748 1.792 1.748s1.792-.783 1.792-1.748-.806-1.748-1.792-1.748-1.792.783-1.792 1.748zM13.886 20h3.033v-5.635c0-3.111 1.638-3.328 2.04-1.635V20h3.031v-6.33c0-4.34-2.227-6.33-5.323-6.33-2.48 0-3.777 2.01-3.777 2.01V10.93h-3.04v9.07h3.04V14.37zM22 2H2v20h20V2zM4 4h16v16H4V4z"/></svg>
            </SocialIcon>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h3 className="text-lg font-bold text-white mb-4 tracking-wider">İletişim</h3>
          <p className="mb-2">Fatih Sultan Mehmet Mah, Zümrüt Sk, Osmangazi, Bursa</p>
          <p className="mb-2">zamtainsaat@gmail.com</p>
          <p>+90 537 323 59 00</p>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Zemta İnşaat Hafriyat. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
};

export default Footer;
