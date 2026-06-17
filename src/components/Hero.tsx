import React from 'react';
import { Flame, Mail, Phone, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const heroImg = '/src/assets/images/hero_charcoal_1781700637742.jpg';

interface HeroProps {
  lang: 'en' | 'vi';
}

export default function Hero({ lang }: HeroProps) {
  return (
    <div className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      {/* Background with parallax scale effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] ease-out scale-105 hover:scale-100"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      
      {/* Dark overlay with premium rich gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-black/20 via-black/70 to-black/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/40 pointer-events-none" />

      {/* Decorative organic green/red backlights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-green/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Superior quality tag badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-brand-green/20 backdrop-blur-md border border-brand-green-light/30 px-4 py-1.5 rounded-full text-brand-green-light font-semibold text-xs tracking-wider uppercase mb-5"
        >
          <Flame size={14} className="animate-pulse text-brand-red-light" />
          <span>{lang === 'en' ? 'VINACOAL TRADING & INVESTMENT' : 'VINACOAL THƯƠNG MẠI & ĐẦU TƯ'}</span>
        </motion.div>

        {/* Corporate Title VINACOAL */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-none mb-3"
          id="hero-heading"
        >
          VINACOAL
        </motion.h1>

        {/* Headline Premium Charcoal Exporter */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-brand-red-light tracking-wide max-w-4xl mx-auto mb-2"
        >
          {lang === 'en' 
            ? "Premium Vietnamese Charcoal Exporter" 
            : "Nhà Xuất Khẩu Than Củi Việt Nam Cao Cấp"
          }
        </motion.h2>

        {/* Slogan */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-display font-medium text-lg sm:text-2xl text-gray-200 tracking-wide max-w-2xl mx-auto mb-6 border-b border-white/10 pb-4"
        >
          {lang === 'en'
            ? "Vietnam's Charcoal Essence – Worldwide Trust"
            : "Tinh Hoa Than Việt – Niềm Tin Toàn Cầu"
          }
        </motion.p>

        {/* Company brief description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-sans text-base sm:text-lg text-gray-300 max-w-3xl mx-auto mb-10 font-normal leading-relaxed"
        >
          {lang === 'en'
            ? 'Trusted supplier of premium Vietnamese charcoal products for global importers, distributors, BBQ businesses, shisha markets, and industrial customers.'
            : 'Nhà cung cấp uy tín các sản phẩm than củi Việt Nam cao cấp dành cho các nhà nhập khẩu, nhà phân phối toàn cầu, doanh nghiệp BBQ, thị trường shisha và khách hàng công nghiệp.'
          }
        </motion.p>

        {/* Interactive CTA button board */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16"
        >
          <a
            href="#products"
            className="w-full sm:w-auto px-8 py-4 bg-brand-green hover:bg-brand-green-light text-white font-display font-bold rounded-xl shadow-lg hover:shadow-brand-green/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{lang === 'en' ? 'View Products' : 'Xem Sản Phẩm'}</span>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-display font-semibold rounded-xl border border-white/20 hover:border-white/40 transition-all flex items-center justify-center gap-2 backdrop-blur-sm cursor-pointer hover:-translate-y-0.5"
          >
            <span>{lang === 'en' ? 'Request Quotation' : 'Yêu Cầu Báo Giá'}</span>
          </a>
        </motion.div>

        {/* Hero quick contact bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto border-t border-white/10 pt-8"
        >
          <div className="flex justify-center sm:justify-end items-center gap-2 text-gray-400 font-sans text-sm">
            <Phone size={16} className="text-brand-red" />
            <span className="text-gray-300 font-medium">+84 966 530 991</span>
          </div>
          <div className="flex justify-center sm:justify-start items-center gap-2 text-gray-400 font-sans text-sm">
            <Mail size={16} className="text-brand-red" />
            <span className="text-gray-300 font-medium">quanthanhhuong2911@gmail.com</span>
          </div>
        </motion.div>
      </div>

      {/* Modern subtle scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 font-mono text-3xs uppercase tracking-widest">
          {lang === 'en' ? 'Scroll Down' : 'Cuộn Xuống'}
        </span>
        <div className="w-5 h-9 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-brand-green-light rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
