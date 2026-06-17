import React, { useState, useEffect } from 'react';
import { Quote, Mail, Phone, CalendarRange } from 'lucide-react';
import { motion } from 'motion/react';

const savedImgPath = '/src/assets/images/founder_uploaded.jpg';

interface FounderMessageProps {
  lang: 'en' | 'vi';
}

export default function FounderMessage({ lang }: FounderMessageProps) {
  const [imageSrc, setImageSrc] = useState<string>(savedImgPath);

  useEffect(() => {
    // Check if the user has custom saved image in local storage
    const saved = localStorage.getItem('vina_founder_image');
    if (saved && saved.startsWith('data:image/')) {
      setImageSrc(saved);
      
      // Silently synchronize and write the file onto the workspace source directory in the developer container
      // so it is saved permanently as a file on the server and other devices load it cleanly.
      fetch('/api/save-founder-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: saved }),
      })
      .then(res => res.json())
      .then(data => {
        if (data && data.success) {
          console.log('Successfully synchronized founder portrait with the workspace server.');
        }
      })
      .catch(err => {
        console.warn('Failed to auto-synchronize founder portrait with workspace:', err);
      });
    }
  }, []);

  return (
    <section id="founder" className="py-24 bg-gray-50 overflow-hidden border-y border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-100 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
          
          {/* Executive portrait column */}
          <div className="lg:col-span-5 relative min-h-[450px] lg:min-h-auto flex items-stretch overflow-hidden bg-slate-900">
            <img
              src={imageSrc}
              alt="Ms. Huong Nguyen - Founder of VINACOAL"
              className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
              onError={(e) => {
                console.warn('Image failed to load, keeping default or showing fallback');
              }}
            />

            {/* Visual ambient green subtle overlay for the loaded image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/10 lg:to-black/50 pointer-events-none" />
            
            {/* Badge overlay for mobile / block layout */}
            <div className="absolute bottom-6 left-6 right-6 text-white z-10 lg:hidden text-left">
              <h3 className="font-display font-black text-2xl tracking-tight">Ms. Huong Nguyen</h3>
              <p className="text-sm font-sans text-white/85">Founder & President, VINACOAL Co., Ltd</p>
            </div>
          </div>

          {/* Letter / Content column */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
            
            {/* Elegant massive quotation indicator */}
            <div className="absolute top-8 right-12 text-brand-green/5 select-none pointer-events-none">
              <Quote size={180} className="fill-brand-green/2 font-black" />
            </div>

            <div className="relative z-10">
              <span className="text-brand-red font-display font-medium text-xs tracking-wider uppercase block mb-2">
                {lang === 'en' ? 'Letter From Our Leadership' : 'Thư Ngỏ Từ Sáng Lập'}
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight mb-8">
                {lang === 'en' ? 'Letter from the Founder' : 'Thư Gửi Đối Tác Toàn Cầu'}
              </h2>

              <div className="font-sans text-gray-600 sm:text-base text-sm space-y-6 leading-relaxed italic border-l-4 border-brand-green pl-6 py-1">
                {lang === 'en' ? (
                  <>
                    <p className="font-medium not-italic text-gray-900 text-lg">
                      "On behalf of VINACOAL Trading and Investment Company Limited, we extend our warmest greetings to our valued international clients and partners."
                    </p>
                    <p>
                      "With years of dedicated experience in coordinating the production, carbonization, and international shipping of premium Vietnamese charcoal, we are passionately committed to implementing rigorous batch-level quality control, transparent transactions, and reliable, around-the-clock client support."
                    </p>
                    <p>
                      "At VINACOAL, we strongly believe our partners' direct economic interests and corporate reputation come first. We cement this belief through high-contract transparency, meticulous logistics punctuality, and flexible, professional cooperation configurations."
                    </p>
                    <p>
                      "We look forward to welcoming you into our network and building mutually prosperous, sustainable, and long-term partnerships worldwide."
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-medium not-italic text-gray-900 text-lg">
                      "Thay mặt Ban lãnh đạo Công ty TNHH Thương mại và Đầu tư VINACOAL, tôi xin gửi lời chào trân trọng nhất tới Quý khách hàng và Đối tác quốc tế."
                    </p>
                    <p>
                      "Với kinh nghiệm nhiều năm trong chuỗi khai thác, chế biến, nung luyện than củi cao cấp và vận tải đường biển quốc tế, chúng tôi cam kết áp dụng quy trình kiểm định mẫu nghiêm ngặt, đảm bảo giao dịch rõ ràng và duy trì kênh hỗ trợ đối tác xuyên biên giới tận tâm nhất."
                    </p>
                    <p>
                      "Tại VINACOAL, lợi ích thương mại và uy tín thương hiệu của đối tác luôn đặt ở trọng tâm hành động. Chúng tôi hiện thực hóa điều đó bằng tính công khai trong hợp đồng, việc tuân thủ lịch trình xếp dỡ container khắt khe và văn hóa làm việc chuyên nghiệp."
                    </p>
                    <p>
                      "Chúng tôi rất hân hạnh được đồng hành và thiết lập mối quan hệ hợp tác lâu dài, thịnh vượng bền vững cùng Quý doanh nghiệp trên khắp thế giới."
                    </p>
                  </>
                )}
              </div>

              {/* Founder signature footer block */}
              <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-4">
                <div className="hidden lg:block">
                  <h4 className="font-display font-extrabold text-xl text-gray-950">Ms. Huong Nguyen</h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Founder & Executive President, VINACOAL</p>
                </div>

                <div className="flex gap-4">
                  <a
                    href="mailto:quanthanhhuong2911@gmail.com"
                    className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-brand-green font-sans font-medium hover:underline bg-gray-50 px-3.5 py-2 rounded-lg border border-gray-100 hover:border-brand-green/20"
                    title="Direct Mail"
                  >
                    <Mail size={13} className="text-brand-green" />
                    <span>Email Founder</span>
                  </a>
                  <a
                    href="tel:+84966530991"
                    className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-brand-red font-sans font-medium hover:underline bg-gray-50 px-3.5 py-2 rounded-lg border border-gray-100 hover:border-brand-red/20"
                    title="Direct Line"
                  >
                    <Phone size={13} className="text-brand-red" />
                    <span>Call Founder</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
