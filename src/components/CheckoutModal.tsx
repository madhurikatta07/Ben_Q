/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  X, Check, CreditCard, Landmark, Truck, Wallet, CheckCircle, 
  MapPin, ClipboardCheck, QrCode, ClipboardList
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Order } from "../types";

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { cart, appliedCoupon, userProfile, createOrder, updateProfile } = useStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Address form states
  const [fullName, setFullName] = useState(userProfile.fullName || "");
  const [email, setEmail] = useState(userProfile.email || "");
  const [phone, setPhone] = useState(userProfile.phone || "");
  const [addressLine, setAddressLine] = useState(userProfile.addressLine || "");
  const [city, setCity] = useState(userProfile.city || "");
  const [postalCode, setPostalCode] = useState(userProfile.postalCode || "");

  // Delivery methods
  const [deliveryMethod, setDeliveryMethod] = useState("standard"); // "standard" | "priority"

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState("Credit Card"); // "UPI" | "Credit Card" | "Debit Card" | "Net Banking" | "Cash on Delivery" | "Wallet"

  // Final confirmation
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  // Cost calculators
  const subtotal = cart.reduce((acc, item) => acc + item.product.discountPrice * item.quantity, 0);
  const discountAmount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercentage / 100)) : 0;
  const shippingFee = subtotal > 999 ? 0 : 99;
  const tax = Math.round((subtotal - discountAmount) * 0.18);
  const total = subtotal - discountAmount + shippingFee + tax;

  const handleSubmitStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !addressLine || !city || !postalCode) return;
    
    // Sync profile values
    updateProfile({
      fullName,
      email,
      phone,
      addressLine,
      city,
      postalCode,
      avatar: userProfile.avatar,
    });
    setStep(2);
  };

  const handlePlaceOrder = () => {
    const freshProfile = {
      fullName,
      email,
      phone,
      addressLine,
      city,
      postalCode,
      avatar: userProfile.avatar,
    };
    
    const order = createOrder(freshProfile, paymentMethod);
    if (order) {
      setPlacedOrder(order);
      setStep(4);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden max-w-4xl w-full border border-slate-100 dark:border-slate-800 shadow-2xl relative my-8"
      >
        {/* Dismiss trigger */}
        {step !== 4 && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3">
          
          {/* Steps + Form Content (Grid Span 2) */}
          <div className="lg:col-span-2 p-6 sm:p-8 border-r border-slate-100 dark:border-slate-800">
            
            {/* Horizontal Steps timeline indicator */}
            <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
              {[
                { label: "Address", num: 1, icon: <MapPin size={12} /> },
                { label: "Delivery", num: 2, icon: <Truck size={12} /> },
                { label: "Billing", num: 3, icon: <CreditCard size={12} /> },
                { label: "Confirm", num: 4, icon: <ClipboardCheck size={12} /> },
              ].map((s) => (
                <div key={s.num} className="flex flex-col items-center flex-1 relative">
                  {/* Connect Line */}
                  {s.num > 1 && (
                    <div className={`absolute top-4 -left-1/2 right-1/2 h-0.5 z-0 ${step >= s.num ? "bg-primary" : "bg-slate-200 dark:bg-slate-800"}`} />
                  )}
                  
                  {/* Circle */}
                  <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center font-display text-xs font-bold relative z-10 transition-all ${
                    step === s.num
                      ? "border-primary bg-primary text-white scale-110 shadow-lg shadow-blue-500/20"
                      : step > s.num
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-905 text-slate-500"
                  }`}>
                    {step > s.num ? <Check size={14} className="stroke-[3]" /> : s.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 mt-1 uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Core Form Bodies */}
            <AnimatePresence mode="wait">
              
              {/* Step 1: Shipping Address Form */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                >
                  <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-widest mb-4">
                    1. Shipping Details Address
                  </h3>
                  <form onSubmit={handleSubmitStep1} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-450 uppercase">Full Legal Name</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your complete name"
                          className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-450 uppercase">Email Address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="aniket@example.com"
                          className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-450 uppercase">Active Phone Contact</label>
                        <input
                          type="text"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 9901234567"
                          className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-450 uppercase">Postal Pincode</label>
                        <input
                          type="text"
                          required
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="560102"
                          className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Street Address</label>
                      <input
                        type="text"
                        required
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        placeholder="House no, Building name, sector..."
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">City Region</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>

                    <div className="pt-4 mt-2">
                      <button
                        type="submit"
                        className="w-full py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all hover:scale-103 active:scale-97 cursor-pointer shadow-lg shadow-blue-500/10"
                      >
                        Continue to Delivery Speeds
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 2: Delivery Speed Toggles */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-widest mb-4">
                    2. Delivery Speeds & Method
                  </h3>

                  <div className="space-y-4">
                    {[
                      { id: "standard", title: "Premium Standard Cargo 🚚", desc: "Arrives in 2-4 business days. Insured package dispatch.", cost: "FREE" },
                      { id: "priority", title: "Apex Air Overnight Delivery ✈️", desc: "Next business day delivery guaranteed. Handled with priority status.", cost: "₹199" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setDeliveryMethod(m.id)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                          deliveryMethod === m.id
                            ? "border-primary bg-blue-50/40 dark:bg-blue-950/20"
                            : "border-slate-150 dark:border-slate-800 hover:border-slate-350 bg-white"
                        }`}
                      >
                        <div>
                          <h4 className="text-xs font-bold text-slate-805 dark:text-white">{m.title}</h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-1 leading-relaxed">{m.desc}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-slate-850 dark:text-white uppercase tracking-wide">{m.cost}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all hover:scale-103 active:scale-97 cursor-pointer shadow-lg shadow-blue-500/15"
                    >
                      Continue to Payment Methods
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment Options selection */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-widest mb-4">
                    3. Secure Billing Options
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "UPI", icon: <QrCode size={18} /> },
                      { name: "Credit Card", icon: <CreditCard size={18} /> },
                      { name: "Debit Card", icon: <CreditCard size={18} /> },
                      { name: "Net Banking", icon: <Landmark size={18} /> },
                      { name: "Cash on Delivery", icon: <Truck size={18} /> },
                      { name: "Wallet", icon: <Wallet size={18} /> },
                    ].map((p) => (
                      <button
                        key={p.name}
                        onClick={() => setPaymentMethod(p.name)}
                        className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 cursor-pointer ${
                          paymentMethod === p.name
                            ? "border-primary bg-blue-50/40 dark:bg-blue-350/10 text-primary dark:text-blue-300"
                            : "border-slate-200 dark:border-slate-800 hover:border-slate-300 font-normal bg-white dark:bg-slate-905"
                        }`}
                      >
                        <span className="shrink-0">{p.icon}</span>
                        <span className="text-xs font-bold text-left">{p.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Smart UI response detailing based on UPI configuration */}
                  {paymentMethod === "UPI" && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-2xl flex flex-col items-center text-center space-y-3">
                      <QrCode size={38} className="text-slate-600 dark:text-slate-300" />
                      <div>
                        <h4 className="text-xs font-black text-slate-850 dark:text-white">Simulated UPI Link Enabled</h4>
                        <p className="text-[10px] text-slate-450 mt-0.5">Simply click order trigger to verify transaction simulation without genuine payments.</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center gap-4">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl text-xs font-black transition-all hover:scale-103 active:scale-97 cursor-pointer shadow-lg shadow-emerald-500/10"
                    >
                      Submit Secure Order ₹{total.toLocaleString("en-IN")}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Final Confirmation */}
              {step === 4 && placedOrder && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-6"
                >
                  <div className="mx-auto h-16 w-16 bg-emerald-50 dark:bg-emerald-950/60 rounded-full flex items-center justify-center">
                    <CheckCircle className="text-emerald-500 shrink-0 stroke-[2.5]" size={36} />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-display text-slate-855 dark:text-white">
                      Order Placed Successfully!
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                      Thank you for choosing BenQ Store. Your order ID is <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{placedOrder.id}</span>
                    </p>
                  </div>

                  {/* Estimation summary card */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl max-w-sm mx-auto space-y-2 text-left">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-750">
                      <Truck size={15} className="text-indigo-500" />
                      <span>Estimated Doorstep Delivery</span>
                    </div>
                    <p className="text-sm font-black text-indigo-600 pl-6">
                      June {new Date().getDate() + (deliveryMethod === "priority" ? 1 : 3)}, 2026
                    </p>
                    <p className="text-[10px] pl-6 text-slate-400">Insured standard carrier dispatch with real-time OTP tracking codes.</p>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={onClose}
                      className="px-8 py-3 bg-slate-900 border border-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-md"
                    >
                      Continue Shopping Catalogue
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Checkout pricing Summary Column */}
          <div className="bg-slate-50 dark:bg-slate-950 p-6 sm:p-8 flex flex-col justify-between rounded-b-3xl lg:rounded-b-none lg:rounded-r-3xl">
            <div className="space-y-6">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <ClipboardList size={13} />
                Order Summary
              </h3>

              {placedOrder ? (
                /* Post Placed Summary listing */
                <div className="space-y-3">
                  <div className="text-xs dark:text-white capitalize">
                    <p className="text-slate-400">Carrier Target:</p>
                    <p className="font-bold">{fullName}</p>
                    <p className="font-medium text-[11px] text-slate-500 truncate">{addressLine}, {city}</p>
                  </div>
                  <div className="text-xs pt-2 border-t dark:text-white">
                    <p className="text-slate-400">Payment Gateway:</p>
                    <p className="font-bold font-mono">{placedOrder.paymentMethod}</p>
                  </div>
                </div>
              ) : (
                /* Active Cart Contents list */
                <div className="space-y-3 max-h-56 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3 text-xs justify-between group">
                      <img src={item.product.image} alt={item.product.name} className="h-10 w-10 object-cover rounded bg-white border shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-800 dark:text-slate-205 truncate">{item.product.name}</h4>
                        <p className="text-[10px] text-slate-450">{item.quantity}x • {item.selectedSize || "Standard"}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold">₹{(item.product.discountPrice * item.quantity).toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Price calculations details sheet */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Cart Subtotal</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-rose-500">
                    <span>Coupon Savings</span>
                    <span className="font-bold">-₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Delivery Speed</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {deliveryMethod === "priority" ? "₹199" : "FREE"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">GST (Simulated 18%)</span>
                  <span className="font-bold text-slate-805 dark:text-slate-205">₹{tax.toLocaleString("en-IN")}</span>
                </div>
                <div className="border-t border-dashed border-slate-200 dark:border-slate-800 pt-3 flex justify-between items-baseline">
                  <span className="font-bold text-slate-900 dark:text-white">Estimated Final Total</span>
                  <span className="text-base sm:text-lg font-black text-primary dark:text-blue-400">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 text-[9px] text-slate-400 border-t border-slate-200 dark:border-slate-800 mt-4 leading-relaxed text-center font-medium">
              BenQ billing systems encrypt transaction streams with premium bank-grade certified algorithms.
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
