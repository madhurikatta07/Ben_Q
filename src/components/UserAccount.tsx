/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  User, ClipboardList, Heart, MapPin, Bell, Settings, 
  Download, Locate, CreditCard, Check, ShieldAlert, BadgeInfo,
  Calendar, RotateCcw, Clock, Trash2, Edit3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function UserAccount() {
  const { 
    orders, 
    wishlist, 
    toggleWishlist, 
    userProfile, 
    updateProfile, 
    notifications, 
    markNotificationsAsRead,
    updateOrderStatus
  } = useStore();

  const [activeSegment, setActiveSegment] = useState<"profile" | "orders" | "wishlist" | "addresses" | "notifications" | "settings">("profile");

  // Profile forms details state
  const [profileName, setProfileName] = useState(userProfile.fullName);
  const [profileEmail, setProfileEmail] = useState(userProfile.email);
  const [profilePhone, setProfilePhone] = useState(userProfile.phone);
  const [profileAddress, setProfileAddress] = useState(userProfile.addressLine);
  const [profileCity, setProfileCity] = useState(userProfile.city);
  const [profileZip, setProfileZip] = useState(userProfile.postalCode);
  const [profileSaved, setProfileSaved] = useState(false);

  // Order detail expands state
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: profileName,
      email: profileEmail,
      phone: profilePhone,
      addressLine: profileAddress,
      city: profileCity,
      postalCode: profileZip,
      avatar: userProfile.avatar,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 4060);
  };

  // Simulated PDF invoice generator
  const triggerSimulatedInvoiceDownload = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    // Simulate downloading message
    const alertMessage = `----------------------------------------
BENQ STORE - CERTIFIED OFFICIAL INVOICE
----------------------------------------
Order ID: ${targetOrder.id}
Transaction Date: ${new Date(targetOrder.date).toLocaleDateString()}
Billed To: ${targetOrder.shippingAddress.fullName}
Address: ${targetOrder.shippingAddress.addressLine}, ${targetOrder.shippingAddress.city}

Items Purchased Summary:
${targetOrder.items.map(i => `- ${i.product.name} (QTY: ${i.quantity}) x ₹${i.product.discountPrice}`).join("\n")}

Subtotal: ₹${targetOrder.subtotal.toLocaleString()}
discount: -₹${targetOrder.discountAmount.toLocaleString()}
GST Tax (18%): ₹${targetOrder.tax.toLocaleString()}
Grand Final Total paid: ₹${targetOrder.total.toLocaleString()}
----------------------------------------
Payment Gateway Secured - THANK YOU!`;

    // Download text wrapper
    const element = document.createElement("a");
    const file = new Blob([alertMessage], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `Invoice_${targetOrder.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title Segment Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
          Consumer Command Dashboard
        </h1>
        <p className="text-xs text-slate-500 font-medium">Verify cargo statuses, manage profile values, and review notification feeds.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Core Sidebar Toggles navigation (Column 1) */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 space-y-1 h-fit shadow-sm">
          
          {/* Avatar Profile mini card */}
          <div className="flex items-center gap-3 pb-5 mb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="h-12 w-12 rounded-xl bg-primary/10 overflow-hidden border border-slate-100 flex items-center justify-center">
              <img src={userProfile.avatar} alt="User Avatar" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{userProfile.fullName}</h4>
              <p className="text-[10px] text-slate-400 truncate">{userProfile.email}</p>
            </div>
          </div>

          {[
            { id: "profile", label: "My Profile details", icon: <User size={15} /> },
            { id: "orders", label: `Purchases History (${orders.length})`, icon: <ClipboardList size={15} /> },
            { id: "wishlist", label: `Saved Wishlist (${wishlist.length})`, icon: <Heart size={15} /> },
            { id: "addresses", label: "Delivery Addresses", icon: <MapPin size={15} /> },
            { id: "notifications", label: `Notifications (${notifications.length})`, icon: <Bell size={15} /> },
            { id: "settings", label: "System Preferences", icon: <Settings size={15} /> },
          ].map((seg) => (
            <button
              key={seg.id}
              onClick={() => {
                setActiveSegment(seg.id as any);
                if (seg.id === "notifications") markNotificationsAsRead();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                activeSegment === seg.id
                  ? "bg-primary text-white shadow-xl shadow-blue-500/10"
                  : "text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              <span className="shrink-0">{seg.icon}</span>
              <span>{seg.label}</span>
            </button>
          ))}
        </div>

        {/* Selected Sheet container (Column 2-4) */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
          <AnimatePresence mode="wait">
            
            {/* PROFILE PANEL */}
            {activeSegment === "profile" && (
              <motion.div
                key="profile-sheet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider mb-1">
                    My Account Metrics & Profile
                  </h3>
                  <p className="text-xs text-slate-400">Update your default recipient information below.</p>
                </div>

                {profileSaved && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 text-emerald-500 rounded-xl text-xs flex items-center gap-2">
                    <Check size={16} />
                    <span>Your account profile coordinates have been updated and synchronized!</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Complete Recipient Name</label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Email Contact</label>
                      <input
                        type="email"
                        required
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Active Phone</label>
                      <input
                        type="text"
                        required
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Zip/Postal Code</label>
                      <input
                        type="text"
                        required
                        value={profileZip}
                        onChange={(e) => setProfileZip(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-normal">
                    <div className="sm:col-span-2">
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Street Address Line</label>
                      <input
                        type="text"
                        required
                        value={profileAddress}
                        onChange={(e) => setProfileAddress(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-450 uppercase">City Region</label>
                      <input
                        type="text"
                        required
                        value={profileCity}
                        onChange={(e) => setProfileCity(e.target.value)}
                        className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold hover:scale-103 active:scale-97 cursor-pointer transition-all shadow-lg shadow-blue-500/10"
                    >
                      Commit Account Changes
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* ORDERS HISTORY PANEL */}
            {activeSegment === "orders" && (
              <motion.div
                key="orders-sheet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-805 dark:text-white uppercase tracking-wider mb-1">
                    Purchases Log & Tracking
                  </h3>
                  <p className="text-xs text-slate-400 font-normal">Expand order tiles to check active live carrier timelines.</p>
                </div>

                {orders.length === 0 ? (
                  <div className="p-8 border border-slate-100 dark:border-slate-800 text-center rounded-2xl text-slate-400 text-xs">
                    You have not submitted any store orders yet. Select items and checkout to generate logs!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((o) => {
                      const expanded = expandedOrderId === o.id;
                      return (
                        <div
                          key={o.id}
                          className="border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/40 dark:bg-slate-905"
                        >
                          {/* Order collapsed banner summary */}
                          <div
                            onClick={() => setExpandedOrderId(expanded ? null : o.id)}
                            className="p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/40 dark:hover:bg-slate-850/20 transition-colors"
                          >
                            <div className="space-y-1">
                              <p className="text-xs font-black font-mono text-slate-850 dark:text-slate-100">{o.id}</p>
                              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                <Calendar size={11} />
                                <span>{new Date(o.date).toLocaleDateString("en-IN")}</span>
                              </div>
                            </div>

                            <div className="text-xs">
                              <p className="text-slate-400">Total Charged:</p>
                              <p className="font-bold text-slate-900 dark:text-white">₹{o.total.toLocaleString("en-IN")}</p>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className={`px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase rounded-full ${
                                o.status === "Delivered"
                                  ? "bg-emerald-50 text-emerald-500 border border-emerald-100"
                                  : o.status === "Shipped"
                                    ? "bg-indigo-50 text-indigo-500 border border-indigo-100"
                                    : "bg-amber-50 text-amber-500 border border-amber-100"
                              }`}>
                                {o.status}
                              </span>
                              <span className="text-xs text-slate-400">{expanded ? "Collapse" : "Expand tracking"}</span>
                            </div>
                          </div>

                          {/* Order expanded detailed segment */}
                          <AnimatePresence>
                            {expanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-slate-100 dark:border-slate-800 p-5 bg-white dark:bg-slate-900 space-y-6"
                              >
                                {/* Items mapping */}
                                <div className="space-y-2.5">
                                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Certified Contents</p>
                                  {o.items.map((it, i) => (
                                    <div key={i} className="flex gap-4 items-center justify-between text-xs font-normal">
                                      <div className="flex items-center gap-3 min-w-0">
                                        <img src={it.product.image} alt={it.product.name} className="h-10 w-10 object-cover bg-slate-50 border rounded-lg" />
                                        <div className="min-w-0">
                                          <h4 className="font-bold text-slate-800 dark:text-slate-205 truncate max-w-sm">{it.product.name}</h4>
                                          <p className="text-[10px] text-slate-450">{it.quantity} Unit(s) • Size: {it.selectedSize || "Standard"}</p>
                                        </div>
                                      </div>
                                      <span className="font-bold shrink-0">₹{(it.product.discountPrice * it.quantity).toLocaleString("en-IN")}</span>
                                    </div>
                                  ))}
                                </div>

                                {/* Order Tracking details */}
                                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 font-normal">
                                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Real-time Carrier Progress</p>
                                  <div className="relative pl-6 space-y-4">
                                    <div className="absolute top-1 bottom-1 left-2 w-0.5 bg-slate-100 dark:bg-slate-850" />
                                    {o.trackingSteps.map((step, sIdx) => (
                                      <div key={sIdx} className="relative text-xs">
                                        <div className={`absolute -left-[22px] top-1 h-3 w-3 rounded-full border-2 ${
                                          step.completed 
                                            ? "border-emerald-500 bg-emerald-500 shadow-sm" 
                                            : "border-slate-350 bg-white dark:bg-slate-900"
                                        }`} />
                                        <div>
                                          <p className={`font-bold flex items-center gap-1.5 ${step.completed ? "text-slate-800 dark:text-white" : "text-slate-450"}`}>
                                            <span>{step.title}</span>
                                            {step.completed && <Check size={11} className="text-emerald-500 stroke-[3]" />}
                                          </p>
                                          <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{step.description}</p>
                                          {step.date !== "TBD" && <p className="text-[9px] text-slate-450 mt-1">{step.date}</p>}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Action bar */}
                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center flex-wrap gap-4 font-normal">
                                  <div className="text-[11px] text-slate-500">
                                    <span className="font-bold">Shipping To:</span> {o.shippingAddress.fullName}, {o.shippingAddress.addressLine}, {o.shippingAddress.city}
                                  </div>
                                  <button
                                    onClick={() => triggerSimulatedInvoiceDownload(o.id)}
                                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                                  >
                                    <Download size={13} />
                                    Download Invoice PDF
                                  </button>
                                </div>

                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* MY WISHLIST COMPILATION */}
            {activeSegment === "wishlist" && (
              <motion.div
                key="wishlist-sheet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6 animate-fade"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-855 dark:text-white uppercase tracking-wider mb-1">
                    My Custom Saved Wishlist
                  </h3>
                  <p className="text-xs text-slate-400">Items you flagged for visual preference and future purchases.</p>
                </div>

                {wishlist.length === 0 ? (
                  <div className="p-8 border border-slate-100 dark:border-slate-800 text-center rounded-2xl text-slate-400 text-xs">
                    Your saved preference board is empty. Click on any product heart icons to compile ideas!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlist.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 border border-slate-150 dark:border-slate-800 rounded-2xl flex gap-3 items-center justify-between group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={p.image} alt={p.name} className="h-12 w-12 object-cover bg-slate-50 border rounded-lg" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-slate-850 dark:text-slate-100 truncate">{p.name}</h4>
                            <p className="text-[10px] text-emerald-500 font-bold mt-0.5">₹{p.price.toLocaleString("en-IN")}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleWishlist(p)}
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Erase saved"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ADRESS CONTAINER SECTOR */}
            {activeSegment === "addresses" && (
              <motion.div
                key="addresses-sheet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-855 dark:text-white uppercase tracking-wider mb-1">
                    Saved Delivery Addresses
                  </h3>
                  <p className="text-xs text-slate-400">Set primary coordinates to facilitate automated checkouts.</p>
                </div>

                <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-2xl bg-slate-50/45 dark:bg-slate-905 flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 bg-blue-100 dark:bg-blue-950/60 rounded-full flex items-center justify-center text-primary">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1 min-w-0 pb-1 font-normal">
                    <p className="text-xs font-extrabold text-slate-850 dark:text-white flex items-center gap-2">
                      <span>Primary Residence (Default)</span>
                      <span className="text-[9px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded">Active</span>
                    </p>
                    <p className="text-xs text-slate-800 dark:text-slate-300 mt-2 font-bold leading-tight">{userProfile.fullName}</p>
                    <p className="text-xs text-slate-500 mt-1">{userProfile.addressLine}, {userProfile.city} - {userProfile.postalCode}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Contact: {userProfile.phone}</p>
                  </div>
                  <button 
                    onClick={() => setActiveSegment("profile")}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                    title="Edit profile coordinates"
                  >
                    <Edit3 size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* NOTIFICATIONS FEED BAR */}
            {activeSegment === "notifications" && (
              <motion.div
                key="notifications-sheet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6 animate-fade"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-855 dark:text-white uppercase tracking-wider mb-1">
                    System Broadcast Log
                  </h3>
                  <p className="text-xs text-slate-400">Updates regarding order allocations and seasonal coupons.</p>
                </div>

                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-1 font-normal"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 dark:text-white">{n.title}</span>
                        <span className="text-[9px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-normal">{n.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PREFERENCES / SETTINGS */}
            {activeSegment === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-855 dark:text-white uppercase tracking-wider mb-1">
                    Account settings
                  </h3>
                  <p className="text-xs text-slate-400">Calibrate system-wide developer preferences.</p>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-normal">
                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-805 dark:text-slate-100">Order Security Verification</h4>
                      <p className="text-[11px] text-slate-400 mt-1">Require smart visual captcha triggers during card checkout inputs.</p>
                    </div>
                    <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-semibold font-mono">ENFORCED</span>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-805 dark:text-slate-100 animate-pulse">Core VM Synchronization</h4>
                      <p className="text-[11px] text-slate-400 mt-1">Retain active cart products when refreshing browser windows locally.</p>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-semibold font-mono">ACTIVE</span>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-805 dark:text-slate-100">Sandbox Reset Controls</h4>
                      <p className="text-[11px] text-slate-400 mt-1">Revert all delivery items, cart logs, and and coupon records back to factory status.</p>
                    </div>
                    <button
                      onClick={() => {
                        localStorage.clear();
                        window.location.reload();
                      }}
                      className="px-3 py-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-500 rounded-lg text-[10px] font-bold border border-red-200 cursor-pointer"
                    >
                      Delete Saved Cache
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
