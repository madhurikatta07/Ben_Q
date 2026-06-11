/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  Trash2, Plus, Minus, ShoppingBag, ArrowRight, Ticket, 
  Sparkles, Check, X, ShieldCheck, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CheckoutModal from "./CheckoutModal";

export default function Cart() {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    appliedCoupon, 
    applyCouponByCode, 
    removeCoupon,
    setActiveTab,
    setSelectedProductId
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  // Cost calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.discountPrice * item.quantity, 0);
  const discountAmount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercentage / 100)) : 0;
  const shippingFee = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const tax = Math.round((subtotal - discountAmount) * 0.18);
  const total = subtotal - discountAmount + shippingFee + tax;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    if (couponInput.trim() === "") return;
    
    const res = applyCouponByCode(couponInput);
    if (!res.success) {
      setCouponError(res.message || "Invalid or expired promo code code. Try BENQTECH, FASHION15, or DESKNEAT!");
    } else {
      setCouponInput("");
    }
  };

  const handleBackToCatalog = () => {
    setSelectedProductId(null);
    setActiveTab("shop");
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
        <div className="h-16 w-16 bg-slate-50 dark:bg-slate-950 rounded-full flex items-center justify-center text-slate-400 mx-auto">
          <ShoppingBag size={24} />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold font-display text-slate-850 dark:text-white">Your Shopping Cart Basket is Empty</h2>
          <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto leading-relaxed">It looks like you haven't added any premium BenQ monitors, garments, or desk organizers yet.</p>
        </div>
        <button
          onClick={handleBackToCatalog}
          className="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-transform active:scale-95 shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          Explore Catalogues Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Upper header title */}
      <div className="mb-8 flex items-baseline justify-between">
        <div className="text-left">
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-905 dark:text-white">
            My Checkout Basket ({cart.length} unique items)
          </h1>
          <p className="text-xs text-slate-500 font-medium">Verify your finishes, quantities, promo code break downs below.</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-red-500 hover:underline"
        >
          Clear Cart Basket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core items table row (Grid Span 2) */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const maxStock = item.product.stock;
            return (
              <div
                key={`${item.product.id}-${item.selectedColor || ""}-${item.selectedSize || ""}`}
                className="p-4 sm:p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Details layout */}
                <div className="flex gap-4 items-center flex-1 min-w-0 text-left">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-16 w-16 object-cover bg-slate-50 border rounded-xl shrink-0"
                  />
                  <div className="min-w-0 pr-2">
                    <span className="text-[9px] font-bold tracking-widest text-[#60A5FA] uppercase">{item.product.category}</span>
                    <h3 
                      onClick={() => { setSelectedProductId(item.product.id); setActiveTab("product-details"); }}
                      className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate hover:text-primary transition-colors cursor-pointer"
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-[10px] text-slate-450 mt-1 font-medium leading-none">
                      Finish: <span className="font-semibold text-slate-600 dark:text-slate-350">{item.selectedColor || "Standard"}</span> • Size: <span className="font-semibold text-slate-600 dark:text-slate-350">{item.selectedSize || "Standard"}</span>
                    </p>
                  </div>
                </div>

                {/* Adjustments tools row */}
                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 pt-3 sm:pt-0">
                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-xs text-slate-400 block font-bold leading-none">Price per unit:</span>
                    <span className="text-xs font-black text-slate-850 dark:text-white mt-1 block">₹{item.product.discountPrice.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Quantity manager */}
                  <div className="flex items-center border border-slate-205 dark:border-slate-800 rounded-xl px-1.5 py-1 bg-slate-50/50 dark:bg-slate-950">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                      className="p-1 hover:bg-white dark:hover:bg-slate-800 rounded-md text-slate-450 cursor-pointer"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="min-w-8 text-center text-xs font-bold font-mono">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => {
                        if (item.quantity < maxStock) {
                          updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize);
                        }
                      }}
                      className="p-1 hover:bg-white dark:hover:bg-slate-800 rounded-md text-slate-450 cursor-pointer"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  {/* Remove bin */}
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Pricing aggregator breakdown (Column 1) */}
        <div className="space-y-6">
          
          {/* Coupon inputs card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-5 sm:p-6 rounded-3xl space-y-4 shadow-sm text-left">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Ticket size={14} className="text-indigo-400" />
                Promo discount Voucher
              </h3>
              <p className="text-[10px] text-slate-450 mt-1 leading-normal font-normal">Apply available promo keys (BENQTECH, FASHION15, or DESKNEAT) to activate discounts on checkout totals.</p>
            </div>

            {appliedCoupon ? (
              <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 text-emerald-600 rounded-xl text-xs flex items-center justify-between font-normal animate-fade">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-black font-mono uppercase tracking-wider">{appliedCoupon.code}</span>
                    <span className="text-[10px] text-emerald-450 block font-normal">{appliedCoupon.discountPercentage}% Discount registered!</span>
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  className="p-1 text-slate-400 hover:text-red-500"
                  title="Remove coupon discount"
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter promo coupon code"
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[10px] text-red-500 font-medium pl-1 leading-snug">{couponError}</p>
                )}
              </form>
            )}
          </div>

          {/* Aggregate cost totals receipt */}
          <div className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-5 sm:p-6 rounded-3xl space-y-5 shadow-sm text-left">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-100 dark:border-slate-800">
              Basket Billing Aggregation
            </h3>

            <div className="space-y-3.5 text-xs font-normal">
              <div className="flex justify-between">
                <span className="text-slate-450">Item Subtotal</span>
                <span className="font-bold text-slate-800 dark:text-slate-205">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-rose-500">
                  <span>Voucher Savings</span>
                  <span className="font-bold">-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-450">Shipping Fees Standard</span>
                <span className="font-bold text-slate-808 dark:text-slate-205">
                  {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">GST Tax (Aggregated 18%)</span>
                <span className="font-bold text-slate-808 dark:text-slate-205">₹{tax.toLocaleString("en-IN")}</span>
              </div>

              {shippingFee > 0 && (
                <p className="text-[9px] text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/20 p-2.5 rounded-lg border border-amber-100 leading-tight">
                  💡 Hint: Add ₹{(999 - subtotal).toLocaleString("en-IN")} more worth items to trigger FREE express package delivery!
                </p>
              )}

              <div className="border-t border-dashed border-slate-200 dark:border-slate-800 pt-3 flex justify-between items-baseline font-normal">
                <span className="font-bold text-slate-900 dark:text-white">Estimated Grand Total</span>
                <span className="text-base sm:text-lg font-black text-primary dark:text-blue-410">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-805">
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 hover:scale-103 active:scale-97 transition-all cursor-pointer shadow-lg shadow-blue-500/10"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight size={13} />
              </button>
            </div>

            <p className="text-[9px] text-slate-400 text-center leading-relaxed pt-2">
              🔒 256-Bit SSL Encrypted. Direct onsite engineering assistance warrantied on electronics range.
            </p>

          </div>

        </div>

      </div>

      {/* Floating Checkout Overlay */}
      {showCheckout && (
        <CheckoutModal onClose={() => setShowCheckout(false)} />
      )}

    </div>
  );
}
