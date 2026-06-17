import React from 'react';
import { Award, ShieldCheck, Leaf, Users, CheckCircle, Globe, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CORE_VALUES } from '../data';

interface AboutUsProps {
  lang: 'en' | 'vi';
}

export default function AboutUs({ lang }: AboutUsProps) {
  // Map icon name string to Lucide JSX component
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case 'Award':
        return <Award className={className} size={32} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} size={32} />;
      case 'Leaf':
        return <Leaf className={className} size={32} />;
      case 'Users':
        return <Users className={className} size={32} />;
      default:
        return <CheckCircle className={className} size={32} />;
    }
  };

  const productBullets = [
    { en: 'Binchotan Charcoal', vi: 'Than Trắng Binchotan' },
    { en: 'Sawdust Charcoal', vi: 'Than Ép Mùn Cưa' },
    { en: 'High Heat Coffee Charcoal', vi: 'Than Cà Phê Nhiệt Cao' },
    { en: 'High Heat Coffee Charcoal Small Size', vi: 'Than Cà Phê Cỡ Nhỏ' },
    { en: 'Mangrove Charcoal', vi: 'Than Đước Ngập Mặn' },
    { en: 'Coffee Charcoal', vi: 'Than Gỗ Cà Phê Thường' },
    { en: 'Khaya Charcoal', vi: 'Than Gỗ Xà Cừ' },
  ];

  return (
    <section id="about" className="py-24 bg-white scroll-mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Company Header & Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          
          {/* Left Block - Detailed corporate narrative */}
          <div className="lg:col-span-7">
            <span className="text-brand-red font-display font-bold text-sm tracking-widest uppercase block mb-3">
              {lang === 'en' ? 'Who We Are' : 'Chúng Tôi Là Ai'}
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-gray-900 tracking-tight mb-6">
              {lang === 'en' ? 'About Our Company' : 'Giới Thiệu Về Doanh Nghiệp'}
            </h2>
            <div className="font-sans text-gray-600 space-y-4 text-base leading-relaxed">
              <p className="font-semibold text-lg text-brand-green-dark">
                {lang === 'en'
                  ? 'VINACOAL Trading and Investment Company Limited is a trusted, state-certified exporter of premium Vietnamese charcoal products.'
                  : 'Công ty TNHH Thương mại và Đầu tư VINACOAL là đơn vị xuất khẩu uy tín các sản phẩm than củi tự nhiên cao cấp do Việt Nam sản xuất.'
                }
              </p>
              <p>
                {lang === 'en'
                  ? "We have successfully established a substantial, reliable trade channel with China—one of the largest, most active, and highly demanding charcoal consumer markets in the world. Backed by solid production expertise and uncompromising export documentation, we are continuously expanding our footprint across Japan, South Korea, the Middle East, and Western markets."
                  : 'Chúng tôi đã xây dựng thành công kênh thương mại lớn và đáng tin cậy với Trung Quốc - một trong những thị trường tiêu thụ than lớn nhất và khắt khe nhất thế giới. Dựa trên năng lực sản xuất vững chắc cùng hồ sơ xuất khẩu chuyên nghiệp, VINACOAL đang tiếp tục mở rộng quy mô tại Nhật Bản, Hàn Quốc, Trung Đông và các nước phương Tây.'
                }
              </p>
              <p>
                {lang === 'en'
                  ? "Our export model is heavily built upon three deep pillars: Uncompromising Batch Quality, Iron-clad Transaction Reliability, and Eco-Responsible/Deforestation-Free Forestry Sourcing. This ensures our global buyers receive consistent heating standards month after month."
                  : 'Mô hình xuất khẩu của chúng tôi được định hình dựa trên ba trụ cột cốt lõi: Chất lượng từng lô hàng đồng đều, Độ tin cậy giao dịch tuyệt đối và Quy trình khai thác lâm nghiệp sinh thái không hủy hoại môi trường. Điều này giúp các nhà nhập khẩu quốc tế hoàn toàn yên tâm khi hợp tác.'
                }
              </p>
            </div>

            {/* Micro details grid */}
            <div className="grid grid-cols-2 gap-4 mt-8 border-t border-gray-100 pt-8">
              <div className="flex items-start gap-2.5">
                <div className="bg-brand-green/10 text-brand-green p-1.5 rounded-md mt-1">
                  <Globe size={16} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 text-sm">China & Global Presence</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Established supply nodes and custom clearances</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="bg-brand-green/10 text-brand-green p-1.5 rounded-md mt-1">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-gray-900 text-sm">Triple-verified Supply</h4>
                  <span className="text-xs text-gray-500 mt-0.5">Analytical batch certificates provided</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Product Portfolio highlights (Visual card list) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-green/5 to-gray-50 border border-brand-green/10 rounded-2xl p-8 shadow-sm relative">
            <div className="absolute top-4 right-4 bg-brand-green text-white text-3xs font-mono px-2.5 py-1 rounded-full uppercase tracking-widest">
              {lang === 'en' ? 'Export Spec' : 'Chuẩn Xuất Khẩu'}
            </div>
            
            <h3 className="font-display font-extrabold text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-green rounded-full inline-block" />
              {lang === 'en' ? 'Our Production Portfolio' : 'Hồ Sơ Năng Lực Sản Phẩm'}
            </h3>
            
            <ul className="space-y-3.5">
              {productBullets.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 font-sans text-sm text-gray-700 bg-white border border-gray-100 p-3 rounded-lg hover:border-brand-green/30 hover:shadow-2xs transition-all">
                  <span className="w-5 h-5 bg-brand-green text-white rounded-full flex items-center justify-center text-xs font-semibold shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="font-semibold block text-gray-950">
                      {lang === 'en' ? item.en : item.vi}
                    </span>
                    {lang === 'en' && item.vi && (
                      <span className="text-3xs text-gray-400 block font-normal">{item.vi}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 text-center">
              <a 
                href="#products" 
                className="inline-flex items-center gap-1.5 text-brand-green hover:text-brand-green-light font-display font-bold text-sm group"
              >
                <span>{lang === 'en' ? 'View Technical Specifications' : 'Xem Bảng Thông Số Chi Tiết'}</span>
                <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Core Values Subdivision */}
        <div className="border-t border-gray-100 pt-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-red font-display font-bold text-sm tracking-widest uppercase block mb-2">
              {lang === 'en' ? 'Our Foundation' : 'Nền Tảng Cốt Lõi'}
            </span>
            <h3 className="font-display font-extrabold text-3xl text-gray-900 tracking-tight">
              {lang === 'en' ? 'Executive Core Values' : 'Giá Trị Cốt Lõi'}
            </h3>
            <p className="text-gray-500 font-sans text-sm mt-3">
              {lang === 'en'
                ? 'The strategic rules that govern our production yards, trading desks, and international shipments.'
                : 'Những chuẩn mực nghiêm ngặt chi phối xưởng sản xuất, bàn giao dịch và các chuyến hàng quốc tế của chúng tôi.'
              }
            </p>
          </div>

          {/* Animated Core Values Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-xl hover:border-brand-green/25 transition-all group relative overflow-hidden"
              >
                {/* Visual decorative line */}
                <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-green to-brand-green-light scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-350" />
                
                <div className="bg-brand-green text-white w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-md shadow-brand-green/10 group-hover:bg-brand-green-dark group-hover:scale-105 transition-all">
                  {renderIcon(val.iconName, 'text-white')}
                </div>

                <h3 className="font-display font-bold text-xl text-gray-950 mb-3">
                  {lang === 'en' ? val.title : val.titleVi}
                </h3>
                
                <p className="text-gray-600 font-sans text-sm leading-relaxed">
                  {lang === 'en' ? val.description : val.descriptionVi}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
