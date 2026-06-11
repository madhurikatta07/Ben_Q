/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from "../types";

export const INITIAL_PRODUCTS: Product[] = [
  // ----------------- ELECTRONICS -----------------
  {
    id: "ele-1",
    name: "BenQ EW3280U 32\" 4K HDR Entertainment Monitor",
    brand: "BenQ",
    category: "Electronics",
    price: 64999,
    discountPrice: 49990,
    discountPercentage: 23,
    rating: 4.8,
    reviewCount: 428,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Immerse yourself in 4K resolution with BenQ HDRi technology and superior built-in 2.1 channel treVolo speakers. This premium entertainment monitor blends gorgeous visual and cinematic audio experiences. Features AMD FreeSync, USB-C connectivity, and smart brightness intelligence that adapts to ambient light for supreme eye protection.",
    shortDescription: "32-inch 4K UHD monitor with HDRi, built-in treVolo 2.1 channel speakers, and Eye-Care technology.",
    specifications: [
      { label: "Screen Size", value: "32 inches" },
      { label: "Resolution", value: "3840 x 2160 (4K UHD)" },
      { label: "Panel Type", value: "IPS with Wide Color Gamut" },
      { label: "HDR Support", value: "HDR400, HDRi Technology" },
      { label: "Audio", value: "2.1 Channel treVolo Speakers (2Wx2 + 5W Woofer)" },
      { label: "Ports", value: "HDMI 2.0 x 2, DisplayPort 1.4, USB-C (60W Delivery)" }
    ],
    stock: 14,
    isBestSeller: true,
    isFeatured: true,
    tag: "Free Shipping",
    features: [
      "Exclusive HDRi technology optimizes HDR content intelligently based on environmental styling.",
      "Cinematic 2.1 channel sonic sound system powered by treVolo.",
      "Sleek metallic brown stand with neat, built-in cable management channels.",
      "Brightness Intelligence Plus scales brightness and color temperature values on the fly to prevent eye fatigue."
    ],
    reviews: [
      {
        id: "r-1",
        userName: "Aarav Sharma",
        rating: 5,
        comment: "This is easily the best entertainment monitor I have ever owned. Color accuracy is phenomenal for both design work and watching movie content. Built-in speakers deliver deeper bass than expected!",
        date: "2026-05-20"
      },
      {
        id: "r-2",
        userName: "Preeti Nair",
        rating: 4,
        comment: "Beautiful picture. The remote control that comes with the monitor is extremely convenient. Docking my Macbook over USB-C and charging it with one single cord is wonderful.",
        date: "2026-06-02"
      }
    ],
    colors: ["Metallic Brown", "Space Gray", "Carbon Black"],
    sizes: ["32-inch", "27-inch"],
    material: "Aluminum & Alloy"
  },
  {
    id: "ele-2",
    name: "BenQ GV30 Smart Portable LED Projector",
    brand: "BenQ",
    category: "Electronics",
    price: 42000,
    discountPrice: 34990,
    discountPercentage: 17,
    rating: 4.6,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Experience premium home theaters anywhere with the GV30 portable projector. Boasting a versatile 135-degree projection angle, automatic vertical keystone, and Android TV built in, streaming your favorite series is effortless. Enjoy 2.1 channel audio with a 16W extra chamber bass system that doubles as a Bluetooth speaker.",
    shortDescription: "Portable 720p HD smart projector featuring 135° projection rotation and powerful 2.1ch Bluetooth speakers.",
    specifications: [
      { label: "Native Resolution", value: "720p HD (1280x720)" },
      { label: "Brightness", value: "300 ANSI Lumens" },
      { label: "Sound", value: "2.1 Channel Bluetooth Speaker (4Wx2 + 8W Woofer)" },
      { label: "OS", value: "Android TV 10.0 with Chromecast Built-in" },
      { label: "Projection Angle", value: "135° Rotating Base" },
      { label: "Battery Life", value: "Up to 2.5 hours of continuous wireless playback" }
    ],
    stock: 8,
    isNew: true,
    tag: "Smart Projection",
    features: [
      "Magnetic base allows effortless 135-degree projection onto ceilings, side walls, or projection screens.",
      "Preloaded with official Google-certified Android TV and Amazon Prime Video.",
      "Features dynamic auto focus and auto vertical keystone adjustments in seconds.",
      "Optimized Cinema and Night-Time viewing profiles."
    ],
    reviews: [
      {
        id: "r-3",
        userName: "Vikram Malhotra",
        rating: 5,
        comment: "Excellent little projector! Setting it up takes less than 30 seconds. The 135-degree rotation is a total game-changer. I display movies right on my ceiling while lying in bed.",
        date: "2026-04-15"
      }
    ],
    colors: ["Chalk White", "Matte Gray"],
    sizes: ["Portable", "Standard"],
    material: "Polycarbonate"
  },
  {
    id: "ele-3",
    name: "BenQ ScreenBar Halo LED Monitor Light",
    brand: "BenQ",
    category: "Electronics",
    price: 18000,
    discountPrice: 14490,
    discountPercentage: 20,
    rating: 4.9,
    reviewCount: 312,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&auto=format&fit=crop"
    ],
    description: "The ultimate lighting companion for professional desktop setups. Featuring a wireless smart controller with automatic 3-zone color temp selector, patented asymmetrical optical layout that completely avoids screen glare, and a back-glow ambient light to reduce eye contrast stress.",
    shortDescription: "Premium monitor light bar with a custom wireless dial controller and back ambient mood light.",
    specifications: [
      { label: "Light Source", value: "Dual Color Temperature LEDs" },
      { label: "Color Temps", value: "2700K (Warm) to 6500K (Cool White)" },
      { label: "Illuminance", value: "800 Lux at the center (height 45cm)" },
      { label: "Controller Type", value: "Wireless smart controller (2.4GHz with gesture sensor)" },
      { label: "Mounting Type", value: "Patented visual counterweight clamp (fits curved screens)" }
    ],
    stock: 25,
    isBestSeller: true,
    tag: "Workstation Upgrade",
    features: [
      "Patented optical design distributes light perfectly onto the desk while avoiding reflection or glare on the screen.",
      "Wireless controller lets you customize dimming levels and active color temps touch-free.",
      "Dual backlight and front-light mode delivers comforting, balanced light across the workspace."
    ],
    reviews: [
      {
        id: "r-4",
        userName: "Tanya Sen",
        rating: 5,
        comment: "Absolutely perfect. Completely eliminated eye strain during midnight coding sessions. Fits beautifully even on my heavy curved ultra-wide gaming monitor.",
        date: "2026-05-18"
      }
    ],
    colors: ["Space Gray", "Metallic Silver"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Anodized Aluminum"
  },

  // ----------------- FASHION -----------------
  {
    id: "fas-1",
    name: "Urban Minimalist Waterproof Tech Bomber Jacket",
    brand: "BenQ Apparel",
    category: "Fashion",
    price: 4999,
    discountPrice: 2499,
    discountPercentage: 50,
    rating: 4.5,
    reviewCount: 94,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Engineered with futuristic windproof and waterproof membrane technology, this techwear bomber blends aesthetic utility with modern comfort. Features 6 quick-access pockets, magnetic key clips, adjustable wrist cuffs, and a premium double zipper. Ideal for urban commuters who value modular design and seasonal versatility.",
    shortDescription: "Windproof and waterproof techwear commuter bomber jacket with multi-pocket layout.",
    specifications: [
      { label: "Material", value: "85% Heavy Polyester, 15% Spandex Mesh" },
      { label: "Waterproof Rating", value: "10,000 mm Hydrostatic Core" },
      { label: "Pocket Layout", value: "2 Zipper Hand-pockets, 2 Internal slots, 2 Arm utility bays" },
      { label: "Lining", value: "Breathable thermal fleece mesh" },
      { label: "Cuffs", value: "Velcro adjustable snug sleeves" }
    ],
    stock: 30,
    isNew: true,
    tag: "50% OFF",
    features: [
      "Repels water and heavy rain instantly with advanced hydrophobic molecular structure.",
      "Includes an internal security cord slot for clean earphone routing.",
      "Reinforced heavy stitching at joints guarantees extended durability."
    ],
    reviews: [
      {
        id: "r-5",
        userName: "Rohan Das",
        rating: 4,
        comment: "Fits true to size! Keeps me warm and matches my cyberpunk streetwear look perfectly. Rain just slides right off the surface.",
        date: "2026-06-05"
      }
    ],
    colors: ["Midnight Black", "Olive Green", "Tech Gray"],
    sizes: ["S", "M", "L", "XL"],
    material: "Polyester"
  },
  {
    id: "fas-2",
    name: "Ultra-Breathable Premium Linen Shirt",
    brand: "BenQ Apparel",
    category: "Fashion",
    price: 3499,
    discountPrice: 1699,
    discountPercentage: 51,
    rating: 4.4,
    reviewCount: 160,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1621072156002-e2fcc103e86e?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Crafted from 100% natural, ethically sourced European flax linens. This shirt keeps you crisp, cool, and highly comfortable throughout summer days. Finished with genuine mother-of-pearl buttons and a classic structured collar, making it perfect for both boardroom presentations and ocean resorts.",
    shortDescription: "100% pure European linen slim-fit structured shirt with mother-of-pearl buttons.",
    specifications: [
      { label: "Material", value: "100% Pure Flax Linen" },
      { label: "Fitting", value: "Modern Tailored Slim-Fit" },
      { label: "Collar Type", value: "Classic Semi-Spread structured collar" },
      { label: "Washing Care", value: "Hand wash cold recommended, iron when damp" }
    ],
    stock: 45,
    isBestSeller: false,
    tag: "Summer Essential",
    features: [
      "Excellent natural moisture-wicking and outstanding hyper-breathability.",
      "Softens naturally with every single wash cycle while retaining its strong fibers.",
      "Classy ivory off-white shade matches perfectly with jeans, chinos, or linen trousers."
    ],
    reviews: [
      {
        id: "r-6",
        userName: "Meera Fernandez",
        rating: 5,
        comment: "Excellent stitching and high quality fabric. I bought two of these shirts for my husband and they feel so airy and look very refined.",
        date: "2026-05-12"
      }
    ],
    colors: ["Ivory Off-White", "Sky Blue", "Pastel Pink"],
    sizes: ["S", "M", "L", "XL"],
    material: "Linen"
  },
  {
    id: "fas-3",
    name: "Aerolight Comfort Cushion Athletic Sneakers",
    brand: "BenQ Fit",
    category: "Fashion",
    price: 8999,
    discountPrice: 4499,
    discountPercentage: 50,
    rating: 4.7,
    reviewCount: 382,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Designed for individuals who stay active all day. Features our signature Aerolight nitrogen-infused foam midsole for unmatched bouncing response and impact absorption. The dual-mesh upper stretches seamlessly to encapsulate your feet while keeping circulation cool. Rugged carbon rubber outsoles prevent slipping.",
    shortDescription: "Lightweight, responsive running and lifestyle training shoes with breathable knit uppers.",
    specifications: [
      { label: "Weight", value: "240g (Size 9)" },
      { label: "Midsole Technology", value: "Aerolight Nitrogen-infused EVA Foam" },
      { label: "Upper Material", value: "3D Engineered Breathable Stretch Knit" },
      { label: "Heel Drop", value: "8 mm" },
      { label: "Outsole", value: "Anti-slip Multi-directional Carbon Rubber lugs" }
    ],
    stock: 19,
    isBestSeller: true,
    isFeatured: true,
    tag: "Best Seller",
    features: [
      "Outstanding heel alignment stabilization helps protect your lower back and knees.",
      "Removable orthotic memory foam insole contours to your specific arches.",
      "Reflective strips on heel tab increase nighttime running safety."
    ],
    reviews: [
      {
        id: "r-7",
        userName: "Karthik Raja",
        rating: 5,
        comment: "Insanely comfortable shoes. I walk on average 12k steps a day on concrete slabs and these make my legs feel fresh even at night. Highly recommend!",
        date: "2026-06-10"
      }
    ],
    colors: ["Neon Red", "Carbon Black", "Summit White"],
    sizes: ["S", "M", "L", "XL"],
    material: "Breathable Mesh"
  },

  // ----------------- ACCESSORIES -----------------
  {
    id: "acc-1",
    name: "Chrono-Elite Minimalist Midnight Quartz Watch",
    brand: "BenQ Luxe",
    category: "Accessories",
    price: 12000,
    discountPrice: 5990,
    discountPercentage: 50,
    rating: 4.8,
    reviewCount: 220,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop"
    ],
    description: "A gorgeous luxury statement without the hefty price tag. Built with premium scratch-resistant sapphire crystal glass, a matte-black stainless steel case, and an authentic full-grain Italian leather strap. Driven by high-precision Japanese quartz movement for precise seconds tracking, depth protected by 5ATM waterproofing.",
    shortDescription: "Luxury scratch-resistant sapphire glass watch featuring top-grain dark Italian leather straps.",
    specifications: [
      { label: "Dial Size", value: "40 mm Matte Black case" },
      { label: "Movement", value: "Premium Miyota Japanese Quartz" },
      { label: "Glass Material", value: "Curved Sapphire Crystal with Anti-Reflective coating" },
      { label: "Strap Width", value: "20 mm Interchangeable Italian Leather" },
      { label: "Waterproof Rating", value: "5 ATM (Up to 50 meters rain/shower depth)" }
    ],
    stock: 11,
    isFeatured: true,
    tag: "Premium Quality",
    features: [
      "Sleek minimalistic dial without clutter, matching professional office outfits clean.",
      "Interchangeable quick-release pin mechanics lets you swap leather and steel straps in 10 seconds.",
      "Luminous dials glow dynamically in low light environment conditions."
    ],
    reviews: [
      {
        id: "r-8",
        userName: "Aditya Verma",
        rating: 5,
        comment: "This watch is a masterpiece. The sapphire glass is indeed unscratchable; I bumped it hard against metal twice and it didn't leave a single mark. It looks and feels way more expensive than it is.",
        date: "2026-05-28"
      }
    ],
    colors: ["Matte Black", "Rose Gold", "Silver Accent"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Italian Leather"
  },
  {
    id: "acc-2",
    name: "Apex Anti-Theft Water-Resistant Tech Backpack",
    brand: "BenQ Cargo",
    category: "Accessories",
    price: 6999,
    discountPrice: 3290,
    discountPercentage: 53,
    rating: 4.7,
    reviewCount: 450,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop"
    ],
    description: "The ultimate solution for digital nomads and daily high-tech commuters. Outfitted with heavy-duty bulletproof 1680D ballistic nylon, YKK lockable zippers, structural shock-resistant laptop padding, integrated double USB charging ports, and a hidden secure anti-theft passport pocket on the back lining panel.",
    shortDescription: "Urban travel workpack featuring dedicated 16\" laptop slot, smart organizer grids, and USB ports.",
    specifications: [
      { label: "Capacity", value: "24 Liters lightweight load" },
      { label: "Laptop Compatibility", value: "Safely cradles up to 16-inch Macbooks/gaming rigs" },
      { label: "Material", value: "1680D Ballistic Nylon with durable PU coating" },
      { label: "External Ports", value: "USB-A & Type-C integrated charging slots" },
      { label: "Strap Cushioning", value: "3D Air-mesh padded airflow ventilation shoulder back-straps" }
    ],
    stock: 22,
    isBestSeller: true,
    tag: "Travel Friendly",
    features: [
      "Lay-flat TSA friendly 180-degree unfolding makes airport security checks a total breeze.",
      "Luggage strap secures the backpack seamlessly onto roller suitcases.",
      "Thermoregulatory mesh pads keep your back completely sweat-free."
    ],
    reviews: [
      {
        id: "r-9",
        userName: "Sanjana Mehta",
        rating: 5,
        comment: "There is a smart pocket for literally everything you own! Power adapters, tablets, books, pens, keychains. Easily the sturdiest construction I've felt in years.",
        date: "2026-04-30"
      }
    ],
    colors: ["Charcoal Black", "Navy Blue", "Urban Camo"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Ballistic Nylon"
  },
  {
    id: "acc-3",
    name: "Prism Classic Polarized Classic Sunglasses",
    brand: "BenQ Luxe",
    category: "Accessories",
    price: 3999,
    discountPrice: 1990,
    discountPercentage: 50,
    rating: 4.6,
    reviewCount: 98,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Shield your vision in class. Made with aerospace-grade flexible magnesium-aluminum alloy frames and high-definition multi-layer TAC polarized lenses. Blocks 100% of UVA, UVB, and UVC radiation, while minimizing glaring light feedback from shiny roads and water surfaces.",
    shortDescription: "Premium polarized sunglasses with unbreakable magnesium metal frames & advanced UV400 filters.",
    specifications: [
      { label: "Lens Rating", value: "UV400 Protected, Polarized Category 3" },
      { label: "Frame Material", value: "Space-Grade Magnesium-Aluminum Alloy" },
      { label: "Hinges", value: "Reinforced elastic spring-loaded joints" },
      { label: "Lens Coating", value: "Anti-Scratch, Hydrophobic, Anti-Glare" }
    ],
    stock: 16,
    isNew: true,
    tag: "High Contrast",
    features: [
      "Featherweight construction weighs only 22g, eliminating temples fatigue.",
      "Soft silicone adjustable nose pad prevents sliding when exercising.",
      "Guarantees ultra-sharp color rendering is completely free of distortion."
    ],
    reviews: [
      {
        id: "r-10",
        userName: "Kabir Roy",
        rating: 4,
        comment: "Excellent polarizers. Driving on bright sunny afternoons is incredibly comfortable now. Build is firm yet feels very light.",
        date: "2026-05-24"
      }
    ],
    colors: ["Polished Black", "Gunmetal Gray"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Magnesium Alloy"
  },

  // ----------------- LIFESTYLE -----------------
  {
    id: "lif-1",
    name: "Serene mist Ultrasonic Humidifier & Diffuser",
    brand: "BenQ Oasis",
    category: "Lifestyle",
    price: 4500,
    discountPrice: 2990,
    discountPercentage: 34,
    rating: 4.7,
    reviewCount: 260,
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519183071298-a2962feb14f4?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Transform your home atmosphere with the whisper-quiet Serene Mist humidifier. Crafted with an elegant simulated wooden base, warm LED ambient ring indicator, and advanced 2.4MHz ultrasonic vibrating system. Safely disperses soothing moisture and essential oils to clear dry sinuses, revitalize skin, and help deep sleep cycles.",
    shortDescription: "Ultra-quiet 500ml aroma therapeutic diffuser and humidifier with 7-color ambient lighting.",
    specifications: [
      { label: "Water Capacity", value: "500 ml tank with auto-shutoff safety" },
      { label: "Vibration Frequency", value: "2.4 MHz high-frequency waves" },
      { label: "Run Time", value: "10 hours (Continuous mode) | 16 hours (Intermittent mist)" },
      { label: "Noise Level", value: "< 24 dB (Whisper Silent)" },
      { label: "Ambient Lights", value: "7 breathing light patterns or static glowing" }
    ],
    stock: 18,
    isBestSeller: true,
    tag: "Aroma Therapy",
    features: [
      "Waterless Smart Shutdown shuts the humidifier down safely when the storage level drops below critical threshold.",
      "Ultra-fine micro mist particles stay suspended in the air without causing dampness on furniture surfaces.",
      "Functions as an elegant air treatment unit, bedside light, and aromatherapeutic device."
    ],
    reviews: [
      {
        id: "r-11",
        userName: "Radhika Iyer",
        rating: 5,
        comment: "I put this on my side table every evening with a few drops of lavender essential oil. My sleep quality has dramatically improved. It is genuinely silent!",
        date: "2026-06-01"
      }
    ],
    colors: ["Wooden Brown", "Pure White", "Marble Gray"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Polymer"
  },
  {
    id: "lif-2",
    name: "ThermaKup Smart Hydration Vacuum Flask",
    brand: "BenQ Oasis",
    category: "Lifestyle",
    price: 2999,
    discountPrice: 1490,
    discountPercentage: 50,
    rating: 4.5,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Never drink cold coffee or warm tea again. Featuring an innovative LCD smart touchscreen cap showing real-time fluid temp, heavy 316 medical-grade stainless steel interior, and deep double-layered copper-lined vacuum insulation. Keeps contents piping hot up to 12 hours or freezing cold up to 24 hours.",
    shortDescription: "Insulated smart water bottle with LCD temperature screen, dual-seal cap, and deep tea-filter utility.",
    specifications: [
      { label: "Capacity", value: "480 ml travel portion" },
      { label: "Battery Life", value: "Built-in lithium battery lasts up to 50,000 temperature clicks" },
      { label: "Interior Steel", value: "316 Bio-compatible medical-grade stainless steel" },
      { label: "Insulation performance", value: "Heat retention > 68°C (12hr) | Cool retention < 8°C (24hr)" }
    ],
    stock: 40,
    isNew: false,
    tag: "Smart Temp Cap",
    features: [
      "High sensitivity temperature sensor accurately detects hot/warm/cold bands instantly.",
      "Removable micro-mesh tea infuser lets you steep whole tea leaves on the go.",
      "Eco-friendly BPA-free paint resists scratching or peeling."
    ],
    reviews: [
      {
        id: "r-12",
        userName: "Deepak Chawla",
        rating: 5,
        comment: "Excellent insulation. I filled it with ice cubes and some water, and 24 hours later there was still solid ice rattling inside!",
        date: "2026-06-08"
      }
    ],
    colors: ["Matte Gray", "Royal Blue", "Forest Green"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Stainless Steel"
  },
  {
    id: "lif-3",
    name: "ErgoComfort Microfiber Smart Ergonomic Neck Pillow",
    brand: "BenQ Oasis",
    category: "Lifestyle",
    price: 3500,
    discountPrice: 1990,
    discountPercentage: 43,
    rating: 4.6,
    reviewCount: 110,
    image: "https://images.unsplash.com/photo-1520006406132-61c407519f9f?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1520006406132-61c407519f9f?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511389026070-a14ae610a1be?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Cure travel stiffness forever. Modeled with high-density physical memory foam featuring ergonomic double-hump contours that provide premium 360-degree support for your cervical spine. Encased in a velvety hyper-allergenic thermal regulating removable cover. Folds down into 1/3 of its volume in an included premium compression bag.",
    shortDescription: "Cervical orthopedic support pillow made from premium memory foam and hyper-allergenic mesh.",
    specifications: [
      { label: "Core Composition", value: "100% High-Density Memory Polyurethane Foam" },
      { label: "Cover Material", value: "Hyper-allergenic sweat absorption cotton" },
      { label: "Compression Travel Volume", value: "Reduces size up to 70% in packed states" },
      { label: "Weight", value: "320g very lightweight" }
    ],
    stock: 32,
    isNew: false,
    tag: "High Orthopedic Support",
    features: [
      "Adjustable front lockable toggle keeps the pillow firmly in place to prevent side slipping.",
      "Ergonomic structural back arch avoids straining your neck forward against flat seats.",
      "Cover is easily unzipped and machine safe."
    ],
    reviews: [
      {
        id: "r-13",
        userName: "Namrata Sen",
        rating: 4,
        comment: "Essential item for long haul international flights. It packs down so tiny I just clip it onto my personal item bag. Feels like sleeping on clouds.",
        date: "2026-05-14"
      }
    ],
    colors: ["Velvet Dark Gray", "Sky Blue", "Blossom Pink"],
    sizes: ["Standard", "Curved Screen Mount"],
    material: "Memory Foam"
  }
];

export const MOCK_COUPONS = [
  { code: "BENQNEW", discountPercentage: 15, minSpend: 999, description: "15% OFF for new users on purchases above ₹999", expiryDate: "2026-12-31" },
  { code: "FESTIVAL500", discountPercentage: 10, minSpend: 3999, description: "Flat 10% OFF on premium selection above ₹3,999", expiryDate: "2026-08-30" },
  { code: "SUPERDEAL", discountPercentage: 25, minSpend: 15000, description: "Flat 25% OFF on high-value products above ₹15,000", expiryDate: "2026-07-15" }
];
