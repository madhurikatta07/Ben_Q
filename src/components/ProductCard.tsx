/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Product } from "../types";
import { useStore } from "../context/StoreContext";
import { Star, Heart, ShoppingCart, Eye, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import QuickViewModal from "./QuickViewModal";

interface ProductCardProps {
  product: Product;
  key?: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setSelectedProductId, setActiveTab } = useStore();
  const [showQuickView, setShowQuickView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.discountPercentage;
  const isSaved = isInWishlist(product.id);

  const handleProductClick = () => {
    setSelectedProductId(product.id);
    setActiveTab("product-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWish = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowQuickView(true);
  };

  return (
    <>
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        
        {/* Floating Badges */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 items-start">
          {product.isNew && (
            <span className="bg-primary/90 backdrop-blur-md text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 shadow-sm">
              <Sparkles size={10} className="text-amber-400" />
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md text-slate-100 dark:text-amber-300 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest border border-slate-700">
              Best Seller
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-1 rounded-full tracking-wider shadow-sm">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleToggleWish}
          className={`absolute top-3.5 right-3.5 z-10 p-2.5 rounded-full backdrop-blur-md transition-all active:scale-90 shadow-sm ${
            isSaved 
              ? "bg-rose-50 text-rose-500 hover:bg-rose-100" 
              : "bg-white/80 dark:bg-slate-800/80 text-slate-500 hover:text-slate-900 dark:hover:text-white"
          }`}
          title={isSaved ? "Saved in wishlists" : "Save in wishlist"}
        >
          <Heart size={15} fill={isSaved ? "currentColor" : "none"} className={isSaved ? "animate-pulse" : ""} />
        </button>

        {/* Image Display & Overlay Tools */}
        <div 
          onClick={handleProductClick}
          className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-100 dark:border-slate-850 dark:bg-slate-900 cursor-pointer group"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-all duration-700 ease-out"
          />

          {/* Quick Peek toolbelt when hovering */}
          <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <button
              onClick={handleQuickViewClick}
              className="bg-white hover:bg-slate-100 text-slate-900 hover:scale-110 p-3 rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
              title="Quick View specs"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={handleAddCart}
              className="bg-primary hover:bg-blue-600 text-white hover:scale-110 p-3 rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-350"
              title="Quick Add to Basket"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-primary dark:text-blue-400 uppercase">
                {product.category}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {product.brand}
              </span>
            </div>

            <h3 
              onClick={handleProductClick}
              className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug tracking-tight hover:text-primary transition-colors cursor-pointer line-clamp-2 min-h-10"
              title={product.name}
            >
              {product.name}
            </h3>

            {/* Stars Rating */}
            <div className="flex items-center gap-1 text-[11px] text-slate-550">
              <div className="flex items-center text-amber-500">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={11}
                    fill={idx < Math.round(product.rating) ? "currentColor" : "none"}
                    className="shrink-0"
                  />
                ))}
              </div>
              <span className="font-semibold text-slate-600 dark:text-slate-400 ml-1">
                {product.rating}
              </span>
              <span className="text-slate-400 text-[10px] font-normal">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          <div className="pt-4 mt-auto border-t border-slate-50 dark:border-slate-700/40 flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  ₹{product.discountPrice.toLocaleString("en-IN")}
                </span>
                {discount > 0 && (
                  <span className="text-xs text-slate-400 line-through font-medium">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <p className="text-[9px] text-emerald-500 dark:text-emerald-400 font-bold mt-0.5">
                {product.stock > 0 ? `In Stock (${product.stock})` : "Out of stock"}
              </p>
            </div>

            <button
              onClick={handleAddCart}
              disabled={product.stock === 0}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:scale-103 active:scale-97 transition-all ${
                product.stock === 0
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 cursor-not-allowed"
                  : "bg-primary text-white hover:bg-blue-600 shadow-xl shadow-blue-500/10 hover:shadow-blue-500/25"
              }`}
            >
              <ShoppingCart size={13} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>

        </div>

      </motion.div>

      {/* Floating Modal for Details Ingress */}
      {showQuickView && (
        <QuickViewModal 
          product={product} 
          onClose={() => setShowQuickView(false)} 
        />
      )}
    </>
  );
}
