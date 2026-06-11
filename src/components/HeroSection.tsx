/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { ArrowRight, Sparkles, Tv, Percent, ShoppingBag, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function HeroSection() {
  const { setActiveTab, setSelectedProductId, language } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const allHeroSlides = {
    English: [
      {
        title: "Apex Electronics For Modern Spaces",
        subtitle: "BenQ Premium Displays & Smart Projection",
        desc: "Equip your workspace with certified eye-care monitors, 4K gaming projections, and professional creative panels featuring true-color calibrations.",
        cta: "Explore Tech Catalog",
        badge: "Up to 30% OFF • Seasonal Sale",
        bgGradient: "from-blue-600 via-indigo-600 to-purple-800",
        tag: "Electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Chrono & Leather Urban Wearables",
        subtitle: "BenQ Street Sensation Stylewear",
        desc: "Discover utility hybrid jackets, heavy-knit streetwear garments, and luxury water-resistant chronometers forged for persistent daily performance.",
        cta: "Shop New Styles",
        badge: "Instant 15% OFF Voucher Inside",
        bgGradient: "from-amber-600 via-orange-600 to-red-800",
        tag: "Fashion",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Minimalist Productives & Hydrations",
        subtitle: "BenQ Lifestyle Objects Catalog",
        desc: "Level up your active hours with vacuum insulated thermal flasks, minimal desktop organizers, and and eye-safe ambient smart lightbars.",
        cta: "Erase Desk Noise",
        badge: "Smart Living Accessories • In Stock",
        bgGradient: "from-teal-600 via-emerald-600 to-cyan-800",
        tag: "Lifestyle",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
      }
    ],
    हिन्दी: [
      {
        title: "आधुनिक जीवनशैली के लिए उत्कृष्ट इलेक्ट्रॉनिक्स",
        subtitle: "BenQ प्रीमियम डिस्प्ले और स्मार्ट प्रोजेक्टक्शन",
        desc: "अपने कार्यस्थल को आंखों की देखभाल करने वाले प्रमाणित मॉनिटर और पेशेवर रचनात्मक पैनल के साथ सुसज्जित करें।",
        cta: "तकनीकी उत्पाद देखें",
        badge: "30% तक की भारी छूट • सीजन सेल",
        bgGradient: "from-blue-600 via-indigo-600 to-purple-800",
        tag: "Electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "शहरी फ़ैशन और लक्ज़री वियरेबल्स",
        subtitle: "BenQ स्ट्रीट सेंसेशन स्टाइलवियर संग्रह",
        desc: "दैनिक स्थायित्व के लिए डिजाइन किए गए भारी-बुने हुए स्ट्रीटवियर परिधानों और जल-प्रतिरोधी क्रोनोमीटर खोजें।",
        cta: "नए स्टाइल्स खरीदें",
        badge: "तत्काल 15% छूट कूपन उपलब्ध",
        bgGradient: "from-amber-600 via-orange-600 to-red-800",
        tag: "Fashion",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800"
      }
    ],
    Español: [
      {
        title: "Electrónica Apex para Espacios Modernos",
        subtitle: "BenQ Premium Displays & Proyección Inteligente",
        desc: "Equipa tu espacio de trabajo con monitores certificados para el cuidado ocular, proyectores para juegos 4K y paneles de la más alta fidelidad cromática.",
        cta: "Explorar Tecnología",
        badge: "Hasta 30% de Descuento Especial",
        bgGradient: "from-blue-600 via-indigo-600 to-purple-800",
        tag: "Electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800"
      }
    ]
  };

  const heroSlides = allHeroSlides[language as keyof typeof allHeroSlides] || allHeroSlides.English;

  // Auto swing slide timers
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const activeSlideObj = heroSlides[currentSlide] || heroSlides[0];

  const handleCtaClick = () => {
    setSelectedProductId(null);
    setActiveTab("shop");
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 min-h-[500px] sm:min-h-[580px] flex items-center transition-colors">
      
      {/* Background Animated Pattern Orbs */}
      <div className="absolute inset-0 z-0 opacity-70 dark:opacity-30 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-150/50 dark:bg-indigo-900/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 md:py-16 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            
            {/* Left Block text details (Grid Span 7) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Dynamic Tag banner */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 text-[#2563EB] dark:bg-blue-950/40 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-100 dark:border-blue-900/30">
                <Sparkles size={12} className="text-[#F59E0B] animate-pulse" />
                <span>{activeSlideObj.badge}</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-blue-400">
                  {activeSlideObj.subtitle}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                  {activeSlideObj.title.includes("Premium") ? (
                    <>
                      {activeSlideObj.title.split("Premium")[0]}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Premium</span>
                      {activeSlideObj.title.split("Premium")[1]}
                    </>
                  ) : activeSlideObj.title.includes("Electronics") ? (
                    <>
                      {activeSlideObj.title.split("Electronics")[0]}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Electronics</span>
                      {activeSlideObj.title.split("Electronics")[1]}
                    </>
                  ) : (
                    activeSlideObj.title
                  )}
                </h1>
              </div>

              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-350 leading-relaxed font-normal max-w-2xl">
                {activeSlideObj.desc}
              </p>

              {/* Action utilities */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={handleCtaClick}
                  className="px-8 py-3.5 bg-[#2563EB] text-white rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-blue-200 dark:hover:shadow-blue-900/40 transition-all flex items-center gap-2 group cursor-pointer hover:scale-103 active:scale-97"
                >
                  <span>{activeSlideObj.cta}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => { setActiveTab("offers"); }}
                  className="px-8 py-3.5 border border-slate-250 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Discount Center
                </button>
              </div>

              {/* Micro specs bullet banners */}
              <div className="flex items-center gap-6 pt-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                  <span>Secure 256-Bit SSL checkout</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>Onsite Warranties Guaranteed</span>
                </div>
              </div>

            </div>

            {/* Right Block Hero visuals banner (Grid Span 5) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] dark:from-slate-900 dark:to-slate-950 rounded-[40px] p-6 shadow-2xl overflow-hidden group">
                {/* Visual Image */}
                <img
                  src={activeSlideObj.image}
                  alt={activeSlideObj.title}
                  className="w-full h-full object-cover rounded-[28px] group-hover:scale-105 transition-transform duration-700 ease-out shadow-lg"
                />
                
                {/* Glassmorphism Badge */}
                <div className="absolute top-8 right-8 bg-white/60 dark:bg-slate-950/70 backdrop-blur-md border border-white/40 dark:border-white/10 p-3.5 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[#F59E0B]">★★★★★</span>
                    <span className="text-xs font-extrabold text-[#111827] dark:text-white">4.9</span>
                  </div>
                  <div className="text-[9px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Trusted Official Store</div>
                </div>

                {/* Frosted floating stats mini badge */}
                <div className="absolute bottom-8 left-8 right-8 p-3.5 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-2xl border border-white/30 dark:border-white/10 text-xs flex items-center justify-between shadow-md">
                  <div>
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black leading-none">Authorized Deal</p>
                    <p className="font-bold text-slate-800 dark:text-white mt-1 leading-none">BenQ Genuine Stock</p>
                  </div>
                  <span className="px-2.5 py-1 bg-[#2563EB] text-white text-[9px] font-bold rounded-lg uppercase tracking-wider">
                    Eligible
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Indicators dot bar */}
        <div className="flex justify-center gap-2 mt-10 relative z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentSlide === index ? "w-8 bg-[#2563EB]" : "w-2.5 bg-[#2563EB]/25 hover:bg-[#2563EB]/40"
              }`}
              title={`Jump to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

    </div>
  );
}
