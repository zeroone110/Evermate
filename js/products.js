// EDIT DI SINI: nama, harga, gambar, dan link Shopee.
const SOCIAL = {
  instagram: "https://instagram.com/evermate.id",
  tiktok: "https://tiktok.com/@evermate.id",
  shopee: "https://shopee.co.id/evermate.id",
  whatsapp: "https://wa.me/message/WYZWSLFT4F7LH1"
};

const CATEGORIES = [
  { id: "makeup", title: "Make Up", desc: "Dari tint harian sampai cushion andalan." },
  { id: "skincare", title: "Skincare", desc: "Urutan rawat kulit, pagi dan malam." },
  { id: "outfit-wanita", title: "Outfit Wanita", desc: "Gampang dipadukan buat kuliah, kerja, atau jalan." },
  { id: "outfit-pria", title: "Outfit Pria", desc: "Basic yang rapi tanpa ribet." }
];

const item = (name, price, category, image, link) => ({
  name,
  price,
  category,
  image,
  link
});

const PRODUCTS = [
  item("Wardah Lightening fresh BB tint", 38000, "makeup", "images/makeup/wardah.jpeg", "https://s.shopee.co.id/qm6wOwINs"),
  item("OMG Cushion Full Coverage", 73000, "makeup", "images/makeup/OMG Cushion.jpeg", "https://s.shopee.co.id/80FHTtMJaU"),
  item("Focallure Eyeshadow Pallet", 55000, "makeup", "images/makeup/focallure.jpeg", "https://s.shopee.co.id/2qXBKcIjLK"),
  item("Hydra Glass Lip Tint", 43000, "makeup", "images/makeup/pixy.jpeg", "https://s.shopee.co.id/40j8irgFaS"),
  item("OMG Lip Cream New Formula ", 22000, "makeup", "images/makeup/omg.jpeg", "https://s.shopee.co.id/8fUyHe7Ce6"),
  item("Loose Powder Azzura", 32000, "makeup", "images/makeup/azura.jpeg", "https://s.shopee.co.id/20y4LisXt1"),
  item("Sea Makeup Two way cake Perfect Coverage", 70000, "makeup", "images/makeup/seamekap.jpeg", "https://s.shopee.co.id/AAJm4rOcji"),
  item("Liquid Blush High Pigmented MAANGE", 39000, "makeup", "images/makeup/maange.jpeg", "https://s.shopee.co.id/3g6IL3foZl"),
  item("Focallure 3-IN-1 Facial Shaping Palette", 39000, "makeup", "images/makeup/focallure2.jpeg", "https://s.shopee.co.id/50bfvctQdL"),
  item("Wardah Lip Glasting Transferproof", 39000, "makeup", "images/makeup/wardah2.jpeg", "https://s.shopee.co.id/50bfvswNsg"),
  item("Fixing Spray Sea Makeup", 42000, "makeup", "images/makeup/fixing.jpeg", "https://https://s.shopee.co.id/3g6IRS96lNL"),
  item("Eyelash Mlen Diary", 25000, "makeup", "images/makeup/eyelash.jpeg", "https://s.shopee.co.id/5Av6Do4pmt"),
  item("Tone Up Cream SCORA", 33000, "skincare", "images/skincare/toneup.jpeg", "https://s.shopee.co.id/7AgAUCyo3N"),
  item("UV Sunscreen Serum SPF 50+ PA++ (2pcs)", 119000, "skincare", "images/skincare/serum.jpeg", "https://s.shopee.co.id/9pgvftvKOb"),
  item("Brightening Moisturizer Finally Found You!", 240000, "skincare", "images/skincare/moisturizer.jpeg", "https://s.shopee.co.id/2VuKwXG5TC"),
  item("dorskin Azeclair Light Moisturizer", 85000, "skincare", "images/skincare/moisturizer2.jpeg", "https://s.shopee.co.id/3LTRwwGsfQ"),
  item("Hyalucera Aqua Moisturizer THE ORIGINOTE", 35000, "skincare", "images/skincare/moisturizer3.jpeg", "https://s.shopee.co.id/60UD7vDAHw"),
  item("Emina Water Gel Moisturizer", 38000, "skincare", "images/skincare/moisturizer4.jpeg", "https://s.shopee.co.id/6L73cpULSm"),
  item("NPURE Cica Hydrating & Calming Toner", 45000, "skincare", "images/skincare/toner.jpeg", "https://s.shopee.co.id/1BOxTXa23o"),
  item("Facial Wash Scora", 39000, "skincare", "images/skincare/facialwash.jpeg", "https://s.shopee.co.id/qm75AWCls"),
  item("Blouse Wanita Rayon Premium", 119000, "outfit-wanita", "images/outfit-wanita/blouse.jpeg", "https://s.shopee.co.id/70MkSxqvE3"),
  item("Atasan Wanita Bordir Elegan", 60000, "outfit-wanita", "images/outfit-wanita/bordir.jpeg", "https://s.shopee.co.id/W9GjCbpNo"),
  item("Cardigan Wanita Bordir Flower", 40000, "outfit-wanita", "images/outfit-wanita/cardigan.jpeg", "https://s.shopee.co.id/1BOxWbTx87"),
  item("Pashmina Plisket Babydoll Ceruty", 35000, "outfit-wanita", "images/outfit-wanita/plisket.jpeg", "https://s.shopee.co.id/gSgnIvfdp"),
  item("Pashmina Kaos Meleyot", 25000, "outfit-wanita", "images/outfit-wanita/mleyot.jpeg", "https://s.shopee.co.id/5qAmwyoOum"),
  item("Pashmina Viscose Premium", 52000, "outfit-wanita", "images/outfit-wanita/viscose.jpeg", "https://s.shopee.co.id/30qbZtvkXv"),
  item("Segi Empat Paris Premium", 23000, "outfit-wanita", "images/outfit-wanita/paris.jpeg", "https://s.shopee.co.id/9AREvOn09N"),
  item("Segi Empat Motif Premium", 22000, "outfit-wanita", "images/outfit-wanita/motif.jpeg", "https://s.shopee.co.id/LpqPPZbeS"),
  item("Kaos Lengan Pendek Coklat Maple MTD 2718", 93000, "outfit-pria", "images/outfit-pria/troy.jpeg", "https://s.shopee.co.id/8Ks7uJTQR6"),
  item("Aerostreet Fear No One Kaos Pria Hitam T-shirt Cowok", 87000, "outfit-pria", "images/outfit-pria/aestro.jpeg", "https://s.shopee.co.id/AUwcUOIp43"),
  item("FURIEX-Sweater crewneck Meridian Knitwear Crewneck Pria", 88000, "outfit-pria", "images/outfit-pria/furiex.jpeg", "https://s.shopee.co.id/gSgmPVhHY"),
  item("Aerostreet Chasing Dreams Kaos Pria Hitam T-shirt Cowok Men", 87000, "outfit-pria", "images/outfit-pria/aestro2.jpeg", "https://s.shopee.co.id/5qAmwD44uq"),
  item("Dobujack Jacket Luca Black", 200000, "outfit-pria", "images/outfit-pria/jaket.jpeg", "https://s.shopee.co.id/9KkfHFjmeE"),
  item("Mallvose - Celana Pria Chino Premium Panjang", 80000, "outfit-pria", "images/outfit-pria/celana.jpeg", "https://s.shopee.co.id/gSgxxnHZq"),
  item("HOOLIGANS Long Cargo Pants Loose Fit", 160000, "outfit-pria", "images/outfit-pria/cargo.jpeg", "https://s.shopee.co.id/9ARF5jr1U5"),
  item("Qwertylife Workshirt Technical Olive", 132000, "outfit-pria", "images/outfit-pria/olive.jpeg", "https://id.shp.ee/xsZx5ReW")
];