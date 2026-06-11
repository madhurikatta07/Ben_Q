/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Product, Review } from "../types";
import { useStore } from "../context/StoreContext";
import { 
  Star, Heart, ShoppingBag, ArrowLeft, ShieldAlert, Truck, 
  RotateCcw, Sparkles, Plus, Minus, ThumbsUp, Send, PackagePlus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProductCard from "./ProductCard";

export default function ProductDetails() {
  const { 
    products, 
    selectedProductId, 
    setSelectedProductId, 
    setActiveTab, 
    addToCart, 
    toggleWishlist, 
    isInWishlist 
  } = useStore();

  const product = products.find((p) => p.id === selectedProductId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Product not found.</h3>
        <button 
          onClick={() => setActiveTab("shop")}
          className="mt-4 px-6 py-2 bg-primary text-white text-xs font-semibold rounded-xl"
        >
          Return to Shop Catalog
        </button>
      </div>
    );
  }

  // Gallery state
  const [activeImg, setActiveImg] = useState(product.image);
  
  // Custom options state
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState("Carbon Gray");
  const [selectedSize, setSelectedSize] = useState("Standard");
  
  // Tab panels state
  const [activeTabPanel, setActiveTabPanel] = useState<"description" | "specifications" | "reviews" | "faqs">("description");
  
  // Custom reviews formulation
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews || []);
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewBody, setNewReviewBody] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Frequently Bought Together Bundle state
  const [fbtChecked, setFbtChecked] = useState<boolean[]>([true, true, true]);
  const [fbtSuccess, setFbtSuccess] = useState<boolean>(false);

  // When selectedProductId changes, sync local images and options
  useEffect(() => {
    setActiveImg(product.image);
    setQty(1);
    setReviewSubmitted(false);
    setNewReviewAuthor("");
    setNewReviewBody("");
    setReviewsList(product.reviews || []);
    setFbtChecked([true, true, true]);
    setFbtSuccess(false);
  }, [selectedProductId, product]);

  const incrementQty = () => { if (qty < product.stock) setQty(qty + 1); };
  const decrementQty = () => { if (qty > 1) setQty(qty - 1); };

  const handleAddCart = () => {
    addToCart(product, qty, selectedColor, selectedSize);
  };

  const handleBuyNow = () => {
    addToCart(product, qty, selectedColor, selectedSize);
    setActiveTab("cart");
  };

  const handleReviewSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewAuthor.trim() === "" || newReviewBody.trim() === "") return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      userName: newReviewAuthor,
      rating: newReviewRating,
      comment: newReviewBody,
      date: new Date().toISOString().split("T")[0],
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setReviewSubmitted(true);
    setNewReviewAuthor("");
    setNewReviewBody("");
  };

  // Cross-calculating curated companions based on categories (2 companion accessory products)
  const activeCompanions = products
    .filter((p) => p.id !== product.id)
    .filter((p) => {
      if (product.category === "Electronics") {
        return p.id === "ele-3" || p.id === "acc-2"; // Screenbar LED and Tech Backpack
      }
      if (product.category === "Fashion") {
        return p.id === "fas-3" || p.id === "acc-2"; // Sneakers and Backpack
      }
      if (product.category === "Accessories") {
        return p.id === "acc-1" || p.id === "acc-3"; // Watch and Sunglasses
      }
      return p.id === "lif-2" || p.id === "lif-3"; // Hydration Flask and Neck Pillow
    })
    .slice(0, 2);

  // Fallback to preserve array length in case of admin variations or empty matches
  const fallbackCompanions = products.filter((p) => p.id !== product.id).slice(0, 2);
  const curatedCompanions = activeCompanions.length >= 2 ? activeCompanions : fallbackCompanions;

  const fbtArr = [
    { prod: product, label: "This Item", isMain: true },
    { prod: curatedCompanions[0], label: "Companion Accessory A", isMain: false },
    { prod: curatedCompanions[1], label: "Companion Accessory B", isMain: false }
  ].filter(x => x.prod);

  // Subtotal calculations of active checked bundle members
  const fbtCheckedItems = fbtArr.filter((_, idx) => fbtChecked[idx]);
  const fbtOriginalTotal = fbtCheckedItems.reduce((acc, it) => acc + it.prod.price, 0);
  const fbtRegularTotal = fbtCheckedItems.reduce((acc, it) => acc + it.prod.discountPrice, 0);

  // Incentive extra discounts: 15% off full 3-in-1 pack, 10% off duo
  let fbtPromoRate = 1.0;
  let fbtPromoText = "";
  if (fbtCheckedItems.length === 3) {
    fbtPromoRate = 0.85;
    fbtPromoText = "⚡ Super 3-in-1 Bundle! Extra 15% Discount Applied";
  } else if (fbtCheckedItems.length === 2) {
    fbtPromoRate = 0.90;
    fbtPromoText = "✨ Power Duo Bundle! Extra 10% Discount Applied";
  }

  const fbtFinalTotal = Math.round(fbtRegularTotal * fbtPromoRate);
  const fbtSavingsTotal = fbtOriginalTotal - fbtFinalTotal;

  const handleAddFbtItemsToCart = () => {
    fbtCheckedItems.forEach((item) => {
      if (item.isMain) {
        addToCart(item.prod, qty, selectedColor, selectedSize);
      } else {
        addToCart(item.prod, 1, "Standard", "Standard");
      }
    });
    setFbtSuccess(true);
    setTimeout(() => {
      setFbtSuccess(false);
    }, 4000);
  };

  // Filter out Related Products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const colors = [
    { name: "Midnight Premium Black", hex: "#1E293B" },
    { name: "Royal Titanium Silver", hex: "#64748B" },
    { name: "Urban Copper Gold", hex: "#B45309" }
  ];

  const sizes = product.category === "Fashion" ? ["XS", "S", "M", "L", "XL"] : ["Standard", "Plus Variant"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Return to shop button */}
      <button
        onClick={() => setActiveTab("shop")}
        className="mb-8 flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-primary transition-colors cursor-pointer group"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to Product Grid</span>
      </button>

      {/* Main Container Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm p-4 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Column 1: Image Gallery */}
          <div className="space-y-4">
            
            {/* Main Stage Display */}
            <div className="aspect-square bg-slate-50 dark:bg-slate-950/40 rounded-2xl flex items-center justify-center p-6 border border-slate-100 dark:border-slate-800 position-relative">
              <motion.img
                key={activeImg}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                src={activeImg}
                alt={product.name}
                className="max-h-110 w-auto object-contain drop-shadow-md rounded-2xl"
              />
              <span className="absolute bottom-4 right-4 bg-slate-900/60 backdrop-blur-md text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Full Zoom Enabled
              </span>
            </div>

            {/* Carousel Thumbnails */}
            {product.images && product.images.length > 0 && (
              <div className="flex items-center gap-3 overflow-x-auto py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(img)}
                    className={`h-22 w-22 shrink-0 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border-2 transition-all hover:scale-105 cursor-pointer ${
                      activeImg === img 
                        ? "border-primary bg-blue-50/40 dark:border-primary/80" 
                        : "border-slate-100 dark:border-slate-800"
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="h-full w-full object-contain rounded-lg" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Specs & Controls */}
          <div className="flex flex-col justify-between">
            <div className="space-y-5">
              
              {/* Product header stats */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-blue-50 text-primary dark:bg-blue-950 dark:text-blue-300 font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
                    {product.category}
                  </span>
                  {product.stock < 5 && product.stock > 0 && (
                    <span className="text-[10px] bg-red-50 text-red-500 dark:bg-red-950/40 dark:text-red-400 font-bold tracking-wide px-3 py-1 rounded-full">
                      Hurry, Only {product.stock} Left!
                    </span>
                  )}
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-slate-900 dark:text-white mt-3 leading-snug">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-450">Brand: {product.brand}</span>
                  <span className="h-3 w-px bg-slate-200 dark:bg-slate-800" />
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.round(product.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-slate-800 dark:text-white font-bold">{product.rating}</span>
                    <span>({reviewsList.length} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Pricing section */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 rounded-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    ₹{product.discountPrice.toLocaleString("en-IN")}
                  </span>
                  {product.discountPercentage > 0 && (
                    <>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs bg-red-100 text-red-500 dark:bg-red-900/30 dark:text-red-400 px-2.5 py-0.5 rounded-full font-extrabold tracking-wide">
                        Save {product.discountPercentage}%
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Inclusive of GST charges. Fast 2-day delivery eligible.</p>
              </div>

              {/* Short Bio info */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {product.shortDescription || product.description}
              </p>

              {/* Custom Variant Selector: Colors */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Finishes:</span>
                <div className="flex items-center gap-2.5">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`h-7 w-7 rounded-full border-2 relative flex items-center justify-center transition-all hover:scale-110 cursor-pointer`}
                      style={{ backgroundColor: c.hex, borderColor: selectedColor === c.name ? "#2563EB" : "transparent" }}
                      title={c.name}
                    >
                      {selectedColor === c.name && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                      )}
                    </button>
                  ))}
                  <span className="text-xs text-slate-400 font-medium ml-1">({selectedColor})</span>
                </div>
              </div>

              {/* Custom Variant Selector: Sizes */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Sizes:</span>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === s
                          ? "border-primary bg-primary text-white"
                          : "border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector + Checkout Toolbelt */}
              <div className="space-y-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  
                  {/* Quantity adjustment */}
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1.5 h-11 shrink-0 bg-white dark:bg-slate-900 justify-between sm:justify-start">
                    <button
                      onClick={decrementQty}
                      className="p-1 px-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors cursor-pointer"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="min-w-10 text-center text-xs font-bold text-slate-800 dark:text-white font-mono">
                      {qty}
                    </span>
                    <button
                      onClick={incrementQty}
                      className="p-1 px-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors cursor-pointer"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={handleAddCart}
                    disabled={product.stock === 0}
                    className={`flex-1 py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer hover:scale-103 active:scale-97 transition-all ${
                      product.stock === 0
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-400 border cursor-not-allowed"
                        : "bg-primary hover:bg-blue-600 text-white shadow-xl shadow-blue-500/15"
                    }`}
                  >
                    <ShoppingBag size={14} />
                    Add to Cart Basket
                  </button>

                  {/* Buy Now direct triggers */}
                  <button
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className="flex-1 py-3 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center gap-1.5 transition-all hover:scale-103 active:scale-97 cursor-pointer"
                  >
                    Buy Now
                  </button>

                  {/* Save in Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`p-3 rounded-xl border transition-all active:scale-90 flex items-center justify-center h-11 cursor-pointer ${
                      isInWishlist(product.id)
                        ? "border-rose-200 bg-rose-50 text-rose-500 hover:bg-rose-100"
                        : "border-slate-250 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                    title="Toggle save"
                  >
                    <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                  </button>

                </div>
              </div>

              {/* Micro Perks Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-50 dark:border-slate-800 text-center text-[10px] text-slate-500 dark:text-slate-400">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 flex flex-col items-center gap-1">
                  <Truck size={14} className="text-primary" />
                  <span className="font-bold">Fast Air Cargo</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 flex flex-col items-center gap-1">
                  <RotateCcw size={14} className="text-primary" />
                  <span className="font-bold">14-Day Returns</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 flex flex-col items-center gap-1">
                  <ShieldAlert size={14} className="text-primary" />
                  <span className="font-bold">BenQ Warranty</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Dynamic Frequently Bought Together Bundle segment */}
        {fbtArr.length > 1 && (
          <div className="border-t border-slate-150 dark:border-slate-800 mt-12 pt-8">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white font-display mb-4 flex items-center gap-1.5">
              <PackagePlus className="text-indigo-500 animate-pulse" size={17} />
              Frequently Bought Together (Interactive Bundle Deal)
            </h3>
            
            <div className="bg-slate-50/70 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-2xl p-5 md:p-6 flex flex-col lg:flex-row items-stretch justify-between gap-6 overflow-x-auto">
              
              {/* Left Side: Checkable List with '+' Connectors */}
              <div className="flex flex-col md:flex-row items-center gap-4 flex-1">
                {fbtArr.map((item, idx) => (
                  <React.Fragment key={item.prod.id}>
                    {idx > 0 && (
                      <span className="text-slate-400 text-lg font-bold shrink-0 md:rotate-0 rotate-90">+</span>
                    )}
                    
                    <div className={`flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900/60 border rounded-2xl shadow-xs transition-all w-full md:w-60 shrink-0 ${
                      fbtChecked[idx] 
                        ? "border-blue-205 bg-blue-50/10 dark:border-blue-900/40" 
                        : "border-slate-100 dark:border-slate-800 opacity-60 hover:opacity-90"
                    }`}>
                      <input
                        id={`fbt-check-${item.prod.id}`}
                        type="checkbox"
                        checked={fbtChecked[idx]}
                        onChange={() => {
                          const copy = [...fbtChecked];
                          copy[idx] = !copy[idx];
                          // Don't allow unchecking item 0 (the main product) as it is the currently viewed item
                          if (idx === 0) return; 
                          setFbtChecked(copy);
                        }}
                        disabled={idx === 0} // Locked checked for the main item
                        className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:bg-slate-950 dark:border-slate-700 cursor-pointer disabled:opacity-50"
                      />
                      <label htmlFor={`fbt-check-${item.prod.id}`} className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                        <img 
                          src={item.prod.image} 
                          alt={item.prod.name} 
                          className="h-12 w-12 object-cover border border-slate-100 dark:border-slate-850 bg-white dark:bg-slate-950 rounded-lg shrink-0" 
                        />
                        <div className="min-w-0 flex-1">
                          <span className={`block text-[9px] font-extrabold uppercase tracking-widest ${idx === 0 ? "text-indigo-500" : "text-slate-400"}`}>
                            {idx === 0 ? "Current Item" : "Companion Deal"}
                          </span>
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate mt-0.5" title={item.prod.name}>
                            {item.prod.name}
                          </h4>
                          <span className="text-xs font-bold text-slate-900 dark:text-white mt-1 block">
                            ₹{item.prod.discountPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </label>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Right Side: Total summary metrics */}
              <div className="border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 pt-5 lg:pt-0 lg:pl-6 text-center lg:text-left flex flex-col justify-center min-w-[220px]">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bundle Invoice Preview</p>
                <div className="flex items-baseline justify-center lg:justify-start gap-2 mt-2">
                  <span className="text-xs text-slate-400 line-through">₹{fbtOriginalTotal.toLocaleString("en-IN")}</span>
                  <span className="text-lg font-black text-rose-500">₹{fbtFinalTotal.toLocaleString("en-IN")}</span>
                </div>
                
                {fbtPromoText && (
                  <p className="text-[10px] text-emerald-500 font-extrabold mt-1.5 uppercase tracking-wide bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-lg w-fit mx-auto lg:mx-0">
                    {fbtPromoText}
                  </p>
                )}
                
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Selected Count: **{fbtCheckedItems.length} of {fbtArr.length} items**
                </p>

                <p className="text-[10px] text-teal-500 font-bold mt-1 uppercase tracking-wider">
                  Total Saved: ₹{fbtSavingsTotal.toLocaleString("en-IN")}
                </p>

                {fbtSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-3 p-2 bg-emerald-500 text-white rounded-xl text-[10px] font-bold text-center"
                  >
                    🎉 Checked items added to Cart!
                  </motion.div>
                ) : (
                  <button
                    onClick={handleAddFbtItemsToCart}
                    className="mt-3 w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-700 hover:from-indigo-700 hover:to-blue-800 text-white text-[11px] font-extrabold rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                  >
                    <Plus size={13} />
                    Add Checked to Cart
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Tabs section: Full details details */}
        <div className="mt-12 border-t border-slate-100 dark:border-slate-800 pt-8">
          <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto gap-1">
            {[
              { id: "description", label: "Full Description" },
              { id: "specifications", label: "Technical Specifications" },
              { id: "reviews", label: `Reviews (${reviewsList.length})` },
              { id: "faqs", label: "FAQs & Support" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTabPanel(tab.id as any)}
                className={`py-3 px-5 text-xs font-bold transition-all border-b-2 shrink-0 cursor-pointer ${
                  activeTabPanel === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-6 font-normal">
            <AnimatePresence mode="wait">
              
              {/* Description Sheet */}
              {activeTabPanel === "description" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {product.description}
                  </p>
                  
                  {product.features && product.features.length > 0 && (
                    <div className="space-y-2 pt-2">
                       <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                         <Sparkles size={13} className="text-accent" />
                         Signature Layout Features
                       </h4>
                       <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                         {product.features.map((feat, i) => (
                           <li key={i} className="text-xs text-slate-550 dark:text-slate-350 flex items-start gap-2 bg-slate-50 dark:bg-slate-950/20 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                             <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                             <span>{feat}</span>
                           </li>
                         ))}
                       </ul>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Specifications Sheet */}
              {activeTabPanel === "specifications" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="overflow-hidden border border-slate-100 dark:border-slate-800 rounded-2xl"
                >
                  <table className="w-full text-xs text-left text-slate-550 dark:text-slate-300">
                    <thead className="bg-slate-50 dark:bg-slate-950/40 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="px-6 py-3.5">Standard Technical Parameter</th>
                        <th className="px-6 py-3.5">Certified Engineering Metrics</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-805">
                      {product.specifications.map((spec, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-colors">
                          <td className="px-6 py-3 font-semibold text-slate-800 dark:text-slate-200">{spec.label}</td>
                          <td className="px-6 py-3">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}

              {/* Reviews Sheet */}
              {activeTabPanel === "reviews" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Display Review List */}
                    <div className="lg:col-span-2 space-y-4">
                      {reviewsList.length === 0 ? (
                        <p className="text-xs text-slate-500">Be the first to submit a certified review!</p>
                      ) : (
                        reviewsList.map((rev) => (
                          <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-2xl flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{rev.userName}</span>
                                <span className="text-[10px] text-slate-450">{rev.date}</span>
                              </div>
                              <div className="flex text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star key={i} size={11} fill={i < rev.rating ? "currentColor" : "none"} />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-normal">{rev.comment}</p>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1">
                              <ThumbsUp size={11} className="cursor-pointer hover:text-primary" />
                              <span>Helpful? (2 votes)</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Submit Review Card */}
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 h-fit space-y-4">
                      <h4 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-widest">
                        Submit a Review
                      </h4>
                      {reviewSubmitted ? (
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 text-emerald-500 rounded-xl text-xs space-y-1">
                          <p className="font-extrabold uppercase text-[10px]">Review Submitted!</p>
                          <p>Thank you for contributing your feedback. It has been approved instantly and appended above.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleReviewSubmission} className="space-y-3">
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Your Name</label>
                            <input
                              type="text"
                              required
                              value={newReviewAuthor}
                              onChange={(e) => setNewReviewAuthor(e.target.value)}
                              placeholder="Aniket"
                              className="w-full mt-1 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Your Rating</label>
                            <div className="flex gap-1.5">
                              {[1, 2, 3, 4, 5].map((val) => (
                                <button
                                  type="button"
                                  key={val}
                                  onClick={() => setNewReviewRating(val)}
                                  className="text-amber-500 hover:scale-110 transition-transform"
                                >
                                  <Star size={16} fill={val <= newReviewRating ? "currentColor" : "none"} />
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Review Feedback</label>
                            <textarea
                              required
                              rows={3}
                              value={newReviewBody}
                              onChange={(e) => setNewReviewBody(e.target.value)}
                              placeholder="Share details on build quality, accessories, and and daily design performance..."
                              className="w-full mt-1 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs"
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2 bg-primary hover:bg-blue-600 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Send size={11} />
                            Publish Review
                          </button>
                        </form>
                      )}
                    </div>

                  </div>
                </motion.div>
              )}

              {/* FAQs Sheet */}
              {activeTabPanel === "faqs" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {[
                    { q: "What is the certified warranty period on BenQ Store electronics?", a: "All certified monitor and projection electronics boast a standard 2-Year Direct onsite manufacturer warranty. Accessories feature a 1-year coverage." },
                    { q: "How are regional shipping transits calculated?", a: "Transactions exceeding ₹999 trigger free express cargo delivery immediately. Packing takes 1 business day, transit takes 1-3 business days depending on tier 1/2 hubs." },
                    { q: "What security measures are implemented during checkout?", a: "We protect our user transactions with premium 256-Bit SSL protection. None of your real or banking parameters are stored in absolute servers." }
                  ].map((faq, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-1">
                      <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{faq.q}</h4>
                      <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-normal">{faq.a}</p>
                    </div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Recommended Related products carousel */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 space-y-6">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white">
                Related Premium Options
              </h2>
              <p className="text-xs text-slate-500 font-medium">Auto-analyzed products matching your exact design category.</p>
            </div>
            <button 
              onClick={() => setActiveTab("shop")}
              className="text-xs font-bold text-primary hover:underline"
            >
              See all collections
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
