import React from 'react';
import { FileCheck, Layers, CheckCircle2, Globe2, Sparkles, Building, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';

interface WhyChooseUsProps {
  lang: 'en' | 'vi';
}

export default function WhyChooseUs({ lang }: WhyChooseUsProps) {
  // Map icons
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case 'FileCheck':
        return <FileCheck className={className} size={28} />;
      case 'Layers':
        return <Layers className={className} size={28} />;
      case 'CheckCircle2':
        return <CheckCircle2 className={className} size={28} />;
      case 'Globe2':
        return <Globe2 className={className} size={28} />;
      default:
        return <Sparkles className={className} size={28} />;
    }
  };

  const statCounters = [
    { num: '5K+', labelEn: 'Tons Exported Annually', labelVi: 'Tấn Than Đã Xuất Khẩu' },
    { num: '100%', labelEn: 'Legit Forestry Origin', labelVi: 'Nguồn Gỗ Hợp Pháp' },
    { num: '24/7', labelEn: 'Global Support Desk', labelVi: 'Hỗ Trợ Phiên Dịch B2B' },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-gray-50 scroll-mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Why Choose Us Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6">
            <span className="text-brand-red font-display font-medium text-xs tracking-widest uppercase block mb-2">
              {lang === 'en' ? 'Unfair Advantage' : 'Lợi Thế Cạnh Tranh'}
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-gray-900 tracking-tight">
              {lang === 'en' ? 'Why Global Buyers Choose VINACOAL' : 'Tại Sao Khách Hàng Chọn VINACOAL'}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-gray-200 lg:pl-8">
            <p className="font-sans text-gray-500 text-sm leading-relaxed">
              {lang === 'en'
                ? 'Navigating cross-border charcoal trade requires strict supply partners. We leverage automated carbonization technology combined with dedicated port clearance channels to guarantee continuous, worry-free shipments.'
                : 'Môi trường thương mại xuất khẩu xuyên biên giới luôn cần sự chỉn chu pháp lý tuyệt đối. Chúng tôi kết hợp quy trình sản xuất cơ khí hóa với hệ thống logisitcs bền vững để loại bỏ hoàn toàn các rủi ro vận tải.'
              }
            </p>
          </div>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-gray-100/50 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="bg-brand-green/10 text-brand-green w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:text-white transition-all shadow-inner">
                {renderIcon(item.iconName, 'transition-all')}
              </div>

              <h3 className="font-display font-bold text-lg text-gray-950 mb-3 group-hover:text-brand-green transition-colors">
                {lang === 'en' ? item.title : item.titleVi}
              </h3>

              <p className="text-gray-600 font-sans text-xs leading-relaxed">
                {lang === 'en' ? item.description : item.descriptionVi}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Highlight Banner / Stat Counters board */}
        <div className="bg-brand-green-dark text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          
          {/* Background visuals */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green-light/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Block */}
            <div className="lg:col-span-7">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-4">
                {lang === 'en' ? 'Ready to Coordinate Your First Trial Container?' : 'Sẵn Sàng Cho Đơn Hàng Thử Nghiệm?'}
              </h3>
              <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed">
                {lang === 'en'
                  ? 'We understand B2B buyers require verification. We support sample parcel shipping and trial container deliveries with full analytics certificates to verify physical charcoal metrics before long term lock-ins.'
                  : 'Chúng tôi hiểu các đại diện mua hàng cần chứng thực chất lượng thực tế. VINACOAL hỗ trợ đóng mẫu kiện nhỏ hoặc container thử nghiệm đầu tiên kèm báo cáo cơ lý chi tiết trước khi ký dài hạn.'
                }
              </p>
            </div>

            {/* Right block: Stats list */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-8">
              {statCounters.map((stat, sIdx) => (
                <div key={sIdx} className="text-center">
                  <span className="block font-display font-black text-3xl text-brand-red-light tracking-tight">{stat.num}</span>
                  <span className="block text-4xs uppercase tracking-wider text-gray-400 font-sans mt-1.5 leading-tight">{lang === 'en' ? stat.labelEn : stat.labelVi}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
