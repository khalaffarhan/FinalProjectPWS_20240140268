// Setiap resep: name, category, region, description, difficulty, cook_time, serving, is_spicy, steps, ingredients [{name, quantity, unit}]
const recipes = [
  {
    name: 'Rendang Daging Sapi', category: 'Makanan Berat', region: 'Sumatra Barat',
    description: 'Hidangan daging sapi yang dimasak lama dengan santan dan rempah hingga kering dan berwarna kehitaman.',
    difficulty: 'sulit', cook_time_minutes: 240, serving_size: 6, is_spicy: true,
    steps: '1. Haluskan bawang merah, bawang putih, cabai, kunyit, jahe, kemiri.\n2. Tumis bumbu halus dengan serai, lengkuas, daun jeruk hingga harum.\n3. Masukkan daging, aduk rata.\n4. Tuang santan, masak dengan api kecil sambil sesekali diaduk selama 3-4 jam hingga kuah mengering dan berwarna gelap.\n5. Angkat setelah rendang berubah warna kecoklatan pekat.',
    ingredients: [['Daging sapi','1','kg'],['Santan','1','liter'],['Cabai merah','15','buah'],['Bawang merah','10','siung'],['Bawang putih','6','siung'],['Kunyit','3','cm'],['Jahe','3','cm'],['Lengkuas','5','cm'],['Serai','3','batang'],['Daun jeruk','5','lembar']]
  },
  {
    name: 'Sate Padang', category: 'Makanan Berat', region: 'Sumatra Barat',
    description: 'Sate daging sapi dengan kuah kental berwarna kuning kecoklatan yang gurih pedas.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 4, is_spicy: true,
    steps: '1. Rebus daging sapi hingga empuk, sisihkan air rebusan.\n2. Tumis bumbu halus hingga harum, campur dengan tepung beras dan air kaldu.\n3. Masak kuah hingga mengental.\n4. Tusuk daging, bakar sebentar.\n5. Siram kuah kental di atas sate, sajikan dengan ketupat.',
    ingredients: [['Daging sapi','500','gram'],['Tepung beras','3','sdm'],['Cabai merah','8','buah'],['Bawang putih','4','siung'],['Ketumbar','1','sdt'],['Kunyit','2','cm']]
  },
  {
    name: 'Gulai Ikan Patin', category: 'Sup & Berkuah', region: 'Sumatra Barat',
    description: 'Gulai ikan patin bersantan dengan kuah kuning kental dan aroma rempah yang kuat.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 4, is_spicy: true,
    steps: '1. Haluskan bumbu, tumis hingga harum.\n2. Tuang santan, masak hingga mendidih.\n3. Masukkan ikan patin, masak hingga matang dan bumbu meresap.',
    ingredients: [['Ikan tongkol','500','gram'],['Santan','500','ml'],['Kunyit','3','cm'],['Cabai merah','6','buah'],['Bawang merah','6','siung'],['Serai','2','batang']]
  },
  {
    name: 'Nasi Goreng Kampung', category: 'Makanan Berat', region: 'Betawi (Jakarta)',
    description: 'Nasi goreng sederhana dengan bumbu khas rumahan dan taburan bawang goreng.',
    difficulty: 'mudah', cook_time_minutes: 20, serving_size: 2, is_spicy: true,
    steps: '1. Tumis bawang putih dan cabai hingga harum.\n2. Masukkan telur, orak-arik.\n3. Masukkan nasi putih, aduk rata dengan kecap manis dan garam.\n4. Sajikan dengan bawang goreng.',
    ingredients: [['Beras','2','piring (nasi)'],['Telur ayam','2','butir'],['Bawang putih','3','siung'],['Cabai rawit','5','buah'],['Kecap manis','2','sdm']]
  },
  {
    name: 'Soto Betawi', category: 'Sup & Berkuah', region: 'Betawi (Jakarta)',
    description: 'Soto berkuah santan dan susu dengan potongan daging dan jeroan sapi.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 4, is_spicy: false,
    steps: '1. Rebus daging sapi hingga empuk.\n2. Tumis bumbu halus, masukkan ke kaldu.\n3. Tambahkan santan dan susu, masak hingga mendidih.\n4. Sajikan dengan kentang goreng dan emping.',
    ingredients: [['Daging sapi','500','gram'],['Santan','400','ml'],['Bawang putih','5','siung'],['Kemiri','4','butir'],['Pala','1/4','sdt'],['Kentang','2','buah']]
  },
  {
    name: 'Kerak Telor', category: 'Kudapan / Jajanan', region: 'Betawi (Jakarta)',
    description: 'Jajanan khas Betawi berbahan dasar beras ketan dan telur yang dipanggang.',
    difficulty: 'sedang', cook_time_minutes: 25, serving_size: 1, is_spicy: false,
    steps: '1. Rendam beras ketan semalaman, masak setengah matang.\n2. Tuang telur di atas wajan datar bersama ketan.\n3. Panggang di atas bara api hingga matang dan kering.\n4. Taburi kelapa sangrai dan bawang goreng.',
    ingredients: [['Beras','200','gram'],['Telur ayam','2','butir'],['Kelapa parut','50','gram'],['Ebi (udang kering)','20','gram']]
  },
  {
    name: 'Kupat Tahu Betawi', category: 'Makanan Berat', region: 'Betawi (Jakarta)',
    description: 'Ketupat dan tahu goreng disiram bumbu kacang manis pedas.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 3, is_spicy: true,
    steps: '1. Goreng tahu hingga kecoklatan.\n2. Haluskan bumbu kacang dengan cabai dan gula merah.\n3. Campur ketupat, tahu, dan siram bumbu kacang.\n4. Taburi bawang goreng dan kerupuk.',
    ingredients: [['Tahu','200','gram'],['Kacang tanah','100','gram'],['Cabai rawit','5','buah'],['Gula merah','2','sdm'],['Kecap manis','2','sdm']]
  },
  {
    name: 'Gudeg Yogyakarta', category: 'Makanan Berat', region: 'Yogyakarta',
    description: 'Nangka muda dimasak lama dengan santan dan gula merah hingga berwarna coklat.',
    difficulty: 'sulit', cook_time_minutes: 300, serving_size: 6, is_spicy: false,
    steps: '1. Rebus nangka muda dengan daun jati atau daun salam.\n2. Haluskan bumbu, tumis, masukkan ke rebusan nangka.\n3. Tambahkan santan dan gula merah.\n4. Masak dengan api kecil selama 4-5 jam hingga bumbu meresap dan warna kecoklatan.',
    ingredients: [['Santan','1','liter'],['Gula merah','200','gram'],['Bawang merah','8','siung'],['Bawang putih','5','siung'],['Daun salam','4','lembar'],['Lengkuas','3','cm']]
  },
  {
    name: 'Bakpia Pathok', category: 'Kudapan / Jajanan', region: 'Yogyakarta',
    description: 'Kue kering berisi kacang hijau manis dengan kulit yang berlapis-lapis.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 20, is_spicy: false,
    steps: '1. Rebus kacang hijau hingga empuk, haluskan dengan gula.\n2. Buat adonan kulit dari tepung terigu dan minyak.\n3. Bungkus isian kacang hijau dengan kulit.\n4. Panggang hingga kecoklatan.',
    ingredients: [['Tepung terigu','300','gram'],['Kacang tanah','200','gram'],['Gula pasir','150','gram'],['Minyak goreng','100','ml']]
  },
  {
    name: 'Sate Klathak', category: 'Makanan Berat', region: 'Yogyakarta',
    description: 'Sate kambing yang ditusuk dengan jeruji besi dan dibakar sederhana dengan garam.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 3, is_spicy: false,
    steps: '1. Potong daging kambing dadu, tusuk dengan jeruji besi.\n2. Lumuri garam dan sedikit minyak.\n3. Bakar di atas bara api hingga matang merata.\n4. Sajikan dengan kuah gulai encer sebagai pelengkap.',
    ingredients: [['Daging sapi','500','gram'],['Garam','1','sdt'],['Bawang putih','3','siung'],['Minyak goreng','2','sdm']]
  },
  {
    name: 'Gado-Gado Jawa Barat', category: 'Makanan Berat', region: 'Jawa Barat',
    description: 'Sayuran rebus dengan siraman bumbu kacang khas, dilengkapi lontong dan kerupuk.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 3, is_spicy: true,
    steps: '1. Rebus sayuran (kacang panjang, tauge, kol) hingga matang.\n2. Haluskan kacang tanah, cabai, gula merah, dan asam jawa untuk bumbu.\n3. Campur sayuran, telur rebus, tahu, tempe dengan siraman bumbu kacang.',
    ingredients: [['Kacang panjang','100','gram'],['Tauge','100','gram'],['Kol','100','gram'],['Kacang tanah','150','gram'],['Tahu','100','gram'],['Tempe','100','gram'],['Telur ayam','2','butir']]
  },
  {
    name: 'Karedok', category: 'Makanan Berat', region: 'Jawa Barat',
    description: 'Salad sayuran mentah khas Sunda dengan bumbu kacang segar.',
    difficulty: 'mudah', cook_time_minutes: 20, serving_size: 3, is_spicy: true,
    steps: '1. Potong sayuran mentah (mentimun, kacang panjang, kol, tauge).\n2. Haluskan bumbu kacang dengan cabai, terasi, gula merah, dan kencur.\n3. Campur sayuran dengan bumbu kacang, aduk rata.',
    ingredients: [['Mentimun','1','buah'],['Kacang panjang','100','gram'],['Kacang tanah','150','gram'],['Cabai rawit','6','buah'],['Terasi','1','sdt'],['Gula merah','1','sdm']]
  },
  {
    name: 'Batagor Bandung', category: 'Gorengan', region: 'Jawa Barat',
    description: 'Bakso tahu goreng yang disajikan dengan bumbu kacang dan kecap.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 4, is_spicy: true,
    steps: '1. Campur ikan tenggiri giling dengan tepung tapioka, buat adonan.\n2. Isi ke dalam tahu dan kulit pangsit, goreng hingga kecoklatan.\n3. Sajikan dengan bumbu kacang dan kecap.',
    ingredients: [['Tahu','200','gram'],['Tepung tapioka','100','gram'],['Ikan tongkol','200','gram'],['Kacang tanah','100','gram'],['Bawang putih','3','siung']]
  },
  {
    name: 'Nasi Liwet Sunda', category: 'Makanan Berat', region: 'Jawa Barat',
    description: 'Nasi gurih yang dimasak bersama santan, serai, dan daun salam.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 5, is_spicy: false,
    steps: '1. Cuci beras, masukkan ke dalam panci bersama santan, serai, daun salam, dan garam.\n2. Masak hingga air menyusut.\n3. Kukus hingga nasi matang sempurna.',
    ingredients: [['Beras','500','gram'],['Santan','300','ml'],['Serai','2','batang'],['Daun salam','3','lembar'],['Garam','1','sdt']]
  },
  {
    name: 'Gudeg Manggar', category: 'Makanan Berat', region: 'Jawa Tengah',
    description: 'Varian gudeg yang menggunakan bunga kelapa muda (manggar) sebagai bahan utama.',
    difficulty: 'sulit', cook_time_minutes: 240, serving_size: 5, is_spicy: false,
    steps: '1. Rebus manggar hingga empuk.\n2. Tumis bumbu halus dan campurkan ke rebusan manggar.\n3. Tambahkan santan dan gula merah, masak hingga meresap.',
    ingredients: [['Santan','500','ml'],['Gula merah','150','gram'],['Bawang merah','6','siung'],['Bawang putih','4','siung'],['Daun salam','3','lembar']]
  },
  {
    name: 'Lumpia Semarang', category: 'Gorengan', region: 'Jawa Tengah',
    description: 'Lumpia berisi rebung, telur, dan udang, digulung dengan kulit tipis lalu digoreng.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 6, is_spicy: false,
    steps: '1. Tumis bawang putih, masukkan rebung, udang, dan telur orak-arik.\n2. Bumbui dengan garam dan merica.\n3. Bungkus isian dengan kulit lumpia, goreng hingga kecoklatan.',
    ingredients: [['Tepung terigu','200','gram'],['Udang','150','gram'],['Telur ayam','2','butir'],['Bawang putih','3','siung'],['Merica','1/2','sdt']]
  },
  {
    name: 'Tahu Gimbal', category: 'Makanan Berat', region: 'Jawa Tengah',
    description: 'Tahu goreng dan bakwan udang disiram bumbu kacang khas Semarang.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 3, is_spicy: true,
    steps: '1. Goreng tahu dan buat bakwan udang (gimbal).\n2. Haluskan bumbu kacang dengan cabai dan kecap.\n3. Sajikan tahu dan gimbal dengan siraman bumbu kacang serta lontong.',
    ingredients: [['Tahu','200','gram'],['Udang','100','gram'],['Tepung terigu','100','gram'],['Kacang tanah','100','gram'],['Cabai rawit','5','buah']]
  },
  {
    name: 'Sup Senerek', category: 'Sup & Berkuah', region: 'Jawa Tengah',
    description: 'Sup kacang merah dengan sayuran dan daging, khas Magelang.',
    difficulty: 'mudah', cook_time_minutes: 60, serving_size: 4, is_spicy: false,
    steps: '1. Rebus kacang merah hingga empuk.\n2. Tumis bumbu, masukkan daging dan air kaldu.\n3. Tambahkan wortel, kentang, dan kacang merah, masak hingga matang.',
    ingredients: [['Kacang tanah','150','gram'],['Daging sapi','200','gram'],['Wortel','2','buah'],['Kentang','2','buah'],['Bawang putih','3','siung']]
  },
  {
    name: 'Rawon Surabaya', category: 'Sup & Berkuah', region: 'Jawa Timur',
    description: 'Sup daging berkuah hitam pekat dari kluwek dengan aroma rempah yang khas.',
    difficulty: 'sedang', cook_time_minutes: 120, serving_size: 5, is_spicy: true,
    steps: '1. Rebus daging sapi hingga empuk.\n2. Haluskan bumbu bersama kluwek, tumis hingga harum.\n3. Masukkan bumbu ke kaldu daging, masak hingga kuah berwarna hitam pekat.\n4. Sajikan dengan tauge dan sambal.',
    ingredients: [['Daging sapi','500','gram'],['Bawang merah','8','siung'],['Bawang putih','5','siung'],['Kunyit','2','cm'],['Serai','2','batang'],['Tauge','100','gram']]
  },
  {
    name: 'Rujak Cingur', category: 'Makanan Berat', region: 'Jawa Timur',
    description: 'Salad khas Surabaya berisi cingur (mulut sapi), sayuran, dan bumbu petis.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 3, is_spicy: true,
    steps: '1. Rebus cingur hingga empuk, potong-potong.\n2. Haluskan bumbu petis, kacang tanah, cabai, dan gula merah.\n3. Campur cingur, sayuran, tahu, tempe dengan bumbu petis.',
    ingredients: [['Kacang tanah','100','gram'],['Cabai rawit','6','buah'],['Gula merah','2','sdm'],['Tahu','100','gram'],['Tempe','100','gram'],['Kacang panjang','100','gram']]
  },
  {
    name: 'Lontong Balap', category: 'Makanan Berat', region: 'Jawa Timur',
    description: 'Lontong dengan tauge, lentho, dan tahu disiram kuah petis manis pedas.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 3, is_spicy: true,
    steps: '1. Rebus tauge sebentar.\n2. Goreng lentho (kacang tolo yang dihaluskan).\n3. Susun lontong, tauge, tahu, lentho, siram kuah petis dan sambal.',
    ingredients: [['Beras','300','gram'],['Tauge','150','gram'],['Tahu','100','gram'],['Kacang tanah','100','gram'],['Cabai rawit','5','buah']]
  },
  {
    name: 'Mie Aceh', category: 'Makanan Berat', region: 'Aceh',
    description: 'Mie kuning tebal yang dimasak dengan bumbu rempah kaya rasa dan pedas.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 3, is_spicy: true,
    steps: '1. Haluskan bumbu, tumis hingga harum.\n2. Masukkan daging/udang, masak hingga matang.\n3. Masukkan mie kuning dan sedikit air, aduk hingga bumbu merata.\n4. Sajikan dengan acar dan emping.',
    ingredients: [['Mie kuning','300','gram'],['Udang','150','gram'],['Cabai merah','8','buah'],['Bawang merah','6','siung'],['Bawang putih','4','siung'],['Kol','50','gram']]
  },
  {
    name: 'Gulai Kambing Aceh', category: 'Sup & Berkuah', region: 'Aceh',
    description: 'Gulai kambing dengan kuah santan kental dan rempah khas Aceh yang kuat.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 5, is_spicy: true,
    steps: '1. Tumis bumbu halus dengan rempah utuh hingga harum.\n2. Masukkan daging kambing, aduk hingga berubah warna.\n3. Tuang santan, masak dengan api kecil hingga daging empuk.',
    ingredients: [['Daging sapi','500','gram'],['Santan','500','ml'],['Cabai merah','10','buah'],['Kayu manis','1','batang'],['Cengkeh','3','butir'],['Pala','1/4','sdt']]
  },
  {
    name: 'Sie Reuboh', category: 'Makanan Berat', region: 'Aceh',
    description: 'Daging sapi rebus dengan bumbu cuka aren dan rempah, khas Aceh Besar.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 4, is_spicy: true,
    steps: '1. Rebus daging dengan bumbu halus dan cuka aren.\n2. Masak hingga air menyusut dan daging empuk.\n3. Tambahkan minyak kelapa, masak hingga kering.',
    ingredients: [['Daging sapi','500','gram'],['Cabai merah','8','buah'],['Bawang merah','6','siung'],['Jahe','3','cm'],['Kunyit','2','cm']]
  },
  {
    name: 'Bika Ambon', category: 'Kudapan / Jajanan', region: 'Sumatra Utara',
    description: 'Kue bertekstur berongga dengan aroma pandan dan rasa manis legit.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 8, is_spicy: false,
    steps: '1. Campur tepung tapioka, santan, telur, dan gula, diamkan beberapa jam.\n2. Panggang adonan dengan api atas hingga berongga dan matang.',
    ingredients: [['Tepung tapioka','250','gram'],['Santan','300','ml'],['Telur ayam','4','butir'],['Gula pasir','200','gram']]
  },
  {
    name: 'Saksang', category: 'Makanan Berat', region: 'Sumatra Utara',
    description: 'Olahan daging babi/sapi dengan bumbu andaliman khas Batak yang pedas menggigit.',
    difficulty: 'sedang', cook_time_minutes: 90, serving_size: 5, is_spicy: true,
    steps: '1. Tumis bumbu halus dengan andaliman hingga harum.\n2. Masukkan daging, masak hingga berubah warna.\n3. Tambahkan sedikit air, masak hingga bumbu meresap dan daging empuk.',
    ingredients: [['Daging sapi','500','gram'],['Cabai merah','8','buah'],['Bawang merah','6','siung'],['Jahe','3','cm'],['Serai','2','batang']]
  },
  {
    name: 'Arsik Ikan Mas', category: 'Sup & Berkuah', region: 'Sumatra Utara',
    description: 'Ikan mas bumbu kuning khas Batak dengan andaliman dan kacang panjang.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 4, is_spicy: true,
    steps: '1. Susun bumbu halus dan kacang panjang di dasar panci.\n2. Letakkan ikan di atasnya, tambahkan air secukupnya.\n3. Masak dengan api kecil hingga air menyusut dan bumbu meresap.',
    ingredients: [['Ikan tongkol','1','ekor'],['Kacang panjang','100','gram'],['Kunyit','3','cm'],['Cabai merah','6','buah'],['Bawang merah','5','siung']]
  },
  {
    name: 'Pempek Palembang', category: 'Kudapan / Jajanan', region: 'Palembang',
    description: 'Olahan ikan dan tepung sagu yang direbus lalu digoreng, disajikan dengan kuah cuko.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 6, is_spicy: true,
    steps: '1. Campur ikan giling dengan tepung tapioka dan air, uleni hingga kalis.\n2. Bentuk adonan, rebus hingga mengapung.\n3. Goreng sebentar, sajikan dengan kuah cuko (gula merah, cabai, asam jawa).',
    ingredients: [['Ikan tongkol','300','gram'],['Tepung tapioka','200','gram'],['Gula merah','150','gram'],['Cabai rawit','8','buah'],['Asam jawa','2','sdm']]
  },
  {
    name: 'Tekwan', category: 'Sup & Berkuah', region: 'Palembang',
    description: 'Sup bakso ikan dengan kuah kaldu udang bening, jamur kuping, dan bengkuang.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 4, is_spicy: false,
    steps: '1. Buat kaldu udang, didihkan.\n2. Bentuk adonan ikan tapioka jadi bulatan kecil, rebus dalam kaldu.\n3. Tambahkan jamur, bengkuang, dan bihun.',
    ingredients: [['Ikan tongkol','200','gram'],['Tepung tapioka','100','gram'],['Udang','100','gram'],['Bihun','50','gram']]
  },
  {
    name: 'Mie Celor', category: 'Makanan Berat', region: 'Palembang',
    description: 'Mie kuning dengan kuah santan kental berbumbu udang, disajikan dengan telur rebus.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 3, is_spicy: false,
    steps: '1. Buat kuah dari santan dan kaldu udang, kentalkan dengan tepung.\n2. Rebus mie kuning sebentar.\n3. Siram mie dengan kuah santan, tambahkan telur rebus dan tauge.',
    ingredients: [['Mie kuning','300','gram'],['Santan','400','ml'],['Udang','150','gram'],['Telur ayam','2','butir'],['Tauge','50','gram']]
  },
  {
    name: 'Ayam Betutu', category: 'Makanan Berat', region: 'Bali',
    description: 'Ayam utuh yang dibumbui base genep khas Bali lalu dipanggang atau dikukus lama.',
    difficulty: 'sulit', cook_time_minutes: 180, serving_size: 5, is_spicy: true,
    steps: '1. Haluskan bumbu base genep (bawang, cabai, kunyit, kencur, dsb).\n2. Lumuri ayam dengan bumbu, sisipkan di dalam rongga ayam.\n3. Bungkus daun pisang, kukus atau panggang hingga matang meresap 3 jam.',
    ingredients: [['Daging ayam','1','ekor'],['Cabai merah','10','buah'],['Bawang merah','8','siung'],['Kunyit','3','cm'],['Jahe','3','cm'],['Serai','3','batang']]
  },
  {
    name: 'Lawar Bali', category: 'Makanan Berat', region: 'Bali',
    description: 'Campuran sayur, kelapa parut, dan daging cincang dengan bumbu khas Bali.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 4, is_spicy: true,
    steps: '1. Rebus kacang panjang, iris halus.\n2. Sangrai kelapa parut dengan bumbu halus.\n3. Campur semua bahan dengan daging cincang matang, aduk rata.',
    ingredients: [['Kacang panjang','200','gram'],['Kelapa parut','150','gram'],['Daging ayam','200','gram'],['Cabai rawit','6','buah'],['Bawang merah','5','siung']]
  },
  {
    name: 'Sate Lilit', category: 'Makanan Berat', region: 'Bali',
    description: 'Sate berbahan ikan cincang dibumbui rempah dan dililitkan pada batang serai.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 4, is_spicy: true,
    steps: '1. Campur ikan cincang dengan kelapa parut dan bumbu halus.\n2. Lilitkan adonan pada batang serai.\n3. Panggang di atas bara api hingga matang.',
    ingredients: [['Ikan tongkol','300','gram'],['Kelapa parut','100','gram'],['Serai','8','batang'],['Cabai merah','6','buah'],['Kunyit','2','cm']]
  },
  {
    name: 'Ayam Taliwang', category: 'Makanan Berat', region: 'Lombok',
    description: 'Ayam bakar khas Lombok dengan bumbu pedas menyengat berwarna merah.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 3, is_spicy: true,
    steps: '1. Bakar ayam setengah matang.\n2. Haluskan cabai, bawang, tomat, dan terasi.\n3. Tumis bumbu, lumuri ke ayam, bakar kembali hingga matang dan meresap.',
    ingredients: [['Daging ayam','1','ekor'],['Cabai merah','15','buah'],['Bawang merah','8','siung'],['Tomat','2','buah'],['Terasi','1','sdt']]
  },
  {
    name: 'Plecing Kangkung', category: 'Makanan Berat', region: 'Lombok',
    description: 'Kangkung rebus disiram sambal tomat pedas segar khas Lombok.',
    difficulty: 'mudah', cook_time_minutes: 20, serving_size: 3, is_spicy: true,
    steps: '1. Rebus kangkung sebentar, tiriskan.\n2. Haluskan cabai, tomat, terasi, dan garam.\n3. Siram sambal di atas kangkung, sajikan dengan kacang tanah goreng.',
    ingredients: [['Daun singkong','200','gram'],['Cabai rawit','8','buah'],['Tomat','2','buah'],['Terasi','1','sdt'],['Kacang tanah','50','gram']]
  },
  {
    name: 'Soto Banjar', category: 'Sup & Berkuah', region: 'Kalimantan Selatan',
    description: 'Soto ayam berkuah bening dengan rempah khas dan taburan bihun serta telur.',
    difficulty: 'mudah', cook_time_minutes: 60, serving_size: 4, is_spicy: false,
    steps: '1. Rebus ayam dengan rempah hingga matang, suwir dagingnya.\n2. Tumis bumbu halus, masukkan ke kaldu ayam.\n3. Sajikan dengan suwiran ayam, telur rebus, bihun, dan perkedel kentang.',
    ingredients: [['Daging ayam','500','gram'],['Bawang putih','5','siung'],['Pala','1/4','sdt'],['Cengkeh','3','butir'],['Kentang','2','buah'],['Telur ayam','2','butir']]
  },
  {
    name: 'Ketupat Kandangan', category: 'Makanan Berat', region: 'Kalimantan Selatan',
    description: 'Ketupat dengan kuah santan berisi ikan gabus atau haruan khas Kandangan.',
    difficulty: 'sedang', cook_time_minutes: 60, serving_size: 4, is_spicy: false,
    steps: '1. Panggang ikan hingga matang, suwir.\n2. Masak kuah santan dengan bumbu halus.\n3. Sajikan ketupat dengan kuah santan dan suwiran ikan panggang.',
    ingredients: [['Ikan tongkol','300','gram'],['Santan','400','ml'],['Bawang merah','6','siung'],['Kunyit','2','cm'],['Beras','300','gram']]
  },
  {
    name: 'Coto Makassar', category: 'Sup & Berkuah', region: 'Sulawesi Selatan',
    description: 'Sup daging dan jeroan sapi dengan kuah kacang tanah yang khas dari Makassar.',
    difficulty: 'sedang', cook_time_minutes: 120, serving_size: 5, is_spicy: false,
    steps: '1. Rebus daging dan jeroan hingga empuk.\n2. Haluskan kacang tanah sangrai bersama bumbu lain.\n3. Campurkan bumbu ke kaldu, masak hingga mendidih dan kental.',
    ingredients: [['Daging sapi','500','gram'],['Kacang tanah','100','gram'],['Bawang putih','5','siung'],['Ketumbar','1','sdt'],['Serai','2','batang']]
  },
  {
    name: 'Pallubasa', category: 'Sup & Berkuah', region: 'Sulawesi Selatan',
    description: 'Sup daging sapi dengan kuah kelapa sangrai yang gurih dan kental.',
    difficulty: 'sedang', cook_time_minutes: 100, serving_size: 4, is_spicy: true,
    steps: '1. Rebus daging sapi hingga empuk.\n2. Sangrai kelapa parut hingga kecoklatan, haluskan.\n3. Campurkan kelapa sangrai dan bumbu ke kaldu, masak hingga kuah mengental.',
    ingredients: [['Daging sapi','500','gram'],['Kelapa parut','100','gram'],['Bawang merah','6','siung'],['Cabai merah','6','buah'],['Ketumbar','1','sdt']]
  },
  {
    name: 'Sop Konro', category: 'Sup & Berkuah', region: 'Sulawesi Selatan',
    description: 'Sup iga sapi berkuah hitam kecoklatan dengan rempah keluak, khas Makassar.',
    difficulty: 'sedang', cook_time_minutes: 120, serving_size: 4, is_spicy: false,
    steps: '1. Rebus iga sapi hingga empuk.\n2. Haluskan bumbu bersama keluak, tumis hingga harum.\n3. Masukkan bumbu ke rebusan iga, masak hingga kuah berwarna gelap dan meresap.',
    ingredients: [['Daging sapi','600','gram'],['Bawang merah','6','siung'],['Bawang putih','4','siung'],['Ketumbar','1','sdt'],['Pala','1/4','sdt']]
  },
  {
    name: 'Tinutuan (Bubur Manado)', category: 'Makanan Berat', region: 'Manado',
    description: 'Bubur sayur khas Manado dengan campuran labu, jagung, dan aneka sayuran.',
    difficulty: 'mudah', cook_time_minutes: 40, serving_size: 4, is_spicy: false,
    steps: '1. Rebus beras dengan labu kuning hingga lunak.\n2. Tambahkan jagung, kangkung, dan daun kemangi.\n3. Masak hingga menjadi bubur kental, sajikan dengan sambal dan ikan asin.',
    ingredients: [['Beras','150','gram'],['Kentang','2','buah'],['Daun kemangi','20','gram'],['Daun singkong','100','gram']]
  },
  {
    name: 'Woku Ikan', category: 'Sup & Berkuah', region: 'Manado',
    description: 'Ikan bumbu woku dengan rempah segar seperti daun kemangi dan daun jeruk.',
    difficulty: 'sedang', cook_time_minutes: 40, serving_size: 3, is_spicy: true,
    steps: '1. Haluskan bumbu woku (cabai, bawang, kunyit, jahe).\n2. Tumis bumbu hingga harum, masukkan air sedikit.\n3. Masukkan ikan dan daun kemangi, masak hingga matang.',
    ingredients: [['Ikan tongkol','500','gram'],['Cabai merah','10','buah'],['Bawang merah','6','siung'],['Kunyit','2','cm'],['Daun kemangi','15','gram'],['Daun jeruk','4','lembar']]
  },
  {
    name: 'Papeda', category: 'Makanan Berat', region: 'Papua',
    description: 'Bubur sagu kental khas Papua yang disantap bersama kuah ikan kuning.',
    difficulty: 'sedang', cook_time_minutes: 30, serving_size: 4, is_spicy: false,
    steps: '1. Larutkan tepung sagu dengan air dingin.\n2. Tuang air mendidih sambil diaduk cepat hingga mengental dan bening.\n3. Sajikan dengan kuah ikan kuning.',
    ingredients: [['Tepung tapioka','200','gram'],['Ikan tongkol','300','gram'],['Kunyit','2','cm'],['Bawang merah','5','siung']]
  },
  {
    name: 'Ikan Bakar Manokwari', category: 'Makanan Berat', region: 'Papua',
    description: 'Ikan bakar dengan sambal khas Papua yang pedas dan segar.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 3, is_spicy: true,
    steps: '1. Bakar ikan hingga matang.\n2. Haluskan cabai, bawang, dan tomat untuk sambal.\n3. Siram sambal segar di atas ikan bakar.',
    ingredients: [['Ikan tongkol','1','ekor'],['Cabai rawit','15','buah'],['Bawang merah','6','siung'],['Tomat','2','buah'],['Jeruk nipis','1','buah']]
  },
  {
    name: 'Ikan Kuah Kuning Maluku', category: 'Sup & Berkuah', region: 'Maluku',
    description: 'Ikan dengan kuah kuning segar berisi kunyit, serai, dan daun kemangi.',
    difficulty: 'mudah', cook_time_minutes: 35, serving_size: 3, is_spicy: true,
    steps: '1. Haluskan kunyit, bawang, dan cabai.\n2. Rebus air dengan bumbu halus dan serai hingga mendidih.\n3. Masukkan ikan dan daun kemangi, masak hingga matang.',
    ingredients: [['Ikan tongkol','500','gram'],['Kunyit','3','cm'],['Cabai rawit','8','buah'],['Serai','2','batang'],['Daun kemangi','15','gram']]
  },
  {
    name: 'Sagu Lempeng', category: 'Kudapan / Jajanan', region: 'Maluku',
    description: 'Kue kering dari tepung sagu yang dipanggang dalam cetakan tradisional.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 10, is_spicy: false,
    steps: '1. Ayak tepung sagu kering.\n2. Padatkan ke dalam cetakan forna.\n3. Panggang di atas bara api hingga kering dan renyah.',
    ingredients: [['Tepung tapioka','300','gram']]
  },
  {
    name: 'Klepon', category: 'Kudapan / Jajanan', region: 'Jawa Tengah',
    description: 'Bola ketan berisi gula merah cair, dibalut kelapa parut.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 15, is_spicy: false,
    steps: '1. Uleni tepung ketan dengan air dan pewarna hijau alami.\n2. Isi dengan gula merah, bulatkan.\n3. Rebus hingga mengapung, gulingkan di kelapa parut.',
    ingredients: [['Tepung beras','250','gram'],['Gula merah','150','gram'],['Kelapa parut','100','gram']]
  },
  {
    name: 'Onde-Onde', category: 'Kudapan / Jajanan', region: 'Jawa Timur',
    description: 'Bola tepung ketan berisi kacang hijau, dibalut wijen dan digoreng.',
    difficulty: 'sedang', cook_time_minutes: 45, serving_size: 12, is_spicy: false,
    steps: '1. Rebus kacang hijau, haluskan dengan gula sebagai isian.\n2. Buat adonan kulit dari tepung ketan.\n3. Isi, bulatkan, gulingkan wijen, goreng hingga matang.',
    ingredients: [['Tepung beras','250','gram'],['Kacang tanah','150','gram'],['Gula pasir','100','gram']]
  },
  {
    name: 'Es Cendol', category: 'Minuman', region: 'Jawa Barat',
    description: 'Minuman segar dari tepung beras hijau dengan santan dan gula merah cair.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 4, is_spicy: false,
    steps: '1. Masak tepung beras dengan air daun pandan hingga kental, cetak jadi cendol.\n2. Rebus gula merah dengan air menjadi sirup.\n3. Sajikan cendol dengan santan, sirup gula merah, dan es batu.',
    ingredients: [['Tepung beras','150','gram'],['Santan','300','ml'],['Gula merah','200','gram']]
  },
  {
    name: 'Es Doger', category: 'Minuman', region: 'Jawa Barat',
    description: 'Minuman campuran tape, alpukat, dan santan dengan sirup merah muda.',
    difficulty: 'mudah', cook_time_minutes: 15, serving_size: 3, is_spicy: false,
    steps: '1. Campurkan tape singkong, alpukat, dan potongan roti.\n2. Tuang santan dan sirup.\n3. Tambahkan es serut, sajikan segera.',
    ingredients: [['Santan','200','ml'],['Gula pasir','50','gram']]
  },
  {
    name: 'Wedang Ronde', category: 'Minuman', region: 'Yogyakarta',
    description: 'Minuman jahe hangat dengan bola ketan berisi kacang dan kolang-kaling.',
    difficulty: 'mudah', cook_time_minutes: 30, serving_size: 4, is_spicy: false,
    steps: '1. Rebus jahe dengan gula merah dan serai untuk kuah.\n2. Buat bola ketan berisi kacang tanah cincang, rebus hingga matang.\n3. Sajikan bola ketan dalam kuah jahe hangat.',
    ingredients: [['Jahe','50','gram'],['Gula merah','100','gram'],['Tepung beras','150','gram'],['Kacang tanah','50','gram']]
  },
  {
    name: 'Bandrek', category: 'Minuman', region: 'Jawa Barat',
    description: 'Minuman jahe hangat khas Sunda dengan rempah kayu manis dan cengkeh.',
    difficulty: 'mudah', cook_time_minutes: 20, serving_size: 4, is_spicy: false,
    steps: '1. Rebus jahe yang telah dimemarkan bersama air.\n2. Tambahkan gula merah, kayu manis, dan cengkeh.\n3. Masak hingga mendidih dan harum, saring dan sajikan hangat.',
    ingredients: [['Jahe','50','gram'],['Gula merah','100','gram'],['Kayu manis','1','batang'],['Cengkeh','3','butir']]
  },
  {
    name: 'Sambal Terasi', category: 'Sambal & Sambalan', region: 'Jawa Barat',
    description: 'Sambal khas dengan terasi bakar, cabai, dan tomat yang pedas menggugah selera.',
    difficulty: 'mudah', cook_time_minutes: 15, serving_size: 4, is_spicy: true,
    steps: '1. Bakar atau goreng terasi sebentar.\n2. Ulek cabai, bawang merah, tomat, dan terasi hingga halus.\n3. Tambahkan garam dan gula secukupnya, sajikan.',
    ingredients: [['Cabai rawit','15','buah'],['Terasi','1','sdt'],['Tomat','2','buah'],['Bawang merah','5','siung'],['Gula merah','1','sdt']]
  },
  {
    name: 'Sambal Matah', category: 'Sambal & Sambalan', region: 'Bali',
    description: 'Sambal mentah khas Bali dari bawang merah, serai, dan cabai yang disiram minyak panas.',
    difficulty: 'mudah', cook_time_minutes: 15, serving_size: 4, is_spicy: true,
    steps: '1. Iris tipis bawang merah, serai, dan cabai rawit.\n2. Campur dengan sedikit garam dan jeruk limau.\n3. Siram dengan minyak kelapa panas, aduk rata.',
    ingredients: [['Bawang merah','10','siung'],['Cabai rawit','10','buah'],['Serai','3','batang'],['Jeruk nipis','1','buah'],['Minyak goreng','3','sdm']]
  },
  {
    name: 'Sambal Dabu-Dabu', category: 'Sambal & Sambalan', region: 'Manado',
    description: 'Sambal segar potongan tomat dan cabai dengan perasan jeruk nipis khas Manado.',
    difficulty: 'mudah', cook_time_minutes: 10, serving_size: 3, is_spicy: true,
    steps: '1. Potong dadu cabai, tomat, dan bawang merah.\n2. Campur dengan perasan jeruk nipis dan garam.\n3. Siram sedikit minyak panas, aduk rata, sajikan segar.',
    ingredients: [['Cabai rawit','10','buah'],['Tomat','2','buah'],['Bawang merah','5','siung'],['Jeruk nipis','1','buah']]
  },
  {
    name: 'Bakwan Jagung', category: 'Gorengan', region: 'Jawa Timur',
    description: 'Gorengan jagung manis dengan adonan tepung berbumbu, renyah dan gurih.',
    difficulty: 'mudah', cook_time_minutes: 25, serving_size: 5, is_spicy: false,
    steps: '1. Campur jagung pipil dengan tepung terigu, telur, dan bumbu halus.\n2. Goreng sesendok adonan dalam minyak panas hingga kecoklatan.',
    ingredients: [['Tepung terigu','150','gram'],['Telur ayam','1','butir'],['Bawang putih','3','siung'],['Daun bawang','2','batang']]
  },
  {
    name: 'Tempe Mendoan', category: 'Gorengan', region: 'Jawa Tengah',
    description: 'Tempe tipis yang dibalut adonan tepung berbumbu ketumbar, digoreng setengah matang.',
    difficulty: 'mudah', cook_time_minutes: 20, serving_size: 4, is_spicy: false,
    steps: '1. Iris tempe tipis-tipis.\n2. Buat adonan tepung dengan ketumbar, bawang putih, dan daun bawang.\n3. Celupkan tempe ke adonan, goreng sebentar hingga setengah matang.',
    ingredients: [['Tempe','300','gram'],['Tepung terigu','150','gram'],['Ketumbar','1','sdt'],['Bawang putih','3','siung'],['Daun bawang','2','batang']]
  },
];

module.exports = { recipes };
