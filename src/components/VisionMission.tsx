import React from 'react';
import { Compass, Target, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface VisionMissionProps {
  lang: 'en' | 'vi';
}

export default function VisionMission({ lang }: VisionMissionProps) {
  return (
    <section id="vision" className="py-24 bg-white scroll-mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Visual Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-red font-display font-bold text-sm tracking-widest uppercase block mb-2">
            {lang === 'en' ? 'Core Direction' : 'Định Hướng Chiến Lược'}
          </span>
          <h2 className="font-display font-extrabold text-4xl text-gray-900 tracking-tight">
            {lang === 'en' ? 'Our Vision & Mission' : 'Tầm Nhìn & Sứ Mệnh'}
          </h2>
          <div className="w-16 h-1 bg-brand-green mx-auto mt-4 rounded-full" />
        </div>

        {/* 2-Column Corporate cards layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Vision card block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col bg-gradient-to-br from-brand-green/5 to-white border border-gray-100/80 rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl hover:border-brand-green/20 transition-all group relative overflow-hidden"
          >
            {/* Ambient subtle light blobs */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl group-hover:bg-brand-green/10 transition-all" />
            
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-brand-green text-white p-3.5 rounded-2xl shadow-lg shadow-brand-green/10">
                <Compass size={28} className="animate-[spin_10s_linear_infinite]" />
              </div>
              <div>
                <span className="text-3xs uppercase tracking-[0.25em] text-brand-green-light font-bold block mb-0.5">VINACOAL FUTURE</span>
                <h3 className="font-display font-extrabold text-2xl text-gray-900">
                  {lang === 'en' ? 'Our Strategic Vision' : 'Tầm Nhìn Chiến Lược'}
                </h3>
              </div>
            </div>

            <p className="font-sans text-gray-700 text-base leading-relaxed grow italic">
              {lang === 'en'
                ? '"VINACOAL Trading and Investment Company Limited aims to aggressively establish ourselves as the preeminent, most trustworthy leader in Vietnam’s charcoal export industry, recognized globally for superior batch consistency and flawless transactional reliability."'
                : '"VINACOAL hướng tới mục tiêu chiến lược trở thành thương hiệu dẫn đầu uy tín nhất trong ngành xuất khẩu than củi tự nhiên của Việt Nam, được các nhà nhập khẩu toàn cầu lựa chọn hàng đầu nhờ sự nhất quán về chất lượng mẫu thử và độ chuyên nghiệp trong thanh toán quốc tế."'
              }
            </p>

            <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-green">Top 1</span>
                <span className="block font-mono text-3xs text-gray-400 uppercase mt-1 tracking-wider">Coal Exporter Focus</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-green">100%</span>
                <span className="block font-mono text-3xs text-gray-400 uppercase mt-1 tracking-wider">Sourcing Audit</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-green">Global</span>
                <span className="block font-mono text-3xs text-gray-400 uppercase mt-1 tracking-wider">Trading Speed</span>
              </div>
            </div>
          </motion.div>

          {/* Mission card block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col bg-gradient-to-br from-brand-red/5 to-white border border-gray-100/80 rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl hover:border-brand-red/20 transition-all group relative overflow-hidden"
          >
            {/* Ambient subtle light blobs */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl group-hover:bg-brand-red/10 transition-all" />

            <div className="flex items-center gap-4 mb-6">
              <div className="bg-brand-red text-white p-3.5 rounded-2xl shadow-lg shadow-brand-red/10">
                <Target size={28} />
              </div>
              <div>
                <span className="text-3xs uppercase tracking-[0.25em] text-brand-red-light font-bold block mb-0.5">VINACOAL IMPACT</span>
                <h3 className="font-display font-extrabold text-2xl text-gray-900">
                  {lang === 'en' ? 'Our Core Mission' : 'Sứ Mệnh Thực Thi'}
                </h3>
              </div>
            </div>

            <p className="font-sans text-gray-700 text-base leading-relaxed grow italic">
              {lang === 'en'
                ? '"To seamlessly bridge premium Vietnamese charcoal yards with high-volume global markets through eco-friendly, certified, and strictly scrutinized fuels; concurrently creating supreme, long-term commercial value for international buyers and sustainable livelihoods for our local supplier farms."'
                : '"Kết nối trực tiếp hệ thống bãi lò nung than củi tiêu chuẩn Việt Nam với các cảng khẩu thương mại thế giới bằng dòng nhiên liệu sạch, đạt chuẩn kiểm nghiệm cơ lý hóa quốc tế; đồng thời bồi đắp lợi ích kinh tế lâu dài cho quý khách hàng nhập khẩu và bảo vệ thu nhập ổn định cho người nông dân tại vùng lâm trường."'
              }
            </p>

            <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4 text-center">
              <div>
                <span className="block font-display font-extrabold text-lg text-brand-red">Bridge Eco-Sourcing</span>
                <p className="font-sans text-3xs text-gray-400 uppercase mt-1 max-w-[150px] mx-auto leading-tight">No Deforestation / Eco Friendly Products</p>
              </div>
              <div>
                <span className="block font-display font-extrabold text-lg text-brand-red">Build B2B Pro-Value</span>
                <p className="font-sans text-3xs text-gray-400 uppercase mt-1 max-w-[150px] mx-auto leading-tight">Dedicated Support / Seamless Clearances</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
