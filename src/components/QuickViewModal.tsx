/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from "../types";
import { useStore } from "../context/StoreContext";
import { X, Star, ShoppingCart, Info, ListFilter, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface QuickViewProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewProps) {
  const { addToCart, setSelectedProductId, setActiveTab } = useStore();

  const handleAdd = () => {
    addToCart(product, 1);
  };

  const handleGoFullDetails = () => {
    setSelectedProductId(product.id);
    setActiveTab("product-details");
    onClose();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden max-w-4xl w-full border border-slate-100 dark:border-slate-800 shadow-2xl relative"
      >
        
        {/* Dismiss Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:divide-x md:divide-slate-100 dark:md:divide-slate-800">
          
          {/* Left Block: Image */}
          <div className="bg-slate-50 dark:bg-slate-950/40 p-6 flex items-center justify-center relative min-h-64 md:min-h-[400px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-80 w-auto object-contain drop-shadow-md rounded-2xl"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute bottom-4 left-4 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase">
                Save {product.discountPercentage}%
              </span>
            )}
          </div>

          {/* Right Block: Content Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-widest leading-none">
                  {product.category}
                </p>
                <h3 className="text-base md:text-xl font-bold font-display text-slate-800 dark:text-white mt-1.5 leading-snug">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">Brand: <span className="font-semibold text-slate-600 dark:text-slate-350">{product.brand}</span></p>
              </div>

              {/* Stars display */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="flex text-amber-500">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={12}
                      fill={idx < Math.round(product.rating) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <span className="font-bold text-slate-700 dark:text-white">{product.rating}</span>
                <span>({product.reviewCount} customer reviews)</span>
              </div>

              {/* Cost Highlight */}
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">
                  ₹{product.discountPrice.toLocaleString("en-IN")}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-550 dark:text-slate-350 leading-relaxed font-normal">
                  {product.shortDescription || product.description.substring(0, 150) + "..."}
                </p>
              </div>

              {/* Technical Spec Highlight preview (Max 3) */}
              <div className="space-y-1.5 bg-slate-50 dark:bg-slate-950/40 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <ListFilter size={11} />
                  Specifications Highlight
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-slate-600 dark:text-slate-300">
                  {product.specifications.slice(0, 4).map((spec, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-medium">{spec.label}</span>
                      <span className="font-semibold truncate text-[11px]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50 dark:border-slate-800 flex flex-col sm:flex-row gap-2 mt-4">
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className={`flex-1 py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all text-white cursor-pointer ${
                  product.stock === 0
                    ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                    : "bg-primary hover:bg-blue-600 shadow-xl shadow-blue-500/10"
                }`}
              >
                <ShoppingCart size={14} />
                Add to Cart
              </button>
              
              <button
                onClick={handleGoFullDetails}
                className="flex-1 py-3 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-750 dark:text-slate-300 flex items-center justify-center gap-1.5 transition-all hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
              >
                <span>Full Product Page</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
