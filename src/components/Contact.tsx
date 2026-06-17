import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Building, Send, ChevronUp, Check, MessageSquare, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactProps {
  lang: 'en' | 'vi';
  selectedProduct: string;
}

export default function Contact({ lang, selectedProduct }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    emailOrPhone: '',
    productOfInterest: '',
    destinationPort: '',
    message: '',
  });

  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync prop parameter selectedProduct to form
  useEffect(() => {
    if (selectedProduct) {
      setFormData((prev) => ({
        ...prev,
        productOfInterest: selectedProduct,
        message: lang === 'en' 
          ? `Hello, we are interested in importing a volume of ${selectedProduct} to our country. Please send us the detailed specifications sheet and FOB pricing.`
          : `Xin chào VINACOAL, tôi đang có nhu cầu khảo sát bảng giá và thông số kỹ thuật của dòng sản phẩm ${selectedProduct} xuất khẩu.`
      }));
    }
  }, [selectedProduct, lang]);

  // Handle scroll behavior to toggle back-to-top widget
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate high-fidelity success feedback
    setIsSubmitSuccessful(true);
    setTimeout(() => {
      // Keep state open so they can read the confirmation message comfortably
    }, 5000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp quicklink generator
  const whatsappUrl = "https://wa.me/84966530991?text=Hello%20VINACOAL%20team,%20I%20visited%20your%20website%20and%20want%20to%20inquire%20about%20your%20charcoal%20export%20parameters.";

  return (
    <section id="contact" className="py-24 bg-white border-t border-gray-100 scroll-mt-10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Intro Panel */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-red font-display font-medium text-xs tracking-widest uppercase block mb-2">
            {lang === 'en' ? 'Global Trade Desk' : 'Giao Dịch Quốc Tế'}
          </span>
          <h2 className="font-display font-extrabold text-4xl text-gray-900 tracking-tight">
            {lang === 'en' ? 'Get In Touch' : 'Liên Hệ Ban Đăng Ký'}
          </h2>
          <p className="font-sans text-sm text-gray-500 mt-3">
            {lang === 'en'
              ? 'Connect directly with our corporate staff. We correspond in English, Chinese, and Vietnamese.'
              : 'Liên hệ trực tiếp với bộ phận xuất nhập khẩu. Chúng tôi hỗ trợ giao dịch bằng tiếng Anh, tiếng Trung và tiếng Việt.'
            }
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Panel: Corporate Coordinates & WhatsApp & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-gray-50 border border-gray-100 p-8 rounded-2xl">
              <h3 className="font-display font-bold text-lg text-gray-900 mb-6 flex items-center gap-2">
                <Building size={18} className="text-brand-green" />
                VINACOAL Trading and Investment Company Limited
              </h3>

              <div className="space-y-5">
                {/* Legal Entity Name */}
                <div className="flex items-start gap-4">
                  <div className="text-brand-green p-1.5 rounded-lg mt-0.5 shrink-0">
                    <Building size={16} />
                  </div>
                  <div>
                    <span className="text-3xs text-gray-400 font-sans block uppercase font-bold tracking-wider">Company Registered Name</span>
                    <p className="text-xs font-semibold text-gray-800 font-sans mt-0.5">
                      VINACOAL Trading and Investment Company Limited
                    </p>
                    <p className="text-3xs text-gray-400 mt-1">
                      Công ty TNHH Thương mại và Đầu tư VINACOAL
                    </p>
                  </div>
                </div>

                {/* Physical yard address */}
                <div className="flex items-start gap-4">
                  <div className="text-brand-green p-1.5 rounded-lg mt-0.5 shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="text-3xs text-gray-400 font-sans block uppercase font-bold tracking-wider">Corporate & Yard HQ</span>
                    <p className="text-xs text-gray-700 font-medium font-sans mt-0.5 leading-relaxed">
                      Group 4 - Hamlet 1 - Tan Hung - Dong Nai, Vietnam
                    </p>
                  </div>
                </div>

                {/* Direct Phone / WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="text-brand-green p-1.5 rounded-lg mt-0.5 shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-3xs text-gray-400 font-sans block uppercase font-bold tracking-wider">Phone Hotline / WeChat / Viber</span>
                    <a href="tel:+84966530991" className="text-xs font-bold text-brand-green-dark hover:underline font-mono block mt-0.5">
                      +84 966 530 991
                    </a>
                  </div>
                </div>

                {/* Corporate General Email */}
                <div className="flex items-start gap-4">
                  <div className="text-brand-green p-1.5 rounded-lg mt-0.5 shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-3xs text-gray-400 font-sans block uppercase font-bold tracking-wider">Administrative Email Address</span>
                    <a href="mailto:quanthanhhuong2911@gmail.com" className="text-xs font-semibold text-gray-700 hover:text-brand-green hover:underline font-sans block mt-0.5">
                      quanthanhhuong2911@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Quickchat Action */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md shadow-emerald-600/15 group cursor-pointer"
                >
                  <MessageSquare size={18} className="fill-white" />
                  <span>{lang === 'en' ? 'Start Chat on WhatsApp' : 'Nhắn Trực Tiếp Qua WhatsApp'}</span>
                  <ExternalLink size={14} className="opacity-70 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <p className="text-5xs text-center text-gray-400 mt-2 font-sans">
                  Direct Line: +84 966 530 991 (Ms. Huong Nguyen, Founder)
                </p>
              </div>
            </div>

            {/* Embedded Google Map Placeholder / Clean Frame */}
            <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-xs h-[230px] relative bg-gray-100">
              <iframe 
                title="VINACOAL Map Coordinates"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125287.48744577823!2d106.88371101904791!3d11.104278079040331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174ea98871bd52d%3A0xcb5fc6be596700!2sT%C3%A2n%20H%C6%B0ng%2C%20%C4%90%E1%BB%93ng%20Nai%2C%20Vietnam!5e0!3m2!1sen!2s!4v1781700000000!5m2!1sen!2s" 
                className="w-full h-full border-0 absolute inset-0" 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
          </div>

          {/* Right Panel: Interactive B2B Intake Form */}
          <div className="lg:col-span-7 bg-white border border-gray-100 rounded-2xl p-8 shadow-lg">
            <h3 className="font-display font-extrabold text-xl text-gray-950 mb-6 pb-4 border-b border-gray-50 flex items-center justify-between">
              <span>{lang === 'en' ? 'Request CIF/FOB Specification Quote' : 'Yêu Cầu Báo Giá Thông Số Xuất Khẩu'}</span>
              <span className="text-3xs uppercase font-mono bg-brand-red/10 text-brand-red px-2 py-0.5 rounded-md font-bold">4h Response</span>
            </h3>

            <AnimatePresence mode="wait">
              {!isSubmitSuccessful ? (
                <motion.form 
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        required
                        placeholder="e.g. Jiang Min"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-green focus:bg-white transition"
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label htmlFor="companyName" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">Company Name *</label>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        required
                        placeholder="e.g. Import Trading LLC"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-green focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Contact Email/Phone */}
                    <div>
                      <label htmlFor="emailOrPhone" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email / Phone (WhatsApp / WeChat) *</label>
                      <input
                        type="text"
                        name="emailOrPhone"
                        id="emailOrPhone"
                        required
                        placeholder="e.g. trade@company.com"
                        value={formData.emailOrPhone}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-green focus:bg-white transition"
                      />
                    </div>

                    {/* Selected Product */}
                    <div>
                      <label htmlFor="productOfInterest" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">Product of Interest *</label>
                      <select
                        name="productOfInterest"
                        id="productOfInterest"
                        required
                        value={formData.productOfInterest}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3.5 text-xs text-gray-900 focus:outline-none focus:border-brand-green focus:bg-white transition"
                      >
                        <option value="">-- {lang === 'en' ? 'Select Charcoal Type' : 'Lựa Chọn Loại Than'} --</option>
                        <option value="Binchotan Charcoal">Binchotan Charcoal</option>
                        <option value="Sawdust Charcoal">Sawdust Charcoal</option>
                        <option value="High Heat Coffee Charcoal">High Heat Coffee Charcoal</option>
                        <option value="High Heat Coffee Charcoal Small Size">High Heat Coffee Charcoal Small Size</option>
                        <option value="Mangrove Charcoal">Mangrove Charcoal</option>
                        <option value="Coffee Charcoal">Coffee Charcoal</option>
                        <option value="Khaya Charcoal">Khaya Charcoal</option>
                      </select>
                    </div>
                  </div>

                  {/* Destination Port (Highly practical for exports) */}
                  <div>
                    <label htmlFor="destinationPort" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">{lang === 'en' ? 'Destination Discharge Port (for CIF calculation)' : 'Cảng Đích Đến Bốc Dỡ (Tính CIF)'}</label>
                    <input
                      type="text"
                      name="destinationPort"
                      id="destinationPort"
                      placeholder="e.g. Shanghai Port (China), Busan (Korea), Yokohama (Japan), Jebel Ali"
                      value={formData.destinationPort}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-green focus:bg-white transition"
                    />
                  </div>

                  {/* Message box */}
                  <div>
                    <label htmlFor="message" className="block text-2xs font-sans font-bold text-gray-500 uppercase tracking-wider mb-1.5">Inquiry Details / Volume Requirement *</label>
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={4}
                      placeholder={lang === 'en' ? 'Enter expected delivery period, monthly packing containers count...' : 'Nhập chi tiết về quy cách đóng gói lẻ hay số lượng lớn...'}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-250 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-green focus:bg-white transition"
                    ></textarea>
                  </div>

                  {/* Action submission button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-green hover:bg-brand-green-light text-white font-display font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer hover:shadow-brand-green/10"
                  >
                    <Send size={15} />
                    <span>{lang === 'en' ? 'Submit Export Quote Request' : 'Gửi Yêu Cầu Giao Dịch'}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 bg-brand-green/10 border border-brand-green-light/20 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={32} />
                  </div>
                  <h4 className="font-display font-extrabold text-2xl text-gray-900 tracking-tight">
                    {lang === 'en' ? 'Request Dispatched Successfully!' : 'Đã Gửi Thành Công!'}
                  </h4>
                  <p className="font-sans text-xs text-gray-500 max-w-md mx-auto mt-3 leading-relaxed">
                    {lang === 'en'
                      ? 'Thank you for your interest in VINACOAL. Our corporate sales desk has received your parameters (FOB/CIF coordinates) and is preparing an actionable quote response. Standard reply window: 4 business hours.'
                      : 'Ban kinh doanh của VINACOAL đã nhận được yêu cầu khảo sát giá mẫu hàng và cảng đích của quý đối tác. Chúng tôi sẽ phản hồi bằng bản báo giá chi tiết trong vòng 4 tiếng làm việc.'
                    }
                  </p>
                  
                  <div className="mt-8 flex justify-center gap-4">
                    <button
                      onClick={() => {
                        setIsSubmitSuccessful(false);
                        setFormData({
                          fullName: '',
                          companyName: '',
                          emailOrPhone: '',
                          productOfInterest: '',
                          destinationPort: '',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 bg-gray-50 border border-gray-150 rounded-xl text-2xs uppercase tracking-wider font-semibold text-gray-600 hover:bg-gray-100 transition"
                    >
                      {lang === 'en' ? 'Submit Another Request' : 'Gửi Thêm Biểu Mẫu'}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-2xs uppercase tracking-wider font-semibold hover:bg-emerald-700 transition flex items-center gap-1.5"
                    >
                      <MessageSquare size={13} className="fill-white" />
                      <span>Chat WhatsApp Now</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Global Floating Back-To-Top trigger */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleScrollToTop}
              className="fixed bottom-6 right-6 z-50 p-3 bg-brand-red text-white rounded-xl shadow-lg shadow-brand-red/15 hover:bg-brand-red-light hover:-translate-y-0.5 transition cursor-pointer"
              title="Back To Top"
            >
              <ChevronUp size={22} className="stroke-[2.5]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Global Corporate Footer */}
        <div className="mt-24 border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-display font-extrabold text-lg text-neutral-900 block leading-none">
              VINACOAL Trading and Investment Company Limited
            </span>
            <span className="text-5xs uppercase tracking-[0.25em] text-gray-400 font-semibold block leading-none mt-1.5">
              Vietnam's Charcoal Essence – Worldwide Trust
            </span>
            <p className="text-4xs text-gray-400 mt-4">
              &copy; {new Date().getFullYear()} VINACOAL Trading and Investment Company Limited. All Rights Reserved. Sourcing & Export logs directly from Dong Nai, Vietnam.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1 text-2xs text-gray-500 hover:text-brand-green font-semibold uppercase tracking-wider border border-gray-150 bg-gray-50 px-3.5 py-1.5 rounded-lg transition"
            >
              <span>Back to Top</span>
              <ChevronUp size={13} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
