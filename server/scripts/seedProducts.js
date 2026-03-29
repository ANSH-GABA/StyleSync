import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Products from "../models/Products.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const products = [
  // Add or edit products in this array, then run: npm run seed:products
  {
    title: "Classic Linen Shirt",
    name: "Men's Off-White Linen",
    desc: "Breathable premium linen shirt for warm-weather styling.",
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 699, off: 29 },
    sizes: ["S", "M", "L", "XL"],
    category: ["Men", "Casual Wear"],
  },
  {
    title: "Tailored City Blazer",
    name: "Men's Slim Formal Blazer",
    desc: "Sharp fit blazer with stretch comfort for office and events.",
    img: "https://images.unsplash.com/photo-1593032465171-8bd3f3e5f17f?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Formal Wear"],
  },
  {
    title: "Soft Knit Co-ord",
    name: "Women's Winter Knit Set",
    desc: "Layer-ready textured knit co-ord for elevated winter looks.",
    img: "https://images.unsplash.com/photo-1618244972963-dbad68f2f3a5?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 569, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Winter Wear"],
  },
  {
    title: "Denim Day Dress",
    name: "Women's Western Denim Mini",
    desc: "Vintage-inspired denim dress with utility pockets.",
    img: "https://images.unsplash.com/photo-1616847220575-31e0226d8d3f?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 499, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Western Wear"],
  },
  {
    title: "Heritage Printed Kurta",
    name: "Women's Ethnic Kurta",
    desc: "Flowy ethnic kurta crafted with soft breathable fabric.",
    img: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=900&q=80",
    price: { org: 459, mrp: 599, off: 23 },
    sizes: ["S", "M", "L", "XL"],
    category: ["Women", "Ethnic Wear"],
  },
  {
    title: "Urban Utility Jacket",
    name: "Unisex Lightweight Jacket",
    desc: "Street-ready utility jacket with weather-resistant shell.",
    img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 569, off: 0 },
    sizes: ["M", "L", "XL", "XXL"],
    category: ["Men", "Women", "Winter Wear"],
  },
  {
    title: "Weekend Cargo Pants",
    name: "Men's Relaxed Cargo",
    desc: "Comfort-fit cargo pants with structured taper silhouette.",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 425, off: 0 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Casual Wear"],
  },
  {
    title: "Nike Shoes",
    name: "Nike Shoes",
    desc: "Soft and comfortable shoes for everyday wear.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    price: { org: 1499, mrp: 1499, off: 0 },
    sizes: ["One Size"],
    category: ["unisex", "Accessories", "shoes"],
  },
  {
    title: "Kids Graphic Hoodie",
    name: "Kids Cotton Fleece Hoodie",
    desc: "Soft brushed-fleece hoodie designed for all-day comfort.",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 499, off: 15 },
    sizes: ["S", "M", "L"],
    category: ["Kids", "Winter Wear"],
  },
  {
    title: "Kids Active Joggers",
    name: "Kids Stretch Jogger Pants",
    desc: "Easy-fit joggers with breathable stretch for play and travel.",
    img: "https://images.unsplash.com/photo-1603252109360-909baaf261c7?auto=format&fit=crop&w=900&q=80",
    price: { org: 350, mrp: 350, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Kids", "Casual Wear"],
  },
  {
    title: "Minimal Leather Crossbody",
    name: "Women's Structured Crossbody Bag",
    desc: "Compact premium crossbody with organized inner compartments.",
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
    price: { org: 1599, mrp: 1999, off: 20 },
    sizes: ["One Size"],
    category: ["Women", "Bags", "Accessories"],
  },
  {
    title: "Classic Analog Watch",
    name: "Unisex Steel Mesh Watch",
    desc: "Everyday analog watch with water-resistant build and clean dial.",
    img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    price: { org: 4999, mrp: 5999, off: 17 },
    sizes: ["One Size"],
    category: ["Men", "Women", "Accessories"],
  },
  {
    title: "Pleated Midi Skirt",
    name: "Women's Flow Pleated Skirt",
    desc: "Lightweight pleated silhouette that pairs with formal and casual looks.",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 425, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Western Wear", "Casual Wear"],
  },
  {
    title: "Oxford Formal Shirt",
    name: "Men's Crisp Cotton Oxford",
    desc: "Classic formal oxford shirt with a structured collar and easy drape.",
    img: "https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?auto=format&fit=crop&w=900&q=80",
    price: { org: 459, mrp: 459, off: 0 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Formal Wear"],
  },
  {
    title: "Executive Formal Shirt",
    name: "Men's Slim Fit White Shirt",
    desc: "Sharp collar formal shirt with wrinkle-resistant cotton blend.",
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 569, off: 12 },
    sizes: ["M", "L", "XL", "XXL"],
    category: ["Men", "Formal Wear"],
  },
  {
    title: "Daily Crew T-Shirt",
    name: "Men's Bio-Wash Cotton Tee",
    desc: "Soft breathable t-shirt with modern regular fit and clean finish.",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    price: { org: 350, mrp: 350, off: 0 },
    sizes: ["S", "M", "L", "XL"],
    category: ["Men", "Casual Wear"],
  },
  {
    title: "Street Graphic Tee",
    name: "Men's Oversized Printed T-Shirt",
    desc: "Relaxed fit graphic t-shirt crafted for day-long comfort.",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 499, off: 15 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Casual Wear"],
  },
  {
    title: "Quilted Puffer Jacket",
    name: "Men's Insulated Winter Jacket",
    desc: "Lightweight puffer with heat-lock insulation and wind guard.",
    img: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 569, off: 0 },
    sizes: ["M", "L", "XL", "XXL"],
    category: ["Men", "Winter Wear"],
  },
  {
    title: "Classic Denim Jacket",
    name: "Women's Cropped Blue Denim Jacket",
    desc: "Structured cropped denim jacket for effortless layering.",
    img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 499, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Western Wear", "Winter Wear"],
  },
  {
    title: "Luxe Satchel Bag",
    name: "Women's Structured Satchel",
    desc: "Elegant satchel bag with top handle and detachable shoulder strap.",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    price: { org: 1899, mrp: 1899, off: 0 },
    sizes: ["One Size"],
    category: ["Women", "Bags", "Accessories"],
  },
  {
    title: "Canvas Travel Backpack",
    name: "Unisex Multi-Pocket Backpack",
    desc: "Roomy utility backpack with laptop sleeve and quick-access pockets.",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    price: { org: 1699, mrp: 1999, off: 15 },
    sizes: ["One Size"],
    category: ["Men", "Women", "Bags", "Accessories"],
  },
  {
    title: "Floral Wrap Dress",
    name: "Women's Western Wrap Midi",
    desc: "Flowy floral midi dress with flattering wrap silhouette.",
    img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Western Wear"],
  },
  {
    title: "Ribbed Crop Top",
    name: "Women's Western Everyday Top",
    desc: "Stretch ribbed crop top with soft texture and body-hug fit.",
    img: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
    price: { org: 350, mrp: 350, off: 0 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Western Wear", "Casual Wear"],
  },
  {
    title: "Boho Printed Cami",
    name: "Women's Ethnic Print Cami Top",
    desc: "Lightweight printed cami inspired by summer street styling looks.",
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 499, off: 15 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Casual Wear", "Informal Wear"],
  },
  {
    title: "Fringe Lace Overlay Top",
    name: "Women's Black Fringe Lace Top",
    desc: "Statement fringe lace top for party edits and informal outings.",
    img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Informal Wear", "Western Wear"],
  },
  {
    title: "Indigo Denim Trucker",
    name: "Men's Classic Denim Jacket",
    desc: "Timeless denim trucker jacket styled for classic city layering.",
    img: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Classical Wear", "Casual Wear"],
  },
  {
    title: "Campus Raglan Sweatshirt",
    name: "Men's Raglan Crew Sweatshirt",
    desc: "Clean raglan sweatshirt with backpack-ready casual college vibe.",
    img: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 569, off: 12 },
    sizes: ["M", "L", "XL"],
    category: ["Men", "Casual Wear", "Informal Wear"],
  },
  {
    title: "Ivory Cold Shoulder Blouse",
    name: "Women's Flowy Cold Shoulder Top",
    desc: "Elegant ivory blouse with soft drape for polished daily outfits.",
    img: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=900&q=80",
    price: { org: 459, mrp: 529, off: 13 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Classical Wear", "Formal Wear"],
  },
  {
    title: "Pastel Ruffle Shirt",
    name: "Women's Printed Ruffle Neck Top",
    desc: "Pastel ruffle shirt for a graceful formal and classical wardrobe.",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 599, off: 17 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Classical Wear", "Formal Wear"],
  },
  {
    title: "Black Mesh Crop Tee",
    name: "Women's Sheer Sleeve Crop Top",
    desc: "Fitted black crop tee crafted for edgy informal styling edits.",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 499, off: 15 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Informal Wear", "Casual Wear"],
  },
  {
    title: "Blush Textured Crop Top",
    name: "Women's Soft Knit Crop Tee",
    desc: "Soft blush crop top with textured finish for day-out casual looks.",
    img: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=900&q=80",
    price: { org: 350, mrp: 425, off: 18 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Casual Wear", "Informal Wear"],
  },
  {
    title: "Monochrome Leaf Co-ord",
    name: "Women's Printed Co-ord Set",
    desc: "Matching monochrome tropical co-ord for expressive street style.",
    img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Informal Wear", "Western Wear"],
  },
  {
    title: "Charcoal Checked Shirt",
    name: "Women's Oversized Checked Shirt",
    desc: "Relaxed charcoal checks shirt for modern classical-casual layering.",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    price: { org: 499, mrp: 569, off: 12 },
    sizes: ["S", "M", "L", "XL"],
    category: ["Women", "Classical Wear", "Casual Wear"],
  },
  {
    title: "Black Embroidered Tunic",
    name: "Women's Embroidered Long Sleeve Tunic",
    desc: "Boho-inspired black tunic with embroidered neckline accents.",
    img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=80",
    price: { org: 459, mrp: 559, off: 18 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Ethnic Wear", "Classical Wear"],
  },
  {
    title: "Lace Hem Cami",
    name: "Women's Lace Trim Back Camisole",
    desc: "Minimal cami with lace hem detail for elegant informal evenings.",
    img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    price: { org: 425, mrp: 499, off: 15 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Informal Wear", "Classical Wear"],
  },
  {
    title: "Longline Tailored Coat",
    name: "Women's Black Structured Coat",
    desc: "Clean-cut longline coat tailored for premium formal dressing.",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    price: { org: 569, mrp: 699, off: 19 },
    sizes: ["S", "M", "L", "XL"],
    category: ["Women", "Formal Wear", "Classical Wear"],
  },
  {
    title: "Sunset Coral Cami",
    name: "Women's Coral Summer Tank",
    desc: "Bright coral cami top for warm-weather casual and informal styling.",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    price: { org: 350, mrp: 425, off: 18 },
    sizes: ["S", "M", "L"],
    category: ["Women", "Casual Wear", "Informal Wear"],
  },
  {
    title: "Urban Runner Sneakers",
    name: "Unisex Cushioned Running Shoes",
    desc: "Breathable knit sneakers with cushioned sole for all-day comfort.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    price: { org: 3599, mrp: 3999, off: 10 },
    sizes: ["7", "8", "9", "10"],
    category: ["Men", "Women", "Shoes", "Accessories"],
  },
];

const seed = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URL;

  if (!mongoUri) {
    throw new Error("Missing MONGODB_URI (or MONGO_URL) in server/.env");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected for seeding");

  await Products.deleteMany({});
  await Products.insertMany(products);

  console.log(`Seeded ${products.length} products successfully`);
  await mongoose.disconnect();
};

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Product seed failed:", error.message);
    process.exit(1);
  });
