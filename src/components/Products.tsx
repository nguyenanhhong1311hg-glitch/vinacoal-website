import React, { useState } from 'react';
import { Flame, Clock, Trash2, CheckCircle2, ShoppingBag, Landmark, ArrowRight, Table } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data';
import { CharcoalProduct } from '../types';

interface ProductsProps {
  lang: 'en' | 'vi';
  onSelectProduct: (productName: string) => void;
}

export default function Products({ lang, onSelectProduct }: ProductsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'premium' | 'coffee' | 'hardwood'>('all');

  const categories = [
    { id: 'all', labelEn: 'All Products', labelVi: 'Tất Cả' },
    { id: 'premium', labelEn: 'Premium & Compressed', labelVi: 'Thượng Hạng & Đóng Ép' },
    { id: 'coffee', labelEn: 'Signature Coffee Wood', labelVi: 'Dòng Gỗ Cà Phê' },
    { id: 'hardwood', labelEn: 'Traditional Hardwoods', labelVi: 'Gỗ Cứng Tự Nhiên' },
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'premium') return p.id === 'binchotan' || p.id === 'sawdust';
    if (activeTab === 'coffee') return p.id.includes('coffee');
    if (activeTab === 'hardwood') return p.id === 'mangrove' || p.id === 'khaya';
    return true;
  });

  const handleInquiry = (productName: string) => {
    onSelectProduct(productName);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-24 bg-gray-950 text-white scroll-mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Products Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="text-brand-red font-display font-medium text-xs tracking-widest uppercase block mb-2">
              {lang === 'en' ? 'Export Catalog' : 'Danh Mục Xuất Khẩu'}
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white">
              {lang === 'en' ? 'Our Charcoal Range' : 'Các Sản Phẩm Than Xuất Khẩu'}
            </h2>
            <p className="text-gray-400 font-sans text-sm mt-3 max-w-2xl">
              {lang === 'en'
                ? 'Review chemical properties, heat capacities, and burning profiles for our premium collection, optimized for high-volume container shipment.'
                : 'Thông số cơ kiểm nghiệm về nhiệt lượng, hàm lượng carbon cố định, độ tro và độ ẩm cho từng dòng sản phẩm than đóng container xuất khẩu.'
              }
            </p>
          </div>

          {/* Quick summary badge */}
          <div className="bg-brand-green/20 border border-brand-green-light/30 rounded-xl px-4 py-3 text-xs font-mono text-brand-green-light shrink-0">
            {lang === 'en' ? '🌍 CIF / FOB Ports Available' : '🌍 Hỗ Trợ Giao Hàng CIF / FOB'}
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap gap-2.5 mb-12 border-b border-white/10 pb-6">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-lg text-sm font-display font-semibold cursor-pointer transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-brand-green text-white shadow-md shadow-brand-green/25 font-bold'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {lang === 'en' ? tab.labelEn : tab.labelVi}
            </button>
          ))}
        </div>

        {/* Dynamic Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p, index) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl hover:border-brand-green/40 hover:bg-white/[0.05] transition-all overflow-hidden flex flex-col group relative"
              >
                {/* Embedded dynamic layout decorations for dark luxurious feels */}
                <div className="p-6 bg-gradient-to-b from-white/[0.03] to-transparent border-b border-white/5 relative min-h-[140px] flex flex-col justify-end">
                  <span className="absolute top-5 right-5 text-glow font-mono text-2xs uppercase tracking-widest text-brand-green-light bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded-md">
                    {lang === 'en' ? 'Premium Grade' : 'Hàng Chọn Lọc'}
                  </span>
                  
                  {/* Charcoal Glowing Accent Icon */}
                  <div className="p-3 w-11 h-11 bg-brand-red/10 rounded-lg border border-brand-red/20 text-brand-red flex items-center justify-center mb-4 group-hover:bg-brand-red/20 transition-colors">
                    <Flame size={20} className="animate-pulse" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white tracking-tight">
                    {p.name}
                  </h3>
                  {p.vietnameseName && (
                    <span className="text-xs text-mono text-gray-500 font-medium block mt-1">
                      {p.vietnameseName}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  
                  {/* Description */}
                  <p className="font-sans text-xs text-gray-400 mb-6 leading-relaxed">
                    {p.description}
                  </p>

                  {/* Specifications Grid */}
                  <div className="space-y-2.5 mb-8 bg-white/[0.01] border border-white/[0.05] p-4 rounded-xl">
                    <div className="flex justify-between items-center text-xs border-b border-white/5 pb-1.5">
                      <span className="text-gray-500 font-sans">{lang === 'en' ? 'Gross Calorific Value' : 'Nhiệt Lượng Toàn Phần'}</span>
                      <span className="text-brand-green-light font-mono font-bold">{p.specs.heat}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-white/5 pb-1.5">
                      <span className="text-gray-500 font-sans">{lang === 'en' ? 'Fixed Carbon Content' : 'Hàm Lượng Carbon Cố Định'}</span>
                      <span className="text-white font-mono font-medium">{p.specs.carbon}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-white/5 pb-1.5">
                      <span className="text-gray-500 font-sans">{lang === 'en' ? 'Max Total Moisture' : 'Độ Ẩm Tối Đa'}</span>
                      <span className="text-white font-mono">{p.specs.moisture}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-white/5 pb-1.5">
                      <span className="text-gray-500 font-sans">{lang === 'en' ? 'Total Residue Ash' : 'Tỉ Lệ Độ Tro'}</span>
                      <span className="text-white font-mono">{p.specs.ash}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pt-1">
                      <span className="text-gray-500 font-sans flex items-center gap-1">
                        <Clock size={12} className="text-brand-red-light" />
                        {lang === 'en' ? 'Burning Duration' : 'Thời Gian Cháy'}
                      </span>
                      <span className="text-white font-medium">{p.specs.burningTime}</span>
                    </div>
                  </div>

                  {/* Operational Tags */}
                  <div className="text-2xs font-sans text-gray-400 space-y-1 mt-auto pb-6">
                    <div>
                      <strong className="text-white">{lang === 'en' ? 'Best For: ' : 'Phù Hợp: '}</strong>
                      {p.bestFor}
                    </div>
                    <div className="pt-1">
                      <strong className="text-white">{lang === 'en' ? 'Regional Origin: ' : 'Vùng Nguyên Liệu: '}</strong>
                      {p.origin}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleInquiry(p.name)}
                    className="w-full py-3 bg-white/5 hover:bg-brand-green text-white font-display font-semibold text-xs tracking-wider uppercase rounded-xl border border-white/10 hover:border-brand-green shadow-sm hover:shadow-brand-green/10 cursor-pointer flex items-center justify-center gap-2 group-hover:scale-[1.01] transition-all duration-300"
                  >
                    <span>{lang === 'en' ? 'Request CIF/FOB Quote' : 'Yêu Cầu Báo Giá CIF/FOB'}</span>
                    <ArrowRight size={14} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Technical Note Block */}
        <div className="mt-16 bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-white/5 p-3 rounded-lg text-brand-green-light mt-1 shrink-0">
              <Table size={22} />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base">
                {lang === 'en' ? 'International Physical Properties Standards Verified' : 'Cam Kết Chỉ Tiêu Cơ Lý Xuất Khẩu'}
              </h4>
              <p className="text-xs text-gray-400 font-sans mt-1 max-w-xl leading-relaxed">
                {lang === 'en'
                  ? 'We routinely partner with third-party testing laboratories (SGS, Vinacontrol) to extract random container samples, guaranteeing parameters exactly as specified under contract laws.'
                  : 'Chúng tôi liên tục liên kết hợp tác đo lường mẫu cơ lý ngẫu nhiên cùng các trung tâm kiểm nghiệm thứ ba (SGS, Vinacontrol), cam kết đền bù tổn thất nếu độ ẩm hoặc tỉ lệ tro vượt ngưỡng.'
                }
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3.5 bg-brand-red hover:bg-brand-red-light text-white font-display font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md whitespace-nowrap"
          >
            {lang === 'en' ? 'Request Lab Sheet PDF' : 'Tải Catalog Tiêu Chuẩn'}
          </a>
        </div>

      </div>
    </section>
  );
}
