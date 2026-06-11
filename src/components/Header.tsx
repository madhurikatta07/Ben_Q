/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { useStore } from "../context/StoreContext";
import { 
  Search, Sun, Moon, ShoppingBag, Heart, Bell, User, 
  Menu, X, Mic, Globe, ShieldCheck, ArrowRight, Eye, Volume2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const {
    activeTab,
    setActiveTab,
    cart,
    wishlist,
    notifications,
    markNotificationsAsRead,
    products,
    setSelectedProductId,
    darkMode,
    setDarkMode,
    language,
    setLanguage
  } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showVoiceSearch, setShowVoiceSearch] = useState(false);
  const [voiceSearchStatus, setVoiceSearchStatus] = useState("Tap to start speaking...");
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const suggestionRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Search filter suggestions
  const suggestions = searchQuery.trim() !== "" 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  // Multi-language translation labels
  const translations = {
    English: {
      freeShipping: "Free standard shipping on orders above ₹999 🚚",
      searchPlaceholder: "Search tech, fashion, lifestyles...",
      home: "Home",
      shop: "Shop",
      offers: "Offers",
      newArrivals: "New Arrivals",
      about: "About",
      contact: "Contact",
      admin: "Admin Console"
    },
    हिन्दी: {
      freeShipping: "₹999 से अधिक के ऑर्डर पर मुफ़्त शिपिंग 🚚",
      searchPlaceholder: "तकनीक, फ़ैशन, लाइफस्टाइल खोजें...",
      home: "मुख्य पृष्ठ",
      shop: "दुकान",
      offers: "ऑफ़र",
      newArrivals: "नए प्रोडक्ट्स",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      admin: "एडमिन कंसोल"
    },
    Español: {
      freeShipping: "Envío gratuito en pedidos superiores a ₹999 🚚",
      searchPlaceholder: "Buscar tecnología, moda, accesorios...",
      home: "Inicio",
      shop: "Tienda",
      offers: "Ofertas",
      newArrivals: "Novedades",
      about: "Acerca de",
      contact: "Contacto",
      admin: "Consola Admin"
    }
  }[language];

  // Start simulated voice search sequence
  const startSimulatedVoiceSearch = () => {
    setShowVoiceSearch(true);
    setVoiceSearchStatus("Listening to audio cues...");
    
    // Simulate hearing voice input
    setTimeout(() => {
      setVoiceSearchStatus("Processing acoustic signals...");
    }, 1500);

    setTimeout(() => {
      const demoQueries = ["BenQ EW3280U Entertainer", "Aerolight Comfort sneakers", "Smart humidifier", "backpack"];
      const selectedQuery = demoQueries[Math.floor(Math.random() * demoQueries.length)];
      setVoiceSearchStatus(`Matched: "${selectedQuery}"`);
      setTimeout(() => {
        setSearchQuery(selectedQuery);
        setShowVoiceSearch(false);
        setActiveTab("shop");
      }, 1000);
    }, 3200);
  };

  const handleSuggestionClick = (prodId: string) => {
    setSelectedProductId(prodId);
    setActiveTab("product-details");
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <>
      {/* Top Banner Accent */}
      <div className="h-9 bg-[#111827] dark:bg-slate-950 text-white text-xs font-medium tracking-wide flex items-center justify-center gap-2 border-b border-white/10">
        <span>{translations.freeShipping}</span>
        <span className="hidden sm:inline-block bg-white/15 px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest">
          Premium Logistics
        </span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              <button 
                onClick={() => { setActiveTab("home"); setSelectedProductId(null); }}
                className="flex items-center gap-2 text-left group"
              >
                <div className="h-10 w-10 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-md shadow-blue-500/15 group-hover:scale-105 transition-transform duration-300">
                  <span className="font-display font-bold text-xl tracking-tight">B</span>
                </div>
                <div>
                  <span className="font-display font-extrabold text-lg tracking-tight text-[#111827] dark:text-white block leading-none">
                    Ben<span className="text-[#2563EB]">Q</span> <span className="ml-1 text-[10px] uppercase tracking-widest font-bold text-[#F59E0B]">Store</span>
                  </span>
                  <span className="hidden sm:block text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-widest uppercase mt-1">
                    Smart Living
                  </span>
                </div>
              </button>
            </div>

            {/* Navigation Menu (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1">
              {[
                { id: "home", label: translations.home },
                { id: "shop", label: translations.shop },
                { id: "offers", label: translations.offers },
                { id: "new-arrivals", label: translations.newArrivals },
                { id: "about", label: translations.about },
                { id: "contact", label: translations.contact },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setSelectedProductId(null); }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 relative ${
                    activeTab === item.id
                      ? "text-[#2563EB] bg-blue-50/50 dark:bg-blue-950/40"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#2563EB] hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#2563EB] rounded-full"
                    />
                  )}
                </button>
              ))}

              {/* Explicit Admin Link */}
              <button
                onClick={() => { setActiveTab("admin"); setSelectedProductId(null); }}
                className={`ml-2 px-3.5 py-1.5 rounded-xl text-[11px] uppercase tracking-wider font-bold flex items-center gap-1 border transition-all ${
                  activeTab === "admin"
                    ? "bg-[#111827] border-[#111827] text-white dark:bg-white dark:border-white dark:text-slate-900"
                    : "border-slate-300 dark:border-slate-700 text-slate-705 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <ShieldCheck size={13} className="text-emerald-500" />
                {translations.admin}
              </button>
            </nav>

            {/* Smart Search Bar (Desktop) */}
            <div className="hidden md:block relative w-64 lg:w-80" ref={suggestionRef}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder={translations.searchPlaceholder}
                  className="w-full pl-9 pr-14 py-2 text-xs bg-slate-100 dark:bg-slate-800/80 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary/20 transition-all dark:text-white"
                />
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <div className="absolute right-2.5 top-1.5 flex items-center gap-1">
                  <button 
                    onClick={startSimulatedVoiceSearch}
                    className="p-1 text-slate-400 hover:text-primary hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title="Simulate Voice Search"
                  >
                    <Mic size={14} />
                  </button>
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="p-0.5 text-xs text-slate-400 hover:text-slate-600 rounded"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Suggestions Panel */}
              <AnimatePresence>
                {showSuggestions && (searchQuery.trim() !== "" || suggestions.length > 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-11 left-0 right-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-50 p-2"
                  >
                    {suggestions.length === 0 ? (
                      <div className="p-3 text-xs text-slate-400 dark:text-slate-500 text-center">
                        No product matches found. Try "Monitor" or "Jacket".
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="px-2 py-1 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                          Suggested Matches
                        </div>
                        {suggestions.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handleSuggestionClick(p.id)}
                            className="w-full flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg text-left transition-colors"
                          >
                            <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-slate-50 border border-slate-100 dark:border-slate-700" />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{p.name}</h4>
                              <p className="text-[10px] text-slate-400">{p.brand} • <span className="text-emerald-500 font-semibold">₹{p.discountPrice.toLocaleString("en-IN")}</span></p>
                            </div>
                            <ArrowRight size={12} className="text-slate-400" />
                          </button>
                        ))}
                        <button 
                          onClick={() => { setActiveTab("shop"); setShowSuggestions(false); }}
                          className="w-full text-center py-2 text-[10px] text-primary hover:underline font-medium border-t border-slate-100 dark:border-slate-700 mt-1 block"
                        >
                          View all product catalog
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Utility Icons Bar */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowLangDropdown(!showLangDropdown)}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl flex items-center gap-1 transition-colors"
                  title="Select Language"
                >
                  <Globe size={18} />
                  <span className="hidden md:inline text-xs font-semibold">{language === "English" ? "EN" : language === "हिन्दी" ? "HI" : "ES"}</span>
                </button>
                <AnimatePresence>
                  {showLangDropdown && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 z-50 overflow-hidden"
                    >
                      <ul className="text-xs py-1">
                        {(["English", "हिन्दी", "Español"] as const).map((lang) => (
                          <li key={lang}>
                            <button
                              onClick={() => { setLanguage(lang); setShowLangDropdown(false); }}
                              className={`w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors ${
                                language === lang ? "text-primary font-bold" : "text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              {lang}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                title="Switch Visual Theme"
              >
                {darkMode ? <Sun size={18} className="text-amber-500" /> : <Moon size={18} />}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => { setActiveTab("profile"); setSelectedProductId(null); }}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors"
                title="Wishlist"
              >
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 h-4 min-w-4 px-1 flex items-center justify-center bg-rose-500 text-white rounded-full text-[9px] font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    markNotificationsAsRead();
                  }}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors"
                  title="Notifications Log"
                >
                  <Bell size={18} />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full ring-2 ring-white dark:ring-slate-900" />
                  )}
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Updates</h3>
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-700 px-2.5 py-0.5 rounded-full text-slate-500 dark:text-slate-300 font-bold">
                          {notifications.length} Total
                        </span>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-400">
                            Your notification stream is current.
                          </div>
                        ) : (
                          <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
                            {notifications.map((n) => (
                              <div key={n.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors text-left">
                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                                  <span>{n.title}</span>
                                  <span className="text-[9px] text-slate-400 font-normal">{n.time}</span>
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                                  {n.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Shopping Cart */}
              <button
                onClick={() => { setActiveTab("cart"); setSelectedProductId(null); }}
                className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-primary hover:text-white dark:hover:bg-primary rounded-xl relative transition-all duration-300 flex items-center justify-center gap-1.5"
                title="Your Cart"
              >
                <ShoppingBag size={18} />
                <span className="text-xs font-bold hidden sm:inline-block">₹{cart.reduce((s,i) => s + (i.product.discountPrice * i.quantity), 0).toLocaleString("en-IN")}</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 h-5 min-w-5 px-1 bg-red-500 text-white border-2 border-white dark:border-slate-900 rounded-full text-[10px] font-black flex items-center justify-center shadow-lg">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <button
                onClick={() => { setActiveTab("profile"); setSelectedProductId(null); }}
                className="h-10 w-10 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-primary transition-colors flex items-center justify-center bg-slate-100 dark:bg-slate-800"
                title="Account Settings"
              >
                <User size={18} className="text-slate-500 dark:text-slate-300" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {/* Search Ingress */}
                <div className="relative mb-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={translations.searchPlaceholder}
                    className="w-full pl-9 pr-14 py-2 text-xs bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                  />
                  <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                  <button 
                    onClick={startSimulatedVoiceSearch}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-primary"
                  >
                    <Mic size={14} />
                  </button>
                </div>

                {[
                  { id: "home", label: translations.home },
                  { id: "shop", label: translations.shop },
                  { id: "offers", label: translations.offers },
                  { id: "new-arrivals", label: translations.newArrivals },
                  { id: "about", label: translations.about },
                  { id: "contact", label: translations.contact },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { 
                      setActiveTab(item.id); 
                      setSelectedProductId(null);
                      setMobileMenuOpen(false); 
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? "text-primary bg-blue-50 dark:bg-blue-950/30 font-bold"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                <button
                  onClick={() => { 
                    setActiveTab("admin"); 
                    setSelectedProductId(null);
                    setMobileMenuOpen(false); 
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-950/20"
                >
                  <ShieldCheck size={16} />
                  {translations.admin}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Simulated Voice Search Modal popup */}
      <AnimatePresence>
        {showVoiceSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl max-w-sm w-full text-center border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="mx-auto h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center mb-6 animate-pulse">
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <Volume2 size={24} className="animate-bounce" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white font-display">Acoustic Search Panel</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 min-h-12 font-mono">
                {voiceSearchStatus}
              </p>
              <div className="flex gap-2 justify-center items-center mt-4">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <button
                onClick={() => setShowVoiceSearch(false)}
                className="mt-6 w-full text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-semibold underline"
              >
                Cancel microphone feed
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
