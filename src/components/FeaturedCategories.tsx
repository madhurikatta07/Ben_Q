/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useStore } from "../context/StoreContext";
import { ArrowUpRight, Cpu, Shirt, Glasses, HardHat } from "lucide-react";
import { motion } from "motion/react";

export default function FeaturedCategories() {
  const { setProductsFilter, setActiveTab, setSelectedProductId } = useStore();

  const categories = [
    {
      id: "Electronics",
      title: "Premium Electronics",
      desc: "True-color Displays, Projectors, ScreenBars",
      image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=600",
      icon: <Cpu size={16} className="text-blue-500" />
    },
    {
      id: "Fashion",
      title: "Utility Fashion Styles",
      desc: "Heavy-knit tops, jackets, urban garments",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600",
      icon: <Shirt size={16} className="text-amber-500" />
    },
    {
      id: "Accessories",
      title: "Modern Accessories",
      desc: "Woven straps, premium eyeglasses, watches",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
      icon: <Glasses size={16} className="text-indigo-500" />
    },
    {
      id: "Lifestyle",
      title: "Wellness Lifestyle",
      desc: "Minimalist organisers, hydration items, bulbs",
      image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600",
      icon: <HardHat size={16} className="text-emerald-500" />
    }
  ];

  const handleCategorySelect = (category: string) => {
    setSelectedProductId(null);
    setProductsFilter(category);
    setActiveTab("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      
      {/* Title block */}
      <div className="mb-8 text-center sm:text-left">
        <span className="text-[10px] bg-blue-50 text-primary dark:bg-blue-950 dark:text-blue-300 font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
          Curated Portfolios
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-905 dark:text-white mt-3">
          Explore Certified Categories
        </h2>
        <p className="text-xs text-slate-500 mt-1 font-medium">Find premium merchandise crafted directly around your lifestyle specs.</p>
      </div>

      {/* Categories Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            onClick={() => handleCategorySelect(cat.id)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="group relative h-72 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm cursor-pointer flex flex-col justify-end"
          >
            {/* Background image cover */}
            <div className="absolute inset-0 z-0">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent transition-opacity duration-300 group-hover:via-slate-950/50" />
            </div>

            {/* Float icon upper corner */}
            <div className="absolute top-4 right-4 z-10 h-8 w-8 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <ArrowUpRight size={15} />
            </div>

            {/* Bottom details content */}
            <div className="p-5 relative z-10 space-y-1.5 text-left">
              <div className="flex items-center gap-2 text-white">
                <div className="h-6 w-6 rounded-md bg-white/20 backdrop-blur-md flex items-center justify-center">
                  {cat.icon}
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider">{cat.title}</h3>
              </div>
              <p className="text-[11px] text-slate-350 leading-normal font-normal">
                {cat.desc}
              </p>
            </div>

          </motion.div>
        ))}
      </div>

    </div>
  );
}
