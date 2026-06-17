/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import FounderMessage from './components/FounderMessage';
import VisionMission from './components/VisionMission';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';

export default function App() {
  const [lang, setLang] = useState<'en' | 'vi'>('en');
  const [inquiryProduct, setInquiryProduct] = useState<string>('');

  const handleSelectProductForInquiry = (productName: string) => {
    setInquiryProduct(productName);
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans selection:bg-brand-green selection:text-white">
      {/* Upper Navigation Anchor and Navbar */}
      <Navbar lang={lang} setLang={setLang} />

      {/* Main Sections Body */}
      <main>
        {/* 1. Hero Cover Landing Banner */}
        <Hero lang={lang} />

        {/* 2. Detailed Corporate About Us & 5. Core Values Card Deck */}
        <AboutUs lang={lang} />

        {/* 3. Letter from the Founder Executive Board */}
        <FounderMessage lang={lang} />

        {/* 4. Strategic Vision & Mission Layout */}
        <VisionMission lang={lang} />

        {/* 7. Why Customers Choose VINACOAL Global */}
        <WhyChooseUs lang={lang} />

        {/* 6. Technical Specifications & Verified Products List */}
        <Products lang={lang} onSelectProduct={handleSelectProductForInquiry} />

        {/* 8. Contact Corporate Office & Dynamic RFQ Form */}
        <Contact lang={lang} selectedProduct={inquiryProduct} />
      </main>
    </div>
  );
}

