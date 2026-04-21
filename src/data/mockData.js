export const categories = [
  { id: 1, name: 'Skincare', icon: '🧴', count: 2450 },
  { id: 2, name: 'Makeup', icon: '💄', count: 1820 },
  { id: 3, name: 'Haircare', icon: '💇‍♀️', count: 980 },
  { id: 4, name: 'Bodycare', icon: '🧼', count: 760 },
  { id: 5, name: 'Fragrance', icon: '🌸', count: 540 },
  { id: 6, name: 'Tools', icon: '🪮', count: 320 },
  { id: 7, name: 'Supplement', icon: '💊', count: 190 },
];

export const sellers = [
  { id: 1, name: 'Glow Beauty Official', verified: true, rating: 4.9, products: 156, location: 'Jakarta', joined: '2025-01' },
  { id: 2, name: 'Aura Skincare', verified: true, rating: 4.8, products: 89, location: 'Bandung', joined: '2025-03' },
  { id: 3, name: 'K-Beauty Indonesia', verified: true, rating: 4.7, products: 234, location: 'Jakarta', joined: '2024-11' },
  { id: 4, name: 'Dewi Cosmetics', verified: true, rating: 4.9, products: 67, location: 'Surabaya', joined: '2025-06' },
  { id: 5, name: 'Nature Glow ID', verified: true, rating: 4.6, products: 45, location: 'Yogyakarta', joined: '2025-08' },
];

const imgBase = 'https://picsum.photos/seed';

export const products = [
  { id: 1, name: 'Hydrating Serum Niacinamide 10%', price: 189000, originalPrice: 250000, category: 'Skincare', sellerId: 1, rating: 4.9, sold: 3240, bpom: 'NA18210100123', halal: true, image: `${imgBase}/serum1/400/400`, images: [`${imgBase}/serum1/400/400`, `${imgBase}/serum1b/400/400`, `${imgBase}/serum1c/400/400`], desc: 'Serum wajah dengan Niacinamide 10% dan Zinc PCA untuk menyamarkan pori-pori, mengontrol minyak berlebih, dan mencerahkan kulit.', ingredients: 'Water, Niacinamide, Zinc PCA, Hyaluronic Acid, Glycerin, Panthenol' },
  { id: 2, name: 'Sunscreen SPF 50+ PA++++', price: 145000, originalPrice: null, category: 'Skincare', sellerId: 1, rating: 4.8, sold: 5670, bpom: 'NA18210200456', halal: true, image: `${imgBase}/sunscreen/400/400`, images: [`${imgBase}/sunscreen/400/400`], desc: 'Sunscreen ringan dengan broad spectrum protection SPF 50+ PA++++ yang tidak meninggalkan white cast.', ingredients: 'Water, Ethylhexyl Methoxycinnamate, Titanium Dioxide, Niacinamide' },
  { id: 3, name: 'Velvet Matte Lipstick - Rose Petal', price: 99000, originalPrice: 135000, category: 'Makeup', sellerId: 2, rating: 4.7, sold: 2100, bpom: 'NA18210300789', halal: true, image: `${imgBase}/lipstick/400/400`, images: [`${imgBase}/lipstick/400/400`], desc: 'Lipstik velvet matte dengan formula ringan dan tahan hingga 12 jam. Diperkaya vitamin E.', ingredients: 'Isododecane, Dimethicone, Trimethylsiloxysilicate, Vitamin E' },
  { id: 4, name: 'Centella Asiatica Moisturizer', price: 165000, originalPrice: 210000, category: 'Skincare', sellerId: 3, rating: 4.9, sold: 4320, bpom: 'NA18210400101', halal: false, image: `${imgBase}/moisturizer/400/400`, images: [`${imgBase}/moisturizer/400/400`], desc: 'Pelembab dengan Centella Asiatica dan Ceramide untuk menenangkan kulit sensitif dan memperkuat skin barrier.', ingredients: 'Water, Centella Asiatica Extract, Ceramide NP, Squalane, Panthenol' },
  { id: 5, name: 'Hair Growth Serum with Biotin', price: 225000, originalPrice: 299000, category: 'Haircare', sellerId: 4, rating: 4.6, sold: 890, bpom: 'NA18210500202', halal: true, image: `${imgBase}/hairserum/400/400`, images: [`${imgBase}/hairserum/400/400`], desc: 'Serum rambut dengan Biotin dan Caffeine untuk merangsang pertumbuhan rambut dan mengurangi kerontokan.', ingredients: 'Biotin, Caffeine, Argan Oil, Rosemary Extract, Keratin' },
  { id: 6, name: 'Cushion Foundation - Natural Beige', price: 199000, originalPrice: null, category: 'Makeup', sellerId: 2, rating: 4.8, sold: 1560, bpom: 'NA18210600303', halal: true, image: `${imgBase}/cushion/400/400`, images: [`${imgBase}/cushion/400/400`], desc: 'Cushion foundation dengan coverage medium-to-full dan hasil akhir dewy. SPF 30 PA++.', ingredients: 'Water, Cyclopentasiloxane, Titanium Dioxide, Niacinamide, Hyaluronic Acid' },
  { id: 7, name: 'Gentle Foam Cleanser', price: 89000, originalPrice: 120000, category: 'Skincare', sellerId: 5, rating: 4.5, sold: 7800, bpom: 'NA18210700404', halal: true, image: `${imgBase}/cleanser/400/400`, images: [`${imgBase}/cleanser/400/400`], desc: 'Pembersih wajah lembut dengan pH 5.5 yang cocok untuk semua jenis kulit termasuk kulit sensitif.', ingredients: 'Water, Coconut-derived Surfactants, Aloe Vera, Tea Tree Oil' },
  { id: 8, name: 'Retinol Night Cream 0.5%', price: 275000, originalPrice: 350000, category: 'Skincare', sellerId: 1, rating: 4.7, sold: 2340, bpom: 'NA18210800505', halal: false, image: `${imgBase}/retinol/400/400`, images: [`${imgBase}/retinol/400/400`], desc: 'Krim malam dengan Retinol 0.5% untuk anti-aging, mengurangi kerutan halus, dan memperbaiki tekstur kulit.', ingredients: 'Retinol, Squalane, Ceramide, Peptides, Vitamin C' },
  { id: 9, name: 'Body Lotion Shea Butter', price: 79000, originalPrice: null, category: 'Bodycare', sellerId: 4, rating: 4.6, sold: 3450, bpom: 'NA18210900606', halal: true, image: `${imgBase}/bodylotion/400/400`, images: [`${imgBase}/bodylotion/400/400`], desc: 'Losion tubuh dengan Shea Butter dan Vitamin E untuk kulit lembut dan terhidrasi sepanjang hari.', ingredients: 'Shea Butter, Vitamin E, Jojoba Oil, Aloe Vera, Glycerin' },
  { id: 10, name: 'Eyeshadow Palette - Sunset Glow', price: 245000, originalPrice: 320000, category: 'Makeup', sellerId: 3, rating: 4.8, sold: 1230, bpom: 'NA18211000707', halal: true, image: `${imgBase}/eyeshadow/400/400`, images: [`${imgBase}/eyeshadow/400/400`], desc: '12 warna eyeshadow dengan kombinasi matte, shimmer, dan glitter. Sangat pigmented dan mudah di-blend.', ingredients: 'Talc, Mica, Dimethicone, Iron Oxides, Titanium Dioxide' },
  { id: 11, name: 'AHA BHA Exfoliating Toner', price: 155000, originalPrice: 199000, category: 'Skincare', sellerId: 5, rating: 4.7, sold: 4560, bpom: 'NA18211100808', halal: true, image: `${imgBase}/toner/400/400`, images: [`${imgBase}/toner/400/400`], desc: 'Toner eksfoliasi dengan AHA 2% dan BHA 0.5% untuk mengangkat sel kulit mati dan mencegah komedo.', ingredients: 'Water, Glycolic Acid (AHA), Salicylic Acid (BHA), Niacinamide, Aloe Vera' },
  { id: 12, name: 'Perfume - Midnight Rose', price: 350000, originalPrice: 450000, category: 'Fragrance', sellerId: 2, rating: 4.9, sold: 670, bpom: 'NA18211200909', halal: false, image: `${imgBase}/perfume/400/400`, images: [`${imgBase}/perfume/400/400`], desc: 'Parfum premium dengan aroma floral oriental. Top notes: Rose, Bergamot. Heart: Jasmine, Peony. Base: Musk, Vanilla.', ingredients: 'Alcohol Denat, Fragrance, Rosa Damascena Extract' },
];

export const reviews = [
  { id: 1, productId: 1, user: 'Anisa R.', rating: 5, comment: 'Serum ini luar biasa! Kulit saya jadi lebih cerah dan pori-pori mengecil setelah 2 minggu pemakaian.', date: '2026-04-10' },
  { id: 2, productId: 1, user: 'Maya S.', rating: 5, comment: 'Teksturnya ringan, cepat meresap. Cocok untuk kulit berminyak saya. Sudah repurchase 3x!', date: '2026-04-05' },
  { id: 3, productId: 1, user: 'Dina P.', rating: 4, comment: 'Bagus sih tapi agak perih di kulit sensitif di awal pemakaian. Setelah 1 minggu sudah terbiasa.', date: '2026-03-28' },
  { id: 4, productId: 2, user: 'Rika W.', rating: 5, comment: 'Sunscreen terbaik! No white cast dan ga bikin kusam. Wajib repurchase!', date: '2026-04-12' },
  { id: 5, productId: 4, user: 'Lina T.', rating: 5, comment: 'Kulit saya yang sensitif dan kemerahan jadi tenang setelah pakai ini. Love!', date: '2026-04-08' },
];

export const orders = [
  { id: 'ZLN-20260418-001', date: '2026-04-18', status: 'shipped', items: [{ productId: 1, qty: 1 }, { productId: 2, qty: 2 }], total: 479000, sellerId: 1, tracking: 'JNE1234567890', address: 'Jl. Sudirman No. 123, Jakarta Selatan' },
  { id: 'ZLN-20260415-002', date: '2026-04-15', status: 'delivered', items: [{ productId: 3, qty: 1 }], total: 100000, sellerId: 2, tracking: 'JT9876543210', address: 'Jl. Braga No. 45, Bandung' },
  { id: 'ZLN-20260410-003', date: '2026-04-10', status: 'processing', items: [{ productId: 4, qty: 1 }, { productId: 7, qty: 1 }], total: 255000, sellerId: 3, tracking: null, address: 'Jl. Malioboro No. 78, Yogyakarta' },
];

export const verificationQueue = [
  { id: 1, sellerName: 'Beauty Lab ID', type: 'Brand Owner', submittedDate: '2026-04-19', status: 'pending', docs: ['KTP', 'NPWP', 'NIB', 'SIUP', 'Izin BPOM'] },
  { id: 2, sellerName: 'Skincare Murah', type: 'Reseller', submittedDate: '2026-04-18', status: 'in_review', docs: ['KTP', 'NPWP', 'Faktur Pembelian'] },
  { id: 3, sellerName: 'K-Glow Store', type: 'Distributor', submittedDate: '2026-04-17', status: 'need_info', docs: ['KTP', 'NPWP', 'NIB', 'Surat Penunjukan'] },
  { id: 4, sellerName: 'Natura Cosmetics', type: 'Brand Owner', submittedDate: '2026-04-16', status: 'approved', docs: ['KTP', 'NPWP', 'NIB', 'SIUP', 'Izin BPOM', 'Sertifikat Halal'] },
  { id: 5, sellerName: 'Fake Beauty', type: 'Reseller', submittedDate: '2026-04-15', status: 'rejected', docs: ['KTP', 'NPWP'] },
];

export const quizQuestions = [
  { id: 1, question: 'Bagaimana kondisi kulit wajah Anda di pagi hari?', options: ['Berminyak di seluruh wajah', 'Berminyak di T-zone saja', 'Normal, tidak berminyak/kering', 'Kering dan terasa kencang', 'Kemerahan dan mudah iritasi'] },
  { id: 2, question: 'Apa masalah kulit utama Anda?', options: ['Jerawat & komedo', 'Pori-pori besar', 'Flek hitam & hiperpigmentasi', 'Kerutan & tanda penuaan', 'Kulit kusam'] },
  { id: 3, question: 'Seberapa sering kulit Anda terasa kering?', options: ['Tidak pernah', 'Kadang-kadang', 'Sering', 'Selalu'] },
  { id: 4, question: 'Apakah kulit Anda sensitif terhadap produk baru?', options: ['Ya, sering kemerahan/iritasi', 'Kadang-kadang', 'Jarang', 'Tidak pernah'] },
];

export const formatPrice = (price) => {
  return 'Rp ' + price.toLocaleString('id-ID');
};
