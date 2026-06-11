/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { INITIAL_PRODUCTS } from "./src/data/products";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize the GoogleGenAI instance safely on the server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("GoogleGenAI initialized successfully on the server.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined or is placeholder. The AI Assistant will fall back to smart simulated responses.");
}

// API Route: AI Chatbot Assistant
app.post("/api/chat", async (req: Request, res: Response) => {
  const { messages, orders, products } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages payload." });
  }

  const lastMessage = messages[messages.length - 1]?.text || "";
  const lowerMsg = lastMessage.toLowerCase();

  // Dynamically format catalog summaries
  const liveProducts = products && Array.isArray(products) && products.length > 0 ? products : INITIAL_PRODUCTS;
  const productCatalogSummary = liveProducts.map((p: any) => {
    return `- ID: ${p.id}, Name: ${p.name}, Category: ${p.category}, Brand: ${p.brand}, Price: ₹${p.discountPrice} (Original: ₹${p.price}), Colors: ${p.colors?.join(", ") || "N/A"}, Sizes: ${p.sizes?.join(", ") || "N/A"}, Material: ${p.material || "N/A"}, Short Description: ${p.shortDescription}`;
  }).join("\n");

  // Dynamically format active user orders
  let liveOrdersSummary = "No active orders associated with this user profile yet.";
  if (orders && Array.isArray(orders) && orders.length > 0) {
    liveOrdersSummary = orders.map((o: any) => {
      const itemDetails = o.items?.map((it: any) => `${it.quantity}x ${it.product?.name}`).join(", ") || "N/A";
      return `- OrderID: ${o.id}, PlacedOn: ${o.date?.split("T")[0]}, UnderName: ${o.shippingAddress?.fullName}, ShipCity: ${o.shippingAddress?.city}, TotalPaid: ₹${o.total}, Status: "${o.status}", ItemsBought: [${itemDetails}]`;
    }).join("\n");
  }

  // Multi-domain dynamic FAQs training context
  const systemInstruction = `You are the highly professional, helpful, and elegant AI Customer Support & Shopping Assistant for the "BenQ Store".
We are a premium E-Commerce shop selling Electronics, Fashion apparel, Accessories, and Lifestyle products.

Here is our live, real-time products catalog check:
${productCatalogSummary}

Here is the current customer's purchase history and active order tracking files:
${liveOrdersSummary}

CRITICAL OPERATIONAL PROCEDURES:
1. CUSTOMER ORDER LOOKUP:
- If the customer inquires about their order state/status ("status of my order", "where is order OR-8219"), scan the provided order logs immediately.
- Quote the specific order ID, items list, total value, purchase date, and exact tracking status: Processing, Shipped, Delivered, or Cancelled.
- Explain what that status means (e.g. Processing: packed safely in warehouse; Shipped: handed over to premium air cargo; Delivered: safely handed over via direct OTP).
- If they do not have any orders, politely explain how they can place one to get a trackable ID.

2. DOMAIN-SPECIFIC EXPERT KNOWLEDGE (Answering FAQs):
   - **Electronics (Monitors, Smart Projectors, Screenbar Desk Light)**:
     - *Eye-Care & Optics*: BenQ EW3280U monitor incorporates patented "Brightness Intelligence Plus", seamlessly scaling screen color temperatures and preventing optical fatigue and blue-light strain during nocturnal work. Our ScreenBar Halo has an asymmetrical optical design projecting balanced light exclusively onto the desk space, preventing monitor screen glare entirely.
     - *Warranties*: Monitors and projectors feature a comprehensive 2-Year Direct Onsite manufacturer warranty. Smart workspace accessories (dials, monitor brackets) are protected by a 1-year coverage.
     - *Projectors*: The GV30 projector features high-density 2.1 channel treVolo Bluetooth speakers with punchy bass, preloaded Google-certified Android TV, and a dynamic magnetic cradle supporting up to 135° projections onto ceilings or screens.
   - **Fashion / Sizing / Care**:
     - *Materials*: Premium Linen Shirt is woven from 100% pure premium European Flax Linen. Tech Bomber Jacket is crafted of 100% advanced waterproof/windproof polyester membrane (10,000mm hydrostatic core rating). Athletic Sneakers showcase our bouncy nitrogen-infused Aerolight padding.
     - *Sizing guide*: Clothing articles (Linen Shirt, techwear bomber jacket) are available in standard S, M, L, and XL sizes.
     - *Washing / Clean Care*: Linen shirts are hand-wash cold; item should be ironed when damp. Waterproof tech jackets can be cold-sponge wiped. For athletic sneakers, wash the memory foam orthotic insoles by hand only.
   - **Lifestyle Items**:
     - *Humidifiers*: Serene Mist humidifier runs on ultra-quiet 2.4MHz ultrasonic frequencies (<24dB whisper silent). Remind the user to put exactly 3 to 5 drops of organic natural essential oil inside the 500ml reservoir. Built-in smart heat/waterless sensors will shut down the device safely.
     - *ThermaKup smart bottle*: Made of medical 316 dual-insulated biosafe steel. Real-time temperature LCD sensor in the cap is built with an eco-battery designed to survive over 50,050 clicks—no chargers necessary!
     - *Orthopedic Pillow*: Ergonomic memory foam cervical core cannot be washed; the soft velvet cotton zipper cover is machine-safe.

3. ACTIVE COUPON OFFERS:
- Recommend users combine their shopping carts to trigger our active promo codes:
  - "BENQNEW": 15% OFF for orders above ₹999.
  - "FESTIVAL500": Flat 10% OFF on premium selection above ₹3,999.
  - "SUPERDEAL": Flat 25% OFF on bulk purchases above ₹15,000.

4. LOGISTICS AND SHIPMENTS:
- We offer FREE STANDARD SHIPPING India-wide on orders above ₹999. Under ₹999, we charge a flat fee of ₹99. Delivery took between 2-4 business days.
- Returns are accepted hassle-free within 14 days of receipt. Drop a contact inquiry and our logistic partners will schedule a direct doorstep pickup. Refund counts are processed back to source within 3 business days of visual confirmation.

Generate responses in elegant, clean markdown format with bullet points and bold headers. Keep answers clear, human-like, brief, and highly reassuring. Avoid robotic or dry jargon.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: lastMessage,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I apologize, our custom AI systems are calibrating. How can I assist you with your BenQ purchase today?";
      return res.json({ text: replyText });
    } catch (apiError: any) {
      console.error("Gemini API call failed, reverting to high-fidelity fallback:", apiError);
      // Fallback is handled next
    }
  }

  // ----------------- HIGH-FIDELITY INTELLIGENT ROUTING FALLBACKS -----------------
  let fallbackReply = "Hello! Welcome to the premium **BenQ Store**. I am your dynamic AI shopping assistant. How can I guide you today? Ask me about monitors, clothing, active orders, coupons, or sizing charts!";

  // 1. Order Status Tracking Lookups
  let matchedOrder: any = null;
  if (orders && Array.isArray(orders)) {
    for (const o of orders) {
      if (lowerMsg.includes(o.id.toLowerCase())) {
        matchedOrder = o;
        break;
      }
    }
  }

  if (matchedOrder) {
    const itemsStr = matchedOrder.items?.map((it: any) => `${it.quantity}x ${it.product?.name}`).join(", ") || "N/A";
    fallbackReply = `### 📦 Order Status: ${matchedOrder.id}
I have searched our secure shipment files and located your order! Here is your tracking report:

- **Current Status**: \`${matchedOrder.status}\`
- **Total Invoice**: ₹${matchedOrder.total?.toLocaleString("en-IN")}
- **Purchased Items**: ${itemsStr}
- **Placed On**: ${matchedOrder.date?.split("T")[0]}
- **Shipment Address**: ${matchedOrder.shippingAddress?.fullName}, ${matchedOrder.shippingAddress?.addressLine}, ${matchedOrder.shippingAddress?.city} (${matchedOrder.shippingAddress?.postalCode})

**Delivery Status Breakdown:**
${matchedOrder.status === "Processing" ? "👉 **In Warehouse**: Our fulfillment specialists are dual-packing your items. Shipping courier dispatch and OTP tracking links are expected in the next few hours!" : ""}
${matchedOrder.status === "Shipped" ? "✈️ **In Transit**: Handed over to BenQ Cargo Express. Your order is flying to your target city and is expected to deliver to your doorstep in 1-2 business days!" : ""}
${matchedOrder.status === "Delivered" ? "✅ **Delivered Successfully**: Handed over directly to your doorstep. We hope you are delighted with your premium BenQ engineering! Let me know if you need assistance with returns." : ""}
${matchedOrder.status === "Cancelled" ? "❌ **Cancelled**: This order has been cancelled and refunds have been returned to source." : ""}
`;
  } else if (lowerMsg.includes("order") || lowerMsg.includes("track") || lowerMsg.includes("status")) {
    if (orders && Array.isArray(orders) && orders.length > 0) {
      const recentOrder = orders[0];
      const itemsStr = recentOrder.items?.map((it: any) => `${it.quantity}x ${it.product?.name}`).join(", ") || "N/A";
      fallbackReply = `### 🛍️ Your Recent Order Status
I found an active purchase under your profile. Let me check its live tracking status:

- **Order Reference**: **${recentOrder.id}**
- **Date Placed**: ${recentOrder.date?.split("T")[0]}
- **Current Status**: \`${recentOrder.status}\` 
- **Invoice Total**: ₹${recentOrder.total?.toLocaleString("en-IN")}
- **Items**: ${itemsStr}

To track this or a different package, please specify the Order ID (e.g., *${recentOrder.id}*), or view live tracking details under your personal **User Account Dashboard** by clicking your avatar in the header!`;
    } else {
      fallbackReply = "You don't have any active orders recorded under your profile. Place a premium order on our catalog and you can track its progress immediately right here!";
    }
  }
  // 2. Recommendations & Inquiries
  else if (lowerMsg.includes("recommend") || lowerMsg.includes("suggest") || lowerMsg.includes("inquiry") || lowerMsg.includes("looking for")) {
    const isEle = lowerMsg.includes("monitor") || lowerMsg.includes("projector") || lowerMsg.includes("light") || lowerMsg.includes("electronic") || lowerMsg.includes("screenbar");
    const isFas = lowerMsg.includes("jacket") || lowerMsg.includes("shirt") || lowerMsg.includes("sneaker") || lowerMsg.includes("shoes") || lowerMsg.includes("fashion") || lowerMsg.includes("apparel");
    const isAcc = lowerMsg.includes("watch") || lowerMsg.includes("pack") || lowerMsg.includes("bag") || lowerMsg.includes("glass") || lowerMsg.includes("shades");
    const isLif = lowerMsg.includes("mist") || lowerMsg.includes("humidifier") || lowerMsg.includes("diffuser") || lowerMsg.includes("bottle") || lowerMsg.includes("flask") || lowerMsg.includes("pillow");

    let cat = "Electronics";
    if (isFas) cat = "Fashion";
    else if (isAcc) cat = "Accessories";
    else if (isLif) cat = "Lifestyle";

    const recommended = liveProducts.find((p: any) => p.category === cat) || liveProducts[0];
    fallbackReply = `### 🌟 Recommended For You: ${recommended.name}
Based on your shopping triggers, I highlight this top-notch item:

- **Category**: ${recommended.category} (${recommended.brand})
- **Exclusive Price**: **₹${recommended.discountPrice?.toLocaleString("en-IN")}** (Save ${recommended.discountPercentage}% off ₹${recommended.price?.toLocaleString("en-IN")})
- **Attributes**: Crafted with high-end **${recommended.material || "premium materials"}**. Offered in standard variants like: *${recommended.colors?.join(", ") || "Standard shades"}*.
- **Features**: ${recommended.shortDescription}

Would you like to explore this item? Simply type "Active promo coupons" to check for direct checkout discounts!`;
  }
  // 3. Coupons FAQs
  else if (lowerMsg.includes("discount") || lowerMsg.includes("coupon") || lowerMsg.includes("offer") || lowerMsg.includes("promo")) {
    fallbackReply = `### 🏷️ BenQ Promo Coupons
Take advantage of our active coupon models to lower checkout values:

1. **BENQNEW** — **15% OFF** for first-time shoppers on orders above ₹999.
2. **FESTIVAL500** — **Flat 10% OFF** on premium selections above ₹3,999.
3. **SUPERDEAL** — **Flat 25% OFF** on high-value orders above ₹15,000.

To apply a code, simply copy-paste it into the checkout discount panel before finalizing payment!`;
  }
  // 4. Warranty FAQs
  else if (lowerMsg.includes("warranty") || lowerMsg.includes("guarantee")) {
    fallbackReply = `### 🛡️ Core BenQ Warranty Setup
Rest assured, all items we ship are backed by official developer manufacturer coverage:

- **Monitors & Projectors**: 📺 **2-Year Direct Onsite Warranty** from BenQ India.
- **ScreenBar lighting**: 💡 **1-Year Warranty** covering the LED tube and smart controller dials.
- **Apparel, Accessories & Travel gear**: 🎒 **1-Year Manufacturer Warranty** for seam stitches, hardware, or zipper splits.

Need warranty support? Submit a log under our **Contact Us** screen, and our backend service team will call you within 1 business day.`;
  }
  // 5. Clothing Size & Material Guides
  else if (lowerMsg.includes("size") || lowerMsg.includes("fit") || lowerMsg.includes("dimension")) {
    fallbackReply = `### 📏 Sizing & Tailoring Guide
Our active apparel and custom footwear are designed true-to-size for comfortable daily wear:

- **Tech Bomber Jacket**: Available in standard **S, M, L, XL**. Engineered with a futuristic boxy fit that layers well.
- **Premium Linen Shirt**: Modern tailored slim-fit sizing (**S, M, L, XL**), woven with 100% natural, breathable flax.
- **Athletic Sneakers**: Fits true to standard US/Indian sizing chart. Soft, stretchable engineered-mesh upper ensures comfortable flex.`;
  }
  // 6. Care & Materials FAQs
  else if (lowerMsg.includes("wash") || lowerMsg.includes("clean") || lowerMsg.includes("care") || lowerMsg.includes("material")) {
    fallbackReply = `### 🧼 Fabric & Care Instructions
Keep your premium acquisitions lasting like brand new:

- **Linen Shirt**: 100% European Flax Linen. 🧺 Hand wash cold or use soft machine cycles. Dry flat and iron while slightly damp.
- **Tech Bomber**: Waterproof hydrophobic membrane. 🧽 Cold spot-sponge wipe recommended. Do not dry-clean, tumble dry, or press with high heat.
- **ErgoComfort Neck Pillow**: Velvety sweat-wicking cotton cover. 🧼 Unzip and wash cover in warm water. **Never** wash or soak the orthopedic memory foam core.`;
  }
  // 7. Humidifier essential oils & safety
  else if (lowerMsg.includes("diffuser") || lowerMsg.includes("humidifier") || lowerMsg.includes("oil")) {
    fallbackReply = `### 🌬️ Humidifier & Diffuser Operation
Maximize relaxation using our **Serene Mist Ultrasonic Diffuser**:

- **Oil Guidelines**: Fill the 500ml chamber with soft tap water and add exactly **3 to 5 drops** of premium water-soluble organic essential oils.
- **Safety Features**: High-precision vaporizers automatically shut off when water levels run low, ensuring zero risk of heating over bounds. Runs whisper-silent at under 24dB to ensure peaceful sleep.`;
  }
  // 8. ThermaKup screen & battery FAQ
  else if (lowerMsg.includes("flask") || lowerMsg.includes("bottle") || lowerMsg.includes("battery") || lowerMsg.includes("temper")) {
    fallbackReply = `### 🌡️ ThermaKup Smart Flask Highlights
Perfect temperature care wrapped in high biotechnology:

- **Insulation**: Keeps hot fluids scalding up to 12 hours and cold drinks freezing up to 24 hours. Great for loose teas with the integrated microinfuser.
- **Screen & Battery**: The interactive temperature LCD on the cap relies on an advanced micro-lithium cell rated for over **50,000 clicks**. It never needs charging or cords!`;
  }
  // 9. Eye-Care (B.I. Plus, Screen glare asymmetrical optics) FAQs
  else if (lowerMsg.includes("eye") || lowerMsg.includes("strain") || lowerMsg.includes("blue light") || lowerMsg.includes("flicker") || lowerMsg.includes("glare")) {
    fallbackReply = `### 👁️ Certified BenQ Eye-Care Comfort
Avoid ocular fatigue during late-night projects:

- **EW3280U Entertainment Monitor**: Integrates **Brightness Intelligence Plus (B.I.+)** to dynamically adjust brightness levels and color temperatures relative to room styling, alongside full-spectrum flicker-free filters.
- **ScreenBar Halo Monitor Light**: Leverages patented **Asymmetric Optimal Layout** to focus light strictly on your desk plane. This ensures **zero screen reflections, zero glare**, and significantly reduces midnight visual tension.`;
  }
  // 10. Shipping, Delivery & Doorstep Pickup Rules
  else if (lowerMsg.includes("shipping") || lowerMsg.includes("delivery") || lowerMsg.includes("fee") || lowerMsg.includes("charge")) {
    fallbackReply = "We provide **FREE PREMIUM AIR SHIPPING** across major Indian channels on all orders exceeding ₹999! Packing takes 1 business day, and standard transit takes only 2-3 business days. For catalog checkout beneath ₹999, we charge a flat local delivery fee of ₹99.";
  } else if (lowerMsg.includes("return") || lowerMsg.includes("refund")) {
    fallbackReply = "Our products enjoy a premium **14-Day Hassle-Free return policy**. If you wish to proceed, submit an inquiry, and our logistic partners will schedule a direct home pickup. Refunds are issued straight to source within 3 business days of visual confirmation.";
  } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi") || lowerMsg.includes("hey")) {
    fallbackReply = "Hello! Welcome to the premium **BenQ Store**. I am your dynamic AI shopping assistant. How can I guide you today? Ask me about monitors, clothing, active orders, coupons, or sizing charts!";
  }

  res.json({ text: fallbackReply });
});

// Serve frontend assets in development/production
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Server Integration
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    // Production Static Asset Ingestion
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files server mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BenQ Store server listening at http://localhost:${PORT}`);
  });
};

startServer().catch((e) => {
  console.error("Failed to start the BenQ dev/production server:", e);
});
