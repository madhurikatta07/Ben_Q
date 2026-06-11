/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  TrendingUp, Users, ShoppingBag, ShieldAlert, Edit2, 
  Plus, Minus, RefreshCcw, Save, Trash, BarChart3,
  Percent, CircleAlert, Sparkles, AlertTriangle, ShieldCheck
} from "lucide-react";
import { motion } from "motion/react";

export default function AdminDashboard() {
  const { products, orders, setProductsList } = useStore();
  const [successMsg, setSuccessMsg] = useState("");

  // Calculate stats
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const totalItemsSold = orders.reduce((sum, order) => {
    return sum + order.items.reduce((acc, it) => acc + it.quantity, 0);
  }, 0);

  // Critical stock levels (< 5)
  const lowStockItems = products.filter((p) => p.stock < 5);

  const handleStockAdjust = (productId: string, delta: number) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        const nextStock = Math.max(0, p.stock + delta);
        return { ...p, stock: nextStock };
      }
      return p;
    });
    setProductsList(updated);
    setSuccessMsg("Catalog updated successfully!");
    setTimeout(() => {
      setSuccessMsg("");
    }, 3000);
  };

  const handleResetCatalog = () => {
    if (confirm("Revert stock limits back to factory defaults?")) {
      localStorage.removeItem("benq_store_products_list");
      window.location.reload();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Admin Title banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-905 dark:text-white flex items-center gap-2">
            <ShieldCheck size={28} className="text-primary animate-pulse" />
            <span>Store Command Panel (Admin)</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">Real-time business telemetry metrics and live stock calibration dashboards.</p>
        </div>
        <button
          onClick={handleResetCatalog}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-center"
        >
          <RefreshCcw size={13} />
          Reset Inventory Defaults
        </button>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 text-emerald-500 rounded-xl text-xs flex items-center gap-2 font-semibold">
          <Sparkles size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* KPI stats section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Consolidated Revenue", val: `₹${totalSales.toLocaleString("en-IN")}`, desc: "From completed checkouts", icon: <TrendingUp className="text-emerald-500" /> },
          { title: "Processed Orders", val: orders.length, desc: "Active mock purchases", icon: <ShoppingBag className="text-blue-500" /> },
          { title: "Items Shipped", val: totalItemsSold, desc: "Direct consumer count", icon: <Users className="text-indigo-500" /> },
          { title: "Inventory Shortfalls", val: lowStockItems.length, desc: "Items with stock < 5", icon: <ShieldAlert className={lowStockItems.length > 0 ? "text-amber-500" : "text-slate-400"} /> }
        ].map((kpi, idx) => (
          <div key={idx} className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">{kpi.title}</span>
              <span className="text-base sm:text-xl font-black text-slate-900 dark:text-white block">{kpi.val}</span>
              <span className="text-[10px] text-slate-450 mt-0.5 block">{kpi.desc}</span>
            </div>
            <div className="h-10 w-10 bg-slate-50 dark:bg-slate-950 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 dark:border-slate-850">
              {kpi.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Core administration body columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Table Panel: Product list (Column Span 2) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-6 rounded-3xl space-y-6 shadow-sm">
          <div>
            <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider mb-1">
              Live Product Stock Manager
            </h3>
            <p className="text-xs text-slate-400 font-normal">Adjust stock levels directly below to test purchase warning states and and dynamic catalog restrictions.</p>
          </div>

          <div className="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-2xl font-normal">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950/40 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-5 py-4">Article</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4 text-center">In Stock</th>
                  <th className="px-5 py-4 text-center">Adjust Stocks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-805 text-slate-600 dark:text-slate-350">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/10 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex gap-3 items-center">
                        <img src={p.image} alt="Thumb" className="h-9 w-9 object-cover rounded bg-slate-50 border shrink-0" />
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-800 dark:text-slate-100 truncate max-w-xs">{p.name}</h4>
                          <p className="text-[10px] text-slate-450 font-mono">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 uppercase tracking-wide text-[10px] font-bold text-blue-550 dark:text-blue-300">
                      {p.category}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.stock === 0
                          ? "bg-red-50 text-red-500 dark:bg-red-950/20"
                          : p.stock < 5
                            ? "bg-amber-50 text-amber-500 dark:bg-amber-950/20"
                            : "bg-emerald-50 text-emerald-500 dark:bg-emerald-955/15"
                      }`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-1.5 font-normal">
                        <button
                          onClick={() => handleStockAdjust(p.id, -1)}
                          className="h-7 w-7 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-650 cursor-pointer text-xs"
                          title="Reduce Stock"
                        >
                          <Minus size={11} />
                        </button>
                        <button
                          onClick={() => handleStockAdjust(p.id, 5)}
                          className="h-7 w-7 rounded-sm hover:bg-slate-100 dark:hover:bg-slate-800 border bg-white dark:bg-slate-900 border-slate-150 dark:border-slate-800 flex items-center justify-center text-slate-650 cursor-pointer text-xs font-bold font-mono"
                          title="Increment +5 units"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => handleStockAdjust(p.id, 1)}
                          className="h-7 w-7 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-650 cursor-pointer text-xs"
                          title="Add Stock unit"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column diagnostics and telemetry alerts (Column 1) */}
        <div className="space-y-6">
          
          {/* Critical Replenishment card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-6 rounded-3xl space-y-4 shadow-sm">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <AlertTriangle size={15} className="text-amber-500" />
                Critical Replenishments
              </h3>
              <p className="text-[11px] text-slate-450 mt-1">Stock item counts that are fall below safe operational baselines.</p>
            </div>

            {lowStockItems.length === 0 ? (
              <p className="text-xs text-emerald-500 font-semibold flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 p-3 rounded-xl border border-emerald-100">
                <ShieldCheck size={14} />
                All inventory channels stable!
              </p>
            ) : (
              <div className="space-y-3 font-normal max-h-56 overflow-y-auto pr-1">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="p-3 bg-red-50/50 dark:bg-red-950/10 border border-red-100 dark:border-red-900/10 rounded-xl flex gap-3 items-center justify-between text-xs">
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.name}</h4>
                      <p className="text-[10px] text-red-500 font-extrabold uppercase mt-0.5 tracking-wide">
                        {item.stock === 0 ? "Out of Stock!" : `Under deficit: ${item.stock} left`}
                      </p>
                    </div>
                    <button
                      onClick={() => handleStockAdjust(item.id, 10)}
                      className="px-2.5 py-1.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[10px] font-black rounded-lg transition-transform active:scale-95 cursor-pointer shrink-0 uppercase tracking-wide"
                    >
                      Fill +10
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sandbox diagnostics stats box */}
          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-105 dark:border-slate-800 p-6 rounded-3xl space-y-3.5 shadow-sm text-xs text-slate-550 dark:text-slate-400">
            <div>
              <h4 className="font-extrabold text-slate-800 dark:text-white font-display">Sandbox Diagnostics</h4>
              <p className="text-[10px] text-slate-400">Configuration and container environment telemetry values.</p>
            </div>
            <div className="space-y-2 font-mono text-[10px] text-slate-450 dark:text-slate-550 leading-relaxed bg-white dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850">
              <p>Platform: <span className="text-primary font-bold">Cloud Run Sandbox</span></p>
              <p>Environment: <span className="text-primary font-bold">Vite 6 Server</span></p>
              <p>Database: <span className="text-indigo-500 font-bold">LocalStorage Cache</span></p>
              <p>Hacking Checkports: <span className="text-secondary dark:text-slate-300">Simulated 256-Bit</span></p>
              <p>Live Orders Ingress: <span className="text-emerald-500 font-bold">{orders.length} orders</span></p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
