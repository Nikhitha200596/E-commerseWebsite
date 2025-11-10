// src/productsData.js

const products = [
  // === SHOES (50) ===
  {
    name: "Nike Air Zoom Pegasus 40",
    description: "Lightweight running shoes with responsive foam and mesh upper.",
    category: "shoes",
    price: 8999,
    rating: 4.6,
    stock: 40,
    images: ["https://www.vsathletics.com/store/images/P/DV3853-700.jpg"]
  },
  {
    name: "Adidas Ultraboost 23",
    description: "Performance running shoes with adaptive cushioning.",
    category: "shoes",
    price: 11999,
    rating: 4.8,
    stock: 35,
    images: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80"]
  },
  {
    name: "Puma Smash Classic",
    description: "Casual sneakers with soft suede upper and rubber sole.",
    category: "shoes",
    price: 4999,
    rating: 4.3,
    stock: 60,
    images: ["https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80"]
  },
  {
    name: "Woodland Leather Trek",
    description: "Outdoor shoes built for durability and comfort.",
    category: "shoes",
    price: 6999,
    rating: 4.5,
    stock: 25,
    images: ["https://images.unsplash.com/photo-1612815154858-60aa4c8a88d8?w=800&q=80"]
  },
  {
    name: "Bata Formal Leather Shoes",
    description: "Classic office wear with soft lining and polish-ready finish.",
    category: "shoes",
    price: 3499,
    rating: 4.2,
    stock: 45,
    images: ["https://images.unsplash.com/photo-1571731956672-bc6b4d4d5fdd?w=800&q=80"]
  },

  // === 45 More Unique Shoes ===
  ...Array.from({ length: 45 }, (_, i) => ({
    name: `Sneaker Model ${i + 6}`,
    description: "Trendy, comfortable sneakers for daily wear with cushioned sole.",
    category: "shoes",
    price: 2999 + (i % 5) * 500,
    rating: 4 + (i % 10) / 10,
    stock: 20 + (i % 10) * 3,
    images: [
      [
        "https://images.unsplash.com/photo-1616469829935-c2f8c4c1b3d2?w=800&q=80",
        "https://images.unsplash.com/photo-1549298916-f52d724204b4?w=800&q=80",
        "https://images.unsplash.com/photo-1616469829968-5d6e8a7d124e?w=800&q=80",
        "https://images.unsplash.com/photo-1606813902912-3c1b1e4c232b?w=800&q=80",
        "https://images.unsplash.com/photo-1606811831565-52f2a2b73d10?w=800&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=800&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80",
        "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
        "https://images.unsplash.com/photo-1556906781-9f39d00d3df8?w=800&q=80",
        "https://images.unsplash.com/photo-1595950657874-42a91fc96d77?w=800&q=80",
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
        "https://images.unsplash.com/photo-1622463903141-d8b61f23e8c4?w=800&q=80",
        "https://images.unsplash.com/photo-1513105737059-ff0cf0580b6c?w=800&q=80",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
      ][i % 15],
    ],
  })),

  // === MOBILES ===
  {
    name: "Apple iPhone 15 Pro Max",
    description: "6.7-inch Super Retina XDR display, A17 Pro chip, 48MP main camera.",
    category: "mobiles",
    price: 149999,
    rating: 4.9,
    stock: 20,
    images: ["https://images.unsplash.com/photo-1695048134601-c5b6e9e0e835?w=800&q=80"]
  },
  {
    name: "Samsung Galaxy S23 Ultra",
    description: "200MP Pro camera | Snapdragon 8 Gen 2 | 12GB RAM | 5000mAh.",
    category: "mobiles",
    price: 124999,
    rating: 4.8,
    stock: 30,
    images: ["https://images.unsplash.com/photo-1673039151158-7d6d4debcde1?w=800&q=80"]
  },
  {
    name: "OnePlus 12",
    description: "Snapdragon 8 Gen 3, Fluid AMOLED 120Hz display, 5000mAh battery.",
    category: "mobiles",
    price: 74999,
    rating: 4.7,
    stock: 40,
    images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80"]
  },

  // === LAPTOPS ===
  {
    name: "Apple MacBook Air M2",
    description: "13.6-inch Liquid Retina display, 8-core M2 chip, 512GB SSD.",
    category: "laptops",
    price: 134999,
    rating: 4.8,
    stock: 25,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"]
  },
  {
    name: "Dell XPS 13 Plus",
    description: "13.4-inch OLED display, Intel Core i7 13th Gen, 16GB RAM.",
    category: "laptops",
    price: 119999,
    rating: 4.6,
    stock: 30,
    images: ["https://images.unsplash.com/photo-1612392061786-5b45cf1bffb8?w=800&q=80"]
  },

  // === AUDIO ===
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation headphones.",
    category: "audio",
    price: 29999,
    rating: 4.8,
    stock: 50,
    images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80"]
  },
  {
    name: "Boat Airdopes 441",
    description: "Wireless earbuds with deep bass and IPX7 water resistance.",
    category: "audio",
    price: 2499,
    rating: 4.4,
    stock: 100,
    images: ["https://images.unsplash.com/photo-1614850523406-3b86b98c4d7b?w=800&q=80"]
  },

  // === WATCHES ===
  {
    name: "Apple Watch Series 9",
    description: "Advanced health sensors and Always-On Retina display.",
    category: "watches",
    price: 49999,
    rating: 4.8,
    stock: 25,
    images: ["https://images.unsplash.com/photo-1556405232-3364f06c3d27?w=800&q=80"]
  },
  {
    name: "Noise ColorFit Pro 5",
    description: "AMOLED display, 7-day battery, health & sleep tracking.",
    category: "watches",
    price: 3999,
    rating: 4.3,
    stock: 70,
    images: ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80"]
  },

  // === FASHION ===
  {
    name: "Levi’s 511 Slim Jeans",
    description: "Stretch denim mid-rise jeans with classic 5-pocket style.",
    category: "fashion",
    price: 3999,
    rating: 4.5,
    stock: 80,
    images: ["https://images.unsplash.com/photo-1587582423114-2b27a9dc5f1b?w=800&q=80"]
  },
  {
    name: "Allen Solly Men’s Polo T-Shirt",
    description: "Cotton blend polo with embroidered logo and soft touch.",
    category: "fashion",
    price: 1499,
    rating: 4.4,
    stock: 60,
    images: ["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80"]
  },
  {
    name: "H&M Women’s Floral Dress",
    description: "A-line midi dress with vibrant prints and soft rayon fabric.",
    category: "fashion",
    price: 2999,
    rating: 4.6,
    stock: 45,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"]
  },
];

export default products;
