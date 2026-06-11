/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useStore } from "../context/StoreContext";
import ProductCard from "./ProductCard";

export default function BestSellers() {
  const { products } = useStore();

  // Extract products labeled as best sellers
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50/50 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-800 transition-colors">
      
      {/* Decorative header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 text-left">
        <div>
          <span className="text-[10px] bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300 font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
            Best Selling Highlights🔥
          </span>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-905 dark:text-white mt-3">
            Beloved By Our Global Consumer base
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">Verify our fastest circulating electronics and accessory articles.</p>
        </div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

    </div>
  );
}
