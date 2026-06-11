/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useMemo } from "react";
import { useStore } from "../context/StoreContext";
import { 
  Filter, SlidersHorizontal, ArrowUpDown, Search, 
  X, HelpCircle, Check, BadgeAlert, Grid3X3, ListFilter, Star
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProductCard from "./ProductCard";

export default function ProductCatalog() {
  const { 
    products, 
    productsFilter, 
    setProductsFilter, 
    searchQuery, 
    setSearchQuery 
  } = useStore();

  // Collapsible drawer panel controls
  const [showFilters, setShowFilters] = useState(false);

  // Filter configurations states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(250000);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "priceAsc" | "priceDesc" | "ratingDesc">("default");

  // Advanced Filters State variables
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number | null>(null);

  const categories = ["All", "Electronics", "Fashion", "Accessories", "Lifestyle"];

  // Dynamically extract brand list from active catalogs
  const brands = useMemo(() => {
    const list = products.map((p) => p.brand);
    return Array.from(new Set(list));
  }, [products]);

  // Dynamically extract available colors
  const colorsList = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.colors && Array.isArray(p.colors)) {
        p.colors.forEach((c) => set.add(c));
      }
    });
    return Array.from(set).sort();
  }, [products]);

  // Dynamically extract available sizes
  const sizesList = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.sizes && Array.isArray(p.sizes)) {
        p.sizes.forEach((s) => set.add(s));
      }
    });
    return Array.from(set).sort();
  }, [products]);

  // Dynamically extract available materials
  const materialsList = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.material) set.add(p.material);
    });
    return Array.from(set).sort();
  }, [products]);

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleMaterialToggle = (material: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]
    );
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setMaxPrice(250000);
    setOnlyDiscounted(false);
    setSortBy("default");
    setProductsFilter("All");
    setSearchQuery("");
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedMaterials([]);
    setMinRating(null);
  };

  // Perform full multi-variable query cascade filtering
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category check
    if (productsFilter !== "All") {
      result = result.filter((p) => p.category === productsFilter);
    }

    // Search query match
    if (searchQuery.trim() !== "") {
      const sq = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(sq) ||
          p.brand.toLowerCase().includes(sq) ||
          p.category.toLowerCase().includes(sq) ||
          p.description.toLowerCase().includes(sq)
      );
    }

    // Selected Brands filtering
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Selected Colors filtering
    if (selectedColors.length > 0) {
      result = result.filter((p) => {
        return p.colors && p.colors.some((col) => selectedColors.includes(col));
      });
    }

    // Selected Sizes filtering
    if (selectedSizes.length > 0) {
      result = result.filter((p) => {
        return p.sizes && p.sizes.some((sz) => selectedSizes.includes(sz));
      });
    }

    // Selected Materials filtering
    if (selectedMaterials.length > 0) {
      result = result.filter((p) => p.material && selectedMaterials.includes(p.material));
    }

    // Rating Threshold filtering
    if (minRating !== null) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Max Price limit check
    result = result.filter((p) => p.discountPrice <= maxPrice);

    // Only Discounted bargain checks
    if (onlyDiscounted) {
      result = result.filter((p) => p.discountPercentage > 10);
    }

    // Sort cascade calculations
    if (sortBy === "priceAsc") {
      result.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sortBy === "priceDesc") {
      result.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (sortBy === "ratingDesc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    products, 
    productsFilter, 
    searchQuery, 
    selectedBrands, 
    selectedColors, 
    selectedSizes, 
    selectedMaterials, 
    minRating, 
    maxPrice, 
    onlyDiscounted, 
    sortBy
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Category Horizontal Filter Row */}
      <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto gap-2.5 pb-2.5 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setProductsFilter(cat)}
            className={`py-2 px-6 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
              productsFilter === cat
                ? "bg-primary text-white shadow-lg shadow-blue-500/10"
                : "bg-slate-50 dark:bg-slate-905 hover:bg-slate-100 text-slate-650 dark:text-slate-350"
            }`}
          >
            {cat} Catalogues
          </button>
        ))}
      </div>

      {/* Control Actions bar: search displays, sorting toggle buttons */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        
        {/* Real-time search bar */}
        <div className="relative w-full sm:w-80">
          <Search size={14} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our catalog details..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl text-xs dark:text-white outline-none focus:border-primary transition-all font-normal"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-900"
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 text-xs font-bold rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
              showFilters
                ? "border-primary bg-primary text-white shadow-md shadow-blue-500/10"
                : "border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-905 text-slate-650 dark:text-slate-300"
            }`}
          >
            <Filter size={13} />
            <span>Advanced Filters</span>
          </button>
          
          <div className="flex items-center gap-1.5 shrink-0">
            <ArrowUpDown size={13} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-2 pl-2 pr-4 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            >
              <option value="default">Default sorting</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="ratingDesc">Ratings: High to Low</option>
            </select>
          </div>
        </div>

      </div>

      {/* Advanced Filters Drawer Segment */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left shadow-inner">
              
              {/* Filter Column 1: Brands & Materials */}
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <ListFilter size={11} />
                    Brand Sources
                  </h4>
                  <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                    {brands.map((brand) => {
                      const active = selectedBrands.includes(brand);
                      return (
                        <label key={brand} className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-350 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleBrandToggle(brand)}
                            className="rounded border-slate-300 text-primary focus:ring-primary h-3.5 w-3.5 shrink-0 cursor-pointer"
                          />
                          <span className={active ? "font-bold text-slate-900 dark:text-white" : ""}>{brand}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    Materials
                  </h4>
                  <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                    {materialsList.map((material) => {
                      const active = selectedMaterials.includes(material);
                      return (
                        <label key={material} className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-350 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleMaterialToggle(material)}
                            className="rounded border-slate-300 text-primary focus:ring-primary h-3.5 w-3.5 shrink-0 cursor-pointer"
                          />
                          <span className={active ? "font-bold text-slate-900 dark:text-white" : ""}>{material}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Filter Column 2: Color selections */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  Colors
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {colorsList.map((color) => {
                    const active = selectedColors.includes(color);
                    return (
                      <label key={color} className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-350 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => handleColorToggle(color)}
                          className="rounded border-slate-300 text-primary focus:ring-primary h-3.5 w-3.5 shrink-0 cursor-pointer"
                        />
                        <span className={active ? "font-bold text-slate-900 dark:text-white" : ""}>{color}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Filter Column 3: Sizes List & Bargains */}
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    Sizes
                  </h4>
                  <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                    {sizesList.map((size) => {
                      const active = selectedSizes.includes(size);
                      return (
                        <label key={size} className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-350 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleSizeToggle(size)}
                            className="rounded border-slate-300 text-primary focus:ring-primary h-3.5 w-3.5 shrink-0 cursor-pointer"
                          />
                          <span className={active ? "font-bold text-slate-900 dark:text-white" : ""}>{size}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    Offers & Sales
                  </h4>
                  <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onlyDiscounted}
                      onChange={(e) => setOnlyDiscounted(e.target.checked)}
                      className="rounded border-slate-300 text-primary focus:ring-primary h-3.5 w-3.5 shrink-0 cursor-pointer"
                    />
                    <span>At least 10% OFF Bargains</span>
                  </label>
                </div>
              </div>

              {/* Filter Column 4: Price & Star Ratings thresholds */}
              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                    Ratings Range
                  </h4>
                  <div className="grid grid-cols-2 gap-1 px-0.5">
                    {[
                      { val: null, text: "All Stars" },
                      { val: 4.5, text: "4.5★ & up" },
                      { val: 4.0, text: "4.0★ & up" },
                      { val: 3.5, text: "3.5★ & up" }
                    ].map((ratingItem) => {
                      const isCurrent = minRating === ratingItem.val;
                      return (
                        <button
                          key={String(ratingItem.val)}
                          type="button"
                          onClick={() => setMinRating(ratingItem.val)}
                          className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-lg border text-center transition-all cursor-pointer ${
                            isCurrent
                              ? "bg-slate-905 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs"
                              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-205 dark:border-slate-800 hover:bg-slate-100"
                          }`}
                        >
                          {ratingItem.text}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                    Max Price Cap
                  </h4>
                  <input
                    type="range"
                    min="500"
                    max="250000"
                    step="500"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between items-baseline text-[10px] text-slate-500 font-extrabold mt-1 font-mono">
                    <span>₹500</span>
                    <span className="text-[11px] text-primary font-black">₹{maxPrice.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  onClick={handleResetFilters}
                  className="w-full py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-850 dark:text-white rounded-xl text-xs font-black transition-all cursor-pointer mt-1"
                >
                  Reset All Filters
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Catalog lists result indicators */}
      <div className="flex items-baseline justify-between text-xs text-slate-500 text-left font-bold border-b border-dashed pb-3 border-slate-200 dark:border-slate-800">
        <span>Current Catalog: <span className="uppercase text-primary font-black ml-0.5">{productsFilter}</span></span>
        <span>Found {filteredProducts.length} Premium items matches</span>
      </div>

      {/* Products Grid mapping */}
      {filteredProducts.length === 0 ? (
        /* Render beautiful search error card */
        <div className="p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-850 rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="h-12 w-12 bg-indigo-50 dark:bg-slate-850 rounded-full flex items-center justify-center text-primary mx-auto">
            <HelpCircle size={22} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-bold text-slate-805 dark:text-white">No items match your specific query parameters</h3>
            <p className="text-[11px] text-slate-450 leading-relaxed font-normal">Try adjusting the price slider max constraints or resetting brand filters back to factory default listings.</p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-primary hover:bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition-transform active:scale-95"
          >
            Restore complete list
          </button>
        </div>
      ) : (
        /* Map matching cards */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

    </div>
  );
}
