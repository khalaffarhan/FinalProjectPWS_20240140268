// Data referensi: kategori & daerah
const categories = [
  { name: 'Makanan Berat', description: 'Hidangan utama yang mengenyangkan' },
  { name: 'Kudapan / Jajanan', description: 'Camilan dan kue tradisional' },
  { name: 'Minuman', description: 'Minuman tradisional dan segar' },
  { name: 'Sambal & Sambalan', description: 'Aneka sambal khas nusantara' },
  { name: 'Sup & Berkuah', description: 'Hidangan berkuah hangat' },
  { name: 'Gorengan', description: 'Hidangan yang digoreng' },
];

const regions = [
  { name: 'Aceh', island: 'Sumatra' },
  { name: 'Sumatra Barat', island: 'Sumatra' },
  { name: 'Sumatra Utara', island: 'Sumatra' },
  { name: 'Palembang', island: 'Sumatra' },
  { name: 'Betawi (Jakarta)', island: 'Jawa' },
  { name: 'Jawa Barat', island: 'Jawa' },
  { name: 'Jawa Tengah', island: 'Jawa' },
  { name: 'Yogyakarta', island: 'Jawa' },
  { name: 'Jawa Timur', island: 'Jawa' },
  { name: 'Bali', island: 'Bali & Nusa Tenggara' },
  { name: 'Lombok', island: 'Bali & Nusa Tenggara' },
  { name: 'Kalimantan Selatan', island: 'Kalimantan' },
  { name: 'Sulawesi Selatan', island: 'Sulawesi' },
  { name: 'Manado', island: 'Sulawesi' },
  { name: 'Maluku', island: 'Maluku & Papua' },
  { name: 'Papua', island: 'Maluku & Papua' },
];

const ingredients = [
  'Beras', 'Santan', 'Daun salam', 'Serai', 'Lengkuas', 'Daun jeruk',
  'Bawang merah', 'Bawang putih', 'Cabai merah', 'Cabai rawit', 'Kemiri',
  'Kunyit', 'Jahe', 'Terasi', 'Gula merah', 'Gula pasir', 'Garam',
  'Daging sapi', 'Daging ayam', 'Telur ayam', 'Ikan tongkol', 'Ikan teri',
  'Udang', 'Cumi-cumi', 'Tahu', 'Tempe', 'Kacang tanah', 'Kacang panjang',
  'Kentang', 'Wortel', 'Kol', 'Tauge', 'Mentimun', 'Tomat', 'Jeruk nipis',
  'Ketumbar', 'Merica', 'Pala', 'Kayu manis', 'Cengkeh', 'Asam jawa',
  'Minyak goreng', 'Tepung terigu', 'Tepung beras', 'Tepung tapioka',
  'Daun pisang', 'Daun kemangi', 'Daun singkong', 'Petai', 'Jengkol',
  'Kelapa parut', 'Mie kuning', 'Bihun', 'Kecap manis', 'Bumbu kacang',
  'Daun bawang', 'Seledri', 'Cabai hijau', 'Ebi (udang kering)',
];

module.exports = { categories, regions, ingredients };
