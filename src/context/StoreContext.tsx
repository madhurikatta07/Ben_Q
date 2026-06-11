/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Coupon, Order, UserProfile, Notification, ChatMessage, ContactMessage } from "../types";
import { INITIAL_PRODUCTS, MOCK_COUPONS } from "../data/products";

interface StoreContextType {
  products: Product[];
  categories: string[];
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  userProfile: UserProfile;
  notifications: Notification[];
  contactMessages: ContactMessage[];
  chatMessages: ChatMessage[];
  activeTab: string; // "home" | "shop" | "offers" | "new-arrivals" | "about" | "contact" | "profile" | "admin" | "cart" | "product-details"
  selectedProductId: string | null;
  darkMode: boolean;
  language: "English" | "हिन्दी" | "Español";
  isChatbotOpen: boolean;
  isChatLoading: boolean;
  productsFilter: string;
  setProductsFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Actions
  setActiveTab: (tab: string) => void;
  setSelectedProductId: (id: string | null) => void;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  applyCouponByCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  createOrder: (shippingDetails: UserProfile, paymentMethod: string) => Order | null;
  updateProfile: (profile: UserProfile) => void;
  addContactMessage: (name: string, email: string, phone: string, message: string) => void;
  markNotificationsAsRead: () => void;
  sendUserChatMessage: (text: string) => Promise<void>;
  clearChat: () => void;
  setLanguage: (lang: "English" | "हिन्दी" | "Español") => void;
  setDarkMode: (dark: boolean) => void;
  setIsChatbotOpen: (open: boolean) => void;
  
  // Admin specific actions
  addAdminProduct: (prod: Product) => void;
  updateAdminProduct: (prod: Product) => void;
  deleteAdminProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  addAdminCoupon: (coupon: Coupon) => void;
  deleteAdminCoupon: (code: string) => void;
  replyToContactMessage: (msgId: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // --- Persistent States from LocalStorage ---
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("benq_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("benq_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem("benq_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("benq_orders");
    if (saved) return JSON.parse(saved);
    
    // Seed one elegant completed order for analytics representation
    return [
      {
        id: "OR-8219",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        items: [
          {
            product: INITIAL_PRODUCTS[0], // BenQ EW3280U
            quantity: 1,
          },
        ],
        subtotal: INITIAL_PRODUCTS[0].discountPrice,
        discountAmount: 0,
        shippingFee: 0,
        tax: Math.round(INITIAL_PRODUCTS[0].discountPrice * 0.18),
        total: Math.round(INITIAL_PRODUCTS[0].discountPrice * 1.18),
        status: "Delivered",
        paymentMethod: "Credit Card",
        shippingAddress: {
          fullName: "Preeti Nair",
          email: "preeti@example.com",
          phone: "+91 9876543210",
          addressLine: "Flat 405, Skyward Towers, Sector 12",
          city: "Bengaluru",
          postalCode: "560001",
        },
        trackingSteps: [
          { title: "Order Confirmed", description: "Your order has been verified and confirmed", date: "June 08, 2026", completed: true },
          { title: "Shipped", description: "Package handed to BenQ Premium Logistics", date: "June 09, 2026", completed: true },
          { title: "Out for Delivery", description: "Courier on their way to your location", date: "June 10, 2026", completed: true },
          { title: "Delivered", description: "Handed over directly to target customer", date: "June 10, 2026", completed: true },
        ],
      },
    ];
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem("benq_coupons");
    return saved ? JSON.parse(saved) : MOCK_COUPONS;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    const saved = localStorage.getItem("benq_applied_coupon");
    return saved ? JSON.parse(saved) : null;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("benq_profile");
    return saved
      ? JSON.parse(saved)
      : {
          fullName: "Aniket Deshmukh",
          email: "aniket.deshmukh@gmail.com",
          phone: "+91 9901234567",
          addressLine: "Lane 3, Maple Heights, HSR Layout",
          city: "Bengaluru",
          postalCode: "560102",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
        };
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem("benq_notifications");
    if (saved) return JSON.parse(saved);
    return [
      { id: "n-1", title: "Welcome to BenQ Store!", description: "Explore Electronics, Fashion, Accessories, and Lifestyle with up to 50% discount launches.", time: "1 hour ago", isRead: false, type: "system" },
      { id: "n-2", title: "Flat 25% Coupon Inside", description: "Use promo code 'SUPERDEAL' on any luxury order exceeding ₹15,000.", time: "4 hours ago", isRead: false, type: "offer" },
    ];
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem("benq_contact_msgs");
    if (saved) return JSON.parse(saved);
    return [
      { id: "c-1", name: "Suresh Chandra", email: "suresh@example.com", phone: "+91 8899889988", message: "Is the ScreenBar Halo lighting safe to use with dual-edge curved workstation monitors?", date: "2026-06-09", replied: false },
    ];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("benq_chat_msgs");
    if (saved) return JSON.parse(saved);
    return [
      { id: "chat-1", sender: "bot", text: "Hello! Welcome to the premium **BenQ Store**. I am your dynamic AI shopping assistant. I can help recommend premium electronics, fashion garments, or manage active coupons and order lookup. How can I guide you today?", time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
    ];
  });

  // --- Configuration States ---
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [productsFilter, setProductsFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("benq_dark_mode");
    return saved ? saved === "true" : false;
  });

  const [language, setLanguage] = useState<"English" | "हिन्दी" | "Español">("English");
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // --- Sync storage changes ---
  useEffect(() => { localStorage.setItem("benq_products", JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem("benq_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("benq_wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("benq_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("benq_coupons", JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem("benq_applied_coupon", JSON.stringify(appliedCoupon)); }, [appliedCoupon]);
  useEffect(() => { localStorage.setItem("benq_profile", JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem("benq_notifications", JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem("benq_contact_msgs", JSON.stringify(contactMessages)); }, [contactMessages]);
  useEffect(() => { localStorage.setItem("benq_chat_msgs", JSON.stringify(chatMessages)); }, [chatMessages]);
  
  useEffect(() => {
    localStorage.setItem("benq_dark_mode", String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Active Categories
  const categories = ["Electronics", "Fashion", "Accessories", "Lifestyle"];

  // --- Core Actions Implementations ---

  const addToCart = (product: Product, quantity: number, color?: string, size?: string) => {
    setCart((prev) => {
      const matchIndex = prev.findIndex((item) => {
        return item.product.id === product.id && 
               item.selectedColor === color && 
               item.selectedSize === size;
      });

      if (matchIndex > -1) {
        const copy = [...prev];
        const newQty = copy[matchIndex].quantity + quantity;
        copy[matchIndex].quantity = Math.min(newQty, product.stock);
        return copy;
      } else {
        return [...prev, { product, quantity: Math.min(quantity, product.stock), selectedColor: color, selectedSize: size }];
      }
    });

    addNotification(
      "Cart Updated",
      `Added ${quantity}x "${product.name}" to your shopping basket.`,
      "system"
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        addNotification(
          "Wishlist Added",
          `Saved "${product.name}" into your custom wishlist file.`,
          "offer"
        );
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const applyCouponCode = (code: string) => {
    const textTarget = code.trim().toUpperCase();
    const target = coupons.find((c) => c.code === textTarget);
    if (!target) {
      return { success: false, message: "Invalid promo coupon code." };
    }

    const subtotal = cart.reduce((total, item) => total + item.product.discountPrice * item.quantity, 0);
    if (subtotal < target.minSpend) {
      return { success: false, message: `Min spend not met. Please purchase at least ₹${target.minSpend} of products.` };
    }

    setAppliedCoupon(target);
    return { success: true, message: `Promo applied: ${target.discountPercentage}% Discount registered!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const createOrder = (shippingDetails: UserProfile, paymentMethod: string) => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((acc, val) => acc + val.product.discountPrice * val.quantity, 0);
    const discountAmount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercentage / 100)) : 0;
    const shippingFee = subtotal > 999 ? 0 : 99;
    const tax = Math.round((subtotal - discountAmount) * 0.18);
    const total = subtotal - discountAmount + shippingFee + tax;

    const orderId = `OR-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString(),
      items: [...cart],
      subtotal,
      discountAmount,
      shippingFee,
      tax,
      total,
      status: "Processing",
      paymentMethod,
      shippingAddress: {
        fullName: shippingDetails.fullName,
        email: shippingDetails.email,
        phone: shippingDetails.phone,
        addressLine: shippingDetails.addressLine,
        city: shippingDetails.city,
        postalCode: shippingDetails.postalCode,
      },
      trackingSteps: [
        { title: "Order Placed", description: "Processing payment and stock verification.", date: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }), completed: true },
        { title: "Processing", description: "Warehouse allocation & premium dual packing.", date: "Expected in 1 Day", completed: false },
        { title: "Shipped", description: "Dispatched over trackable local cargo.", date: "TBD", completed: false },
        { title: "Delivered", description: "Delivery verified via direct OTP handover.", date: "TBD", completed: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    
    // Decrement stock in catalog
    setProducts((prev) =>
      prev.map((p) => {
        const inCart = cart.find((c) => c.product.id === p.id);
        if (inCart) {
          return { ...p, stock: Math.max(0, p.stock - inCart.quantity) };
        }
        return p;
      })
    );

    clearCart();

    addNotification(
      "Order Placed Successful",
      `Your BenQ Store order ${orderId} has been submitted securely. Final total amount: ₹${total.toLocaleString("en-IN")}.`,
      "order"
    );

    return newOrder;
  };

  const updateProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    addNotification("Profile Saved", "Your delivery addresses and profile metrics are synchronized.", "system");
  };

  const addContactMessage = (name: string, email: string, phone: string, message: string) => {
    const newMsg: ContactMessage = {
      id: `c-${Date.now()}`,
      name,
      email,
      phone,
      message,
      date: new Date().toISOString().split("T")[0],
      replied: false,
    };
    setContactMessages((prev) => [newMsg, ...prev]);
  };

  const addNotification = (title: string, description: string, type: Notification["type"]) => {
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title,
      description,
      time: "Just now",
      isRead: false,
      type,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  // ChatBot service using backend Express secure Gemini proxy
  const sendUserChatMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map((m) => ({ text: m.text, isUser: m.sender === "user" })),
          orders: orders,
          products: products,
        }),
      });

      if (!response.ok) {
        throw new Error("Backend chat response error.");
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.text,
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };

      setChatMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      console.error("AI Assistant contact failure: ", e);
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "I am experiencing brief technical turbulence linking with BenQ intelligence networks. Rest assured our catalog represents premium engineering! Try placing an order, or check our coupons segment.",
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const clearChat = () => {
    setChatMessages([
      { id: "chat-default", sender: "bot", text: "Hello! Welcome to the premium **BenQ Store**. I am your dynamic AI shopping assistant. How can I guide you today?", time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
    ]);
  };

  // --- Admin Controllers ---

  const addAdminProduct = (prod: Product) => {
    setProducts((prev) => [prod, ...prev]);
    addNotification("Product Created", `Successfully published "${prod.name}" to the live catalog.`, "system");
  };

  const updateAdminProduct = (prod: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === prod.id ? prod : p)));
    addNotification("Product Modified", `Updated details for "${prod.name}" successfully.`, "system");
  };

  const deleteAdminProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addNotification("Product Suspended", "Selected product removed from active user streams.", "system");
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const updatedSteps = [...o.trackingSteps];
          // Advance steps logically
          if (status === "Shipped") {
            updatedSteps[1].completed = true; // Processing complete
            updatedSteps[2].completed = true; // Shipped complete
            updatedSteps[2].date = new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric" });
          } else if (status === "Delivered") {
            updatedSteps.forEach((s) => (s.completed = true)); // All complete
            updatedSteps[3].date = new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric" });
          } else if (status === "Cancelled") {
            // Cancel operations
          }
          return { ...o, status, trackingSteps: updatedSteps };
        }
        return o;
      })
    );
    addNotification(
      "Order Managed",
      `Order ${orderId} has been updated to "${status}" state.`,
      "order"
    );
  };

  const addAdminCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
  };

  const deleteAdminCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const replyToContactMessage = (msgId: string) => {
    setContactMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, replied: true } : m))
    );
    addNotification("Inquiry Replied", "Standard email resolution message issued to inquiry.", "system");
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        cart,
        wishlist,
        orders,
        coupons,
        appliedCoupon,
        userProfile,
        notifications,
        contactMessages,
        chatMessages,
        activeTab,
        selectedProductId,
        darkMode,
        language,
        isChatbotOpen,
        isChatLoading,
        productsFilter,
        searchQuery,
        
        setActiveTab,
        setSelectedProductId,
        setProducts,
        setProductsFilter,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCouponCode,
        applyCouponByCode: applyCouponCode,
        removeCoupon,
        createOrder,
        updateProfile,
        addContactMessage,
        markNotificationsAsRead,
        sendUserChatMessage,
        clearChat,
        setLanguage,
        setDarkMode,
        setIsChatbotOpen,
        
        addAdminProduct,
        updateAdminProduct,
        deleteAdminProduct,
        updateOrderStatus,
        addAdminCoupon,
        deleteAdminCoupon,
        replyToContactMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
