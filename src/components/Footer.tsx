/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  Instagram, Facebook, Linkedin, Twitter, Youtube, 
  Send, ShieldCheck, Mail, Phone, MapPin, Sparkles, CheckCircle
} from "lucide-react";

export default function Footer() {
  const { setActiveTab, setSelectedProductId, language } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === "") return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const currentYear = new Date().getFullYear();

  // Multi-language translation labels
  const footerLabels = {
    English: {
      newsletterTitle: "Stay Tuned with BenQ Store",
      newsletterSub: "Subscribe to trigger instant 15% discount voucher codes on future electronics & fashion catalogs.",
      subscribeButton: "Subscribe",
      copyright: `© ${currentYear} BenQ Store. All Rights Reserved.`,
      aboutText: "BenQ Store provides state-of-the-art consumer electronics, modern utility fashion wear, urban accessories, and essential wellness objects with fast regional cargo transits.",
      categories: "Categories",
      quickLinks: "Quick Links",
      customerCare: "Customer Care",
      policies: "Legal Policies",
      successMsg: "Fantastic! Your 15% discount coupon code has been generated and sent to your email."
    },
    हिन्दी: {
      newsletterTitle: "अद्यतन रहें (Stay Updated)",
      newsletterSub: "नए इलेक्ट्रॉनिक्स और फ़ैशन कलेक्शन पर तत्काल 15% छूट कोड प्राप्त करने के लिए सदस्यता लें।",
      subscribeButton: "सदस्यता लें",
      copyright: `© ${currentYear} BenQ स्टोर। सर्वाधिकार सुरक्षित।`,
      aboutText: "BenQ स्टोर आपको अत्याधुनिक इलेक्ट्रॉनिक्स, आधुनिक फ़ैशन वस्त्र, और जीवनशैली से जुड़े उत्पाद प्रदान करता है।",
      categories: "श्रेणियां",
      quickLinks: "त्वरित लिंक्स",
      customerCare: "ग्राहक सहायता",
      policies: "नीति संग्रह",
      successMsg: "शानदार! आपका 15% छूट प्रोमो कोड ईमेल पर भेज दिया गया है।"
    },
    Español: {
      newsletterTitle: "Mantente Informado",
      newsletterSub: "Recibe cupones instantáneos de 15% de descuento en colecciones de tecnología y moda premium al suscribirte.",
      subscribeButton: "Suscribirse",
      copyright: `© ${currentYear} BenQ Store. Todos los derechos reservados.`,
      aboutText: "BenQ Store ofrece electrónica de vanguardia, moda utilitaria, accesorios modernos y elementos esenciales para tu estilo de vida con entrega rápida.",
      categories: "Categorías",
      quickLinks: "Enlaces Rápidos",
      customerCare: "Atención al Cliente",
      policies: "Políticas Legales",
      successMsg: "¡Excelente! Tu cupón de 15% de descuento ha sido enviado a tu correo electrónico."
    }
  }[language];

  const categoriesList = ["Electronics", "Fashion", "Accessories", "Lifestyle"];

  return (
    <footer className="bg-secondary text-slate-300 border-t border-slate-800 dark:bg-slate-950 dark:border-slate-900 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold font-display text-lg">
                B
              </div>
              <span className="font-display font-black text-xl tracking-wide text-white">
                BenQ <span className="text-primary italic">Store</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-normal max-w-sm">
              {footerLabels.aboutText}
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-3 text-xs">
                <MapPin size={14} className="text-primary shrink-0" />
                <span>BenQ Core Tower, DLF Cyber City, Gurugram, India</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <Mail size={14} className="text-primary shrink-0" />
                <a href="mailto:support@benqstore.com" className="hover:text-white transition-colors">support@benqstore.com</a>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <Phone size={14} className="text-primary shrink-0" />
                <a href="tel:+9118002018899" className="hover:text-white transition-colors">1800-201-8899 (Toll Free)</a>
              </div>
            </div>

            {/* Social handles bar */}
            <div className="flex items-center gap-3 pt-4">
              {[
                { icon: <Instagram size={15} />, href: "https://instagram.com" },
                { icon: <Facebook size={15} />, href: "https://facebook.com" },
                { icon: <Linkedin size={15} />, href: "https://linkedin.com" },
                { icon: <Twitter size={15} />, href: "https://twitter.com" },
                { icon: <Youtube size={15} />, href: "https://youtube.com" },
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary hover:scale-110 transition-all cursor-pointer"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-4">
              {footerLabels.categories}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {categoriesList.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      setActiveTab("shop");
                      setSelectedProductId(null);
                    }}
                    className="hover:text-white text-slate-400 hover:translate-x-1 transition-all text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-4">
              {footerLabels.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { id: "home", label: "Home" },
                { id: "shop", label: "Shop Catalog" },
                { id: "offers", label: "Offers & Sales" },
                { id: "about", label: "About Our Story" },
                { id: "contact", label: "Contact Helper" },
                { id: "profile", label: "My Orders" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      setSelectedProductId(null);
                    }}
                    className="hover:text-white text-slate-400 hover:translate-x-1 transition-all text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Help & Guidelines */}
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mb-4">
              {footerLabels.customerCare}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => { setActiveTab("profile"); setSelectedProductId(null); }} className="hover:text-white hover:translate-x-1 transition-all text-left">
                  My Orders
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("profile"); setSelectedProductId(null); }} className="hover:text-white hover:translate-x-1 transition-all text-left">
                  Order Tracking
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("contact")} className="hover:text-white hover:translate-x-1 transition-all text-left">
                  Help Center FAQ
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("about")} className="hover:text-white hover:translate-x-1 transition-all text-left">
                  Mission Values
                </button>
              </li>
              <li>
                <span className="flex items-center gap-1.5 text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded w-fit font-semibold mt-1">
                  <ShieldCheck size={12} />
                  256-Bit SSL Secure
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-800 dark:border-slate-900 mt-12 pt-8">
          <div className="bg-slate-900/60 dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 dark:border-slate-900 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center lg:text-left max-w-xl">
              <h4 className="text-sm font-bold text-white flex items-center justify-center lg:justify-start gap-1.5">
                <Sparkles size={16} className="text-accent animate-pulse" />
                {footerLabels.newsletterTitle}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {footerLabels.newsletterSub}
              </p>
            </div>

            <div className="w-full lg:w-96">
              {subscribed ? (
                <div className="p-3 bg-emerald-950/40 border border-emerald-900 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle size={14} className="shrink-0" />
                  <span>{footerLabels.successMsg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-2.5 bg-slate-800 dark:bg-slate-900 text-white rounded-xl text-xs border border-slate-700 focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-blue-500/20 shrink-0"
                  >
                    <Send size={13} />
                    {footerLabels.subscribeButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Policies & Copyright */}
        <div className="border-t border-slate-800 dark:border-slate-900 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            {footerLabels.copyright}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center">
            {["Privacy Policy", "Terms and Conditions", "Shipping Policy", "Refund Policy"].map((p, idx) => (
              <a href="#" key={p} className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4">
                {p}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
