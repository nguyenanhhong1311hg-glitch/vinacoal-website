import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  lang: 'en' | 'vi';
  setLang: (lang: 'en' | 'vi') => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { labelEn: 'About Us', labelVi: 'Giới Thiệu', href: '#about' },
    { labelEn: 'Vision & Mission', labelVi: 'Tầm Nhìn', href: '#vision' },
    { labelEn: 'Products', labelVi: 'Sản Phẩm', href: '#products' },
    { labelEn: 'Why Choose Us', labelVi: 'Ưu Thế', href: '#why-choose-us' },
    { labelEn: 'Contact', labelVi: 'Liên Hệ', href: '#contact' },
  ];

  return (
    <>
      {/* Top microbar */}
      <div className="bg-brand-green-dark text-white text-xs py-2 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center border-b border-white/10 relative z-50">
        <div className="flex gap-4 items-center">
          <a href="tel:+84966530991" className="flex items-center gap-1.5 hover:text-brand-red transition-all cursor-pointer">
            <Phone size={12} className="text-brand-red" />
            <span>+84 966 530 991</span>
          </a>
          <span className="text-white/30 hidden sm:inline">|</span>
          <a href="mailto:quanthanhhuong2911@gmail.com" className="flex items-center gap-1.5 hover:text-brand-red transition-all cursor-pointer">
            <Mail size={12} className="text-brand-red" />
            <span className="hidden xs:inline">quanthanhhuong2911@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0 font-medium">
          <span className="text-white/60">
            {lang === 'en' ? 'B2B Export Direct' : 'Trực Tiếp Xuất Khẩu B2B'}
          </span>
          <div className="flex items-center bg-black/20 rounded-full p-0.5 border border-white/5">
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-2xs uppercase tracking-wider transition ${
                lang === 'en' ? 'bg-brand-green text-white font-semibold' : 'text-white/65 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('vi')}
              className={`px-2.5 py-0.5 rounded-full text-2xs uppercase tracking-wider transition ${
                lang === 'vi' ? 'bg-brand-green text-white font-semibold' : 'text-white/65 hover:text-white'
              }`}
            >
              VI
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <nav
        id="navbar"
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled
            ? 'bg-white shadow-md border-b border-gray-150 py-3'
            : 'bg-white border-b border-gray-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo brand */}
          <a href="#" className="flex items-center gap-3 group cursor-pointer" id="brand-logo">
            <img 
              src="/src/assets/images/vinacoal_logo_1781717773806.jpg" 
              alt="VINACOAL Logo" 
              className="h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-extrabold text-2xl tracking-tight text-neutral-900 block leading-none">
              VINACOAL
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-sm font-semibold text-gray-700 hover:text-brand-green transition-colors relative group py-2"
              >
                {lang === 'en' ? item.labelEn : item.labelVi}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-green transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="bg-brand-red hover:bg-brand-red-light text-white font-display text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {lang === 'en' ? 'Get a Quote' : 'Yêu Cầu Báo Giá'}
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 hover:text-brand-green transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 divide-y divide-gray-50 overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block font-sans text-base font-medium text-gray-800 hover:text-brand-green hover:bg-gray-50 px-3 py-2.5 rounded-lg transition-colors"
                  >
                    {lang === 'en' ? item.labelEn : item.labelVi}
                  </a>
                ))}
                <div className="pt-4 pb-2 px-3">
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-brand-red hover:bg-brand-red-light text-white font-display font-semibold py-3 rounded-lg shadow-md"
                  >
                    {lang === 'en' ? 'Get a Quote' : 'Yêu Cầu Báo Giá'}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
