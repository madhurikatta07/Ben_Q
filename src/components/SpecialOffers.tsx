/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { Ticket, Copy, Check, Clock, Percent, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "./ProductCard";

export default function SpecialOffers() {
  const { products, applyCouponByCode, appliedCoupon } = useStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Countdown timer calculation
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(38);
  const [seconds, setSeconds] = useState(42);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else if (minutes > 0) {
        setMinutes(minutes - 1);
        setSeconds(59);
      } else if (hours > 0) {
        setHours(hours - 1);
        setMinutes(59);
        setSeconds(59);
      } else {
        // Reset timer
        setHours(2);
        setMinutes(40);
        setSeconds(0);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [hours, minutes, seconds]);

  const coupons = [
    { code: "BENQTECH", discount: 10, category: "Electronics", desc: "10% Flat discount on premium displays & gaming projection gear." },
    { code: "FASHION15", discount: 15, category: "Fashion", desc: "15% OFF on utility Jackets, street sweaters, and woven wears." },
    { code: "DESKNEAT", discount: 12, category: "Lifestyle", desc: "12% OFF on ambient lightbars and minimalist office utilities." },
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    applyCouponByCode(code); // Proactively apply it for the best UX!
    setTimeout(() => setCopiedCode(null), 3000);
  };

  // Extract items with discount higher than 10%
  const hotDeals = products.filter((p) => p.discountPercentage > 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Title block with live countdown */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-[9px] bg-white/20 text-white font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
            Lightning Flash Deals 🔥
          </span>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black font-display tracking-tight leading-none">
            Limited Midnight Bargains Center
          </h1>
          <p className="text-xs text-orange-100 max-w-sm font-normal">Our fastest-moving electronics & lifestyle articles at certified cost minimums.</p>
        </div>

        {/* Live ticking clock */}
        <div className="flex items-center gap-3 shrink-0">
          <Clock size={20} className="text-amber-250 animate-pulse shrink-0" />
          <div className="flex items-center gap-1.5 font-mono text-center">
            {[
              { val: hours, label: "h" },
              { val: minutes, label: "m" },
              { val: seconds, label: "s" },
            ].map((cell, idx) => (
              <div key={idx} className="flex items-baseline gap-0.5">
                <div className="bg-slate-950/80 backdrop-blur-sm tracking-widest px-3.5 py-2 rounded-xl text-sm sm:text-base font-black w-14">
                  {cell.val.toString().padStart(2, "0")}
                </div>
                <span className="text-[10px] text-orange-200 uppercase font-bold">{cell.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyable vouchers grid */}
      <div className="space-y-6">
        <div className="text-left">
          <h2 className="text-lg sm:text-xl font-bold font-display text-slate-905 dark:text-white">
            Available Store Coupons & Vouchers
          </h2>
          <p className="text-xs text-slate-500 font-medium">Click coupon blocks to instantly copy and copy values directly to your active cart totals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((c) => {
            const isCopied = copiedCode === c.code;
            const isApplied = appliedCoupon?.code === c.code;
            return (
              <motion.div
                key={c.code}
                whileHover={{ y: -4 }}
                className={`border-2 rounded-2xl p-5 bg-white dark:bg-slate-900 border-dashed relative overflow-hidden text-left flex flex-col justify-between ${
                  isApplied
                    ? "border-emerald-500 bg-emerald-50/10 dark:bg-emerald-950/5"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                {/* Visual half circles to mimic a physical coupon ticket */}
                <div className="absolute top-1/2 -left-3 h-5 w-5 bg-slate-50 dark:bg-slate-950 border-r-2 border-slate-205 dark:border-slate-800 rounded-full transform -translate-y-1/2" />
                <div className="absolute top-1/2 -right-3 h-5 w-5 bg-slate-50 dark:bg-slate-950 border-l-2 border-slate-205 dark:border-slate-800 rounded-full transform -translate-y-1/2" />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] bg-blue-50 text-[#1E3A8A] dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded font-extrabold uppercase">
                      Category: {c.category}
                    </span>
                    <span className="text-xs font-black text-emerald-500 flex items-center gap-0.5">
                      <Percent size={12} />
                      {c.discount}% Discount
                    </span>
                  </div>

                  <h3 className="text-xs font-black text-slate-800 dark:text-slate-100 font-mono tracking-widest uppercase">
                    {c.code}
                  </h3>
                  <p className="text-[11px] text-slate-450 dark:text-slate-400 font-normal leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck size={11} className="text-emerald-500" />
                    Verified Live
                  </span>
                  <button
                    onClick={() => handleCopyCode(c.code)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-lg flex items-center gap-1.5 cursor-pointer hover:scale-103 active:scale-97 transition-all ${
                      isApplied
                        ? "bg-emerald-550 text-white shadow-sm"
                        : isCopied
                          ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
                          : "bg-primary text-white hover:bg-blue-600 shadow-md shadow-blue-500/10"
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Sparkles size={11} />
                        <span>Applied!</span>
                      </>
                    ) : isCopied ? (
                      <>
                        <Check size={11} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>Activate</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bargains listings */}
      <div className="space-y-6">
        <div className="text-left">
          <h2 className="text-lg sm:text-xl font-bold font-display text-slate-905 dark:text-white">
            Active High-Discount Catalogs
          </h2>
          <p className="text-xs text-slate-500 font-medium">Bargains and premium deals offering substantial visual savings.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotDeals.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>

    </div>
  );
}
