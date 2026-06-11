/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useStore, StoreProvider } from "./context/StoreContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import FeaturedCategories from "./components/FeaturedCategories";
import BestSellers from "./components/BestSellers";
import ProductCatalog from "./components/ProductCatalog";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import UserAccount from "./components/UserAccount";
import SpecialOffers from "./components/SpecialOffers";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import AdminDashboard from "./components/AdminDashboard";
import AIChatbot from "./components/AIChatbot";

function AppContent() {
  const { activeTab, theme } = useStore();

  // Route selector matching active states
  const renderActiveView = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="space-y-4">
            <HeroSection />
            <FeaturedCategories />
            <BestSellers />
          </div>
        );
      case "shop":
        return <ProductCatalog />;
      case "product-details":
        return <ProductDetails />;
      case "cart":
        return <Cart />;
      case "profile":
        return <UserAccount />;
      case "offers":
        return <SpecialOffers />;
      case "about":
        return <AboutUs />;
      case "contact":
        return <ContactUs />;
      case "admin":
        return <AdminDashboard />;
      default:
        return (
          <div className="space-y-4">
            <HeroSection />
            <FeaturedCategories />
            <BestSellers />
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      theme === "dark" 
        ? "bg-slate-950 text-slate-100 dark" 
        : "bg-slate-50 text-slate-900"
    }`}>
      {/* Sticky Primary Header */}
      <Header />

      {/* Primary Contents Frame */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* Flotation AI Assistants */}
      <AIChatbot />

      {/* Structured Site Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
