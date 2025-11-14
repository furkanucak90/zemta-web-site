import React, { useState } from 'react';
import { FAQ_ITEMS } from '../../constants';
import type { FAQItem } from '../../types';

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-700">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-6"
      >
        <span className="text-lg font-semibold text-white">{item.question}</span>
        <svg
          className={`w-6 h-6 text-emerald-400 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="p-6 pt-0 text-stone-300">{item.answer}</p>
      </div>
    </div>
  );
};

const FaqPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen animate-fadeIn">
      <div className="relative h-80 flex items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1500297339233-0c4b6932a392?w=1920&h=1080&fit=crop&q=80"
          alt="Sıkça Sorulan Sorular"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Sıkça Sorulan Sorular</h1>
          <p className="mt-2 text-lg text-stone-300">Aklınızdaki Soruların Yanıtları</p>
        </div>
      </div>

      <div className="bg-slate-900 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
            <div className="bg-slate-800 rounded-lg shadow-xl">
            {FAQ_ITEMS.map(item => (
                <AccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                />
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;