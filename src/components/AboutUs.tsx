/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useStore } from "../context/StoreContext";
import { ShieldCheck, Leaf, Gauge, Award, Globe2, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const { language } = useStore();

  const labels = {
    English: {
      tag: "ESTABLISHED IN 2008 • BENQ INDIA REGIONAL OFFICE",
      title: "Pristine Design For Modern Living Environments",
      p1: "BenQ Store represents a refined multi-category destination built to provide seamless, premium electronics, contemporary streetwear garments, and daily desktop wellness utilities to ambitious professionals worldwide.",
      p2: "Our monitors and gaming projectors feature standard direct onsite manufacturer calibration specs, protecting your eyes during high-stress working hours. Our fashion and lifestyle divisions enforce certified circular manufacturing standards to reduce material footprint."
    },
    हिन्दी: {
      tag: "स्थापना 2008 • BENQ भारत क्षेत्रीय कार्यालय",
      title: "सटीक और अद्वितीय उत्पाद जीवनशैली के लिए",
      p1: "BenQ स्टोर आपके लिए सर्वोत्तम तकनीकी डिस्प्ले उपकरण, समकालीन स्ट्रीटवियर परिधान, और कार्यालय सहायक उपकरण प्रदान करने के लिए प्रतिबद्ध है।",
      p2: "हमारे सभी मॉनिटर और प्रोजेक्टर्स आंखों की सुरक्षा सुनिश्चित करने के लिए प्रमाणित हैं। पर्यावरण संवर्धन की हमारी सस्टेनेबिलिटी पहल कच्चे माल के कचरे को कम करने पर ध्यान केंद्रित करती है।"
    },
    Español: {
      tag: "FUNDADA EN 2008 • SEDE GLOBAL BENQ",
      title: "Diseño Impecable Para Entornos Modernos",
      p1: "BenQ Store representa un destino refinado y multi-categoría, construido para proveer electrónica premium y moda contemporánea que impulsa tu productividad diaria.",
      p2: "Nuestros paneles e iluminación inteligente cuentan con calibraciones profesionales de alta fidelidad, diseñadas para brindar una experiencia ocular impecable."
    }
  }[language];

  const stats = [
    { label: "Satisfied Consumers", val: "1.4 Million+" },
    { label: "Authorized Regional hubs", val: "8 Warehouses" },
    { label: "Technical onsite engineers", val: "250+ experts" },
    { label: "Customer helpdesk uptime", val: "99.9% Live" },
  ];

  const values = [
    { title: "True Color Calibration", desc: "Every premium electronic display is pre-configured and color certified at factory blocks to ensure zero-distortion viewing.", icon: <Gauge size={18} className="text-blue-500" /> },
    { title: "Circular Sustainability", desc: "BenQ is committed to utilizing 100% biodegradable product wrapping and conscious garment cotton to eliminate marine landfill.", icon: <Leaf size={18} className="text-emerald-500" /> },
    { title: "Onsite Warranty Assurances", desc: "Should our products face technical deficits, our engineers visit your home inside 48 hours for repairs or replacement.", icon: <ShieldCheck size={18} className="text-indigo-500" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Upper Story Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
        <div className="space-y-6">
          <span className="text-[10px] bg-blue-50 text-primary dark:bg-blue-350/10 dark:text-blue-300 font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
            {labels.tag}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-slate-905 dark:text-white leading-tight">
            {labels.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-655 dark:text-slate-300 leading-relaxed font-normal">
            {labels.p1}
          </p>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            {labels.p2}
          </p>
        </div>

        {/* Story Illustration Grid */}
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=400"
            alt="Office workspace"
            className="rounded-2xl h-48 w-full object-cover shadow-sm"
          />
          <img
            src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=400"
            alt="Product design"
            className="rounded-2xl h-48 w-full object-cover shadow-sm mt-6"
          />
        </div>
      </div>

      {/* Stats counter bar */}
      <div className="bg-primary hover:bg-blue-700 text-white rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center shadow-xl shadow-blue-500/10 transition-colors">
        {stats.map((it, idx) => (
          <div key={idx} className="space-y-1">
            <span className="text-2xl sm:text-3xl font-black font-display block">{it.val}</span>
            <span className="text-[10px] text-blue-100 uppercase tracking-widest block font-bold">{it.label}</span>
          </div>
        ))}
      </div>

      {/* Core values block */}
      <div className="space-y-6">
        <div className="text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-bold font-display text-slate-905 dark:text-white">
            Our Central Engineering Guidelines
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">The tenets guiding our product formulations and user solutions daily.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, idx) => (
            <motion.div
              key={v.title}
              whileHover={{ y: -4 }}
              className="p-6 bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm text-left"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-850 flex items-center justify-center">
                {v.icon}
              </div>
              <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">{v.title}</h3>
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-normal">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
