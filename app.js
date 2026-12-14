/**
 * GymHub Indonesia - Shared JavaScript Data Engine & State Management
 * Platform & Marketplace Kebugaran Nasional
 * Clean, lightweight, persistent data store via localStorage
 */

const GYMHUB_DEFAULT_GYMS = [
    {
        id: "titanium-jakarta",
        name: "Titanium Elite Fitness Jakarta",
        kota: "Jakarta Selatan",
        provinsi: "DKI Jakarta",
        alamat: "Jl. Mega Kuningan Barat No. 8, Setiabudi, Jakarta Selatan",
        koordinat: {
            lat: -6.2297,
            lng: 106.8294,
            googleMapsUrl: "https://www.google.com/maps?q=-6.2297,106.8294"
        },
        rating: 4.9,
        reviewsCount: 84,
        hargaHarian: 50000,
        hargaBulanan: 290000,
        hargaMahasiswa: 210000,
        jamBuka: "06:00 - 23:00 WIB",
        deskripsi: "Pusat kebugaran premium di kawasan bisnis Mega Kuningan Jakarta. Dilengkapi fasilitas Hammer Strength, area functional training, ruang sauna modern, loker cerdas, dan personal trainer bersertifikasi internasional (NASM/APKI).",
        fotoUtama: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Alat Angkat Beban Standar Olimpiade", "Functional Training Rig", "Sauna & Steam Room", "Loker Digital & Shower Hangat", "Juice & Protein Bar", "Parkir Basement Luas", "Wi-Fi Fiber Optik"],
        mitraId: "mitra-jkt-01",
        mitraNama: "Ir. Hendra Gunawan",
        legalitas: {
            nib: "9120003418921",
            sku: "SKU/JAKSEL/084/X/2024",
            npwp: "01.892.441.7-014.000",
            ktpPic: "3174051208880003",
            bentukUsaha: "PT Titanium Kebugaran Indonesia",
            rekeningBank: "BCA 800-112-9901 a.n PT Titanium Kebugaran Indonesia",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "dago-peak-bandung",
        name: "Dago Peak Iron Gym Bandung",
        kota: "Bandung",
        provinsi: "Jawa Barat",
        alamat: "Jl. Ir. H. Juanda (Dago Atas) No. 128, Coblong, Kota Bandung",
        koordinat: {
            lat: -6.8850,
            lng: 107.6136,
            googleMapsUrl: "https://www.google.com/maps?q=-6.8850,107.6136"
        },
        rating: 4.8,
        reviewsCount: 62,
        hargaHarian: 30000,
        hargaBulanan: 180000,
        hargaMahasiswa: 135000,
        jamBuka: "06:00 - 22:00 WIB",
        deskripsi: "Gym berhawa sejuk di kawasan Dago Bandung dengan pemandangan pegunungan. Favorit mahasiswa ITB dan UNPAD dengan rack powerlifting terlengkap dan komunitas calisthenics yang solid.",
        fotoUtama: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Full Dumbbell Rack hingga 50kg", "Power Rack & Deadlift Platform", "Area Senam & Yoga Terbuka", "Shower Air Panas Gas", "Parkir Mobil & Motor", "Tarif Khusus Pelajar"],
        mitraId: "mitra-bdg-02",
        mitraNama: "Rangga Pratama, S.T.",
        legalitas: {
            nib: "9120108823194",
            sku: "SKU/BDG-COB/412/II/2024",
            npwp: "31.442.901.2-429.000",
            ktpPic: "3273091404920005",
            bentukUsaha: "CV Dago Kebugaran Prima",
            rekeningBank: "Bank Mandiri 130-00-998822-1 a.n Rangga Pratama",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "surabaya-powerhouse",
        name: "Surabaya Powerhouse Gym",
        kota: "Surabaya",
        provinsi: "Jawa Timur",
        alamat: "Jl. Raya Darmo Permai No. 45, Dukuh Pakis, Surabaya Barat",
        koordinat: {
            lat: -7.2891,
            lng: 112.7410,
            googleMapsUrl: "https://www.google.com/maps?q=-7.2891,112.7410"
        },
        rating: 4.8,
        reviewsCount: 57,
        hargaHarian: 35000,
        hargaBulanan: 210000,
        hargaMahasiswa: 160000,
        jamBuka: "06:00 - 22:30 WIB",
        deskripsi: "Pusat binaraga dan cross-training terbesar di Surabaya Barat. Dilengkapi mesin plate-loaded terbaru, treadmill otomatis berfitur interaktif, serta ruang pemulihan pasca latihan.",
        fotoUtama: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Plate Loaded Machines", "Area Cross-Training", "Loker Pribadi & Kamar Mandi", "Kantin Suplemen Asli", "Instruktur Profesional", "Parkir Mobil Luas"],
        mitraId: "mitra-sby-03",
        mitraNama: "Widodo Santoso",
        legalitas: {
            nib: "9120204781203",
            sku: "SKU/SBY-DP/091/2024",
            npwp: "02.771.512.9-609.000",
            ktpPic: "3578142006850002",
            bentukUsaha: "PT Surabaya Kebugaran Sejahtera",
            rekeningBank: "BCA 088-771-2299 a.n PT Surabaya Kebugaran",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "mataram-jogja",
        name: "Mataram Iron & Cardio Gym Jogja",
        kota: "Yogyakarta",
        provinsi: "DI Yogyakarta",
        alamat: "Jl. Kaliurang KM 5.2 No. 18, Sleman (Dekat Kampus UGM)",
        koordinat: {
            lat: -7.7713,
            lng: 110.3775,
            googleMapsUrl: "https://www.google.com/maps?q=-7.7713,110.3775"
        },
        rating: 4.7,
        reviewsCount: 71,
        hargaHarian: 20000,
        hargaBulanan: 125000,
        hargaMahasiswa: 95000,
        jamBuka: "06:00 - 22:00 WIB",
        deskripsi: "Gym andalan mahasiswa Yogyakarta dekat UGM, UNY, dan UPN. Suasana sangat bersahabat, tarif mahasiswa paling terjangkau se-DIY, dan fasilitas beban lengkap.",
        fotoUtama: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Alat Angkat Beban Komplit", "Tarif Spesial Mahasiswa KTM", "Area Kardio Ber-AC", "Loker & Kunci", "Refill Air Minum Gratis"],
        mitraId: "mitra-jog-04",
        mitraNama: "Agus Prasetyo",
        legalitas: {
            nib: "9120309918234",
            sku: "SKU/SLM-DPK/119/2024",
            npwp: "34.041.819.3-542.000",
            ktpPic: "3404071503900001",
            bentukUsaha: "CV Mataram Fitness Mandiri",
            rekeningBank: "Bank BNI 041-889-1029 a.n Agus Prasetyo",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "dewata-bali",
        name: "Dewata Ocean Fitness Bali",
        kota: "Denpasar",
        provinsi: "Bali",
        alamat: "Jl. Danau Tamblingan No. 88, Sanur, Denpasar Selatan, Bali",
        koordinat: {
            lat: -8.6705,
            lng: 115.2126,
            googleMapsUrl: "https://www.google.com/maps?q=-8.6705,115.2126"
        },
        rating: 4.9,
        reviewsCount: 96,
        hargaHarian: 60000,
        hargaBulanan: 350000,
        hargaMahasiswa: 250000,
        jamBuka: "06:00 - 22:00 WITA",
        deskripsi: "Pusat kebugaran bertaraf internasional di Sanur Bali. Menggabungkan studio yoga tropis, area gym modern, kolam es pemulihan (ice bath), dan fasilitas sauna ramah wisatawan maupun lokal.",
        fotoUtama: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Ice Bath Recovery", "Studio Yoga & Pilates", "Peralatan Beban Lengkap", "Shower Air Hangat", "Healthy Smoothie Bar", "Wi-Fi High Speed"],
        mitraId: "mitra-dps-05",
        mitraNama: "I Wayan Sudira",
        legalitas: {
            nib: "9120405128919",
            sku: "SKU/DPS-SEL/210/I/2024",
            npwp: "03.119.821.4-903.000",
            ktpPic: "5171011005820004",
            bentukUsaha: "PT Dewata Olahraga Sejahtera",
            rekeningBank: "Bank Mandiri 145-00-112288-9 a.n PT Dewata Olahraga",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "max-power-padang",
        name: "Max Power Gym & Aerobic Padang",
        kota: "Padang",
        provinsi: "Sumatera Barat",
        alamat: "Jl. Prof. Dr. Hamka No. 42, Air Tawar (Depan UNP), Padang Utara",
        koordinat: {
            lat: -0.8972,
            lng: 100.3543,
            googleMapsUrl: "https://www.google.com/maps?q=-0.8972,100.3543"
        },
        rating: 4.8,
        reviewsCount: 38,
        hargaHarian: 20000,
        hargaBulanan: 130000,
        hargaMahasiswa: 100000,
        jamBuka: "06:00 - 22:00 WIB",
        deskripsi: "Pusat kebugaran terlengkap di kawasan kampus UNP Padang. Dilengkapi peralatan angkat beban berstandar, lantai khusus senam aerobik, ruang ganti ber-AC, dan fasilitas sauna.",
        fotoUtama: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70",
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Alat Angkat Beban Lengkap", "Kelas Aerobik / Zumba", "Sauna & Steam", "Loker & Kunci Pribadi", "Shower Air Hangat", "Parkir Mobil & Motor Luas", "Wi-Fi Gratis"],
        mitraId: "mitra-pdg-06",
        mitraNama: "Budi Santoso",
        legalitas: {
            nib: "9120503319022",
            sku: "SKU/PDG-UTR/038/IV/2024",
            npwp: "01.774.201.8-201.000",
            ktpPic: "1371011508860001",
            bentukUsaha: "CV Max Power Kebugaran Padang",
            rekeningBank: "Bank Nagari 2100-0102-0941-8 a.n Budi Santoso",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "medan-metropolitan",
        name: "Medan Metropolitan Fitness",
        kota: "Medan",
        provinsi: "Sumatera Utara",
        alamat: "Jl. Iskandar Muda No. 56, Medan Baru, Kota Medan",
        koordinat: {
            lat: 3.5852,
            lng: 98.6672,
            googleMapsUrl: "https://www.google.com/maps?q=3.5852,98.6672"
        },
        rating: 4.7,
        reviewsCount: 43,
        hargaHarian: 30000,
        hargaBulanan: 190000,
        hargaMahasiswa: 145000,
        jamBuka: "06:00 - 22:00 WIB",
        deskripsi: "Pusat kebugaran sentral di Kota Medan dengan akses strategis. Dilengkapi studio muay thai, treadmill canggih, dan fasilitas shower air panas.",
        fotoUtama: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Studio Muay Thai", "Cardio Zone Ber-AC", "Shower Air Panas", "Loker Pribadi", "Parkir Luas"],
        mitraId: "mitra-mdn-07",
        mitraNama: "Faisal Lubis",
        legalitas: {
            nib: "9120601928301",
            sku: "SKU/MDN-BARU/112/2024",
            npwp: "02.551.982.1-112.000",
            ktpPic: "1271032104870003",
            bentukUsaha: "CV Medan Sehat Perkasa",
            rekeningBank: "BCA 195-001-8822 a.n Faisal Lubis",
            statusDokumen: "Lengkap & Tervalidasi"
        },
        statusVerifikasi: "Terverifikasi"
    },
    {
        id: "makassar-mammiri",
        name: "Anging Mammiri Fitness Makassar",
        kota: "Makassar",
        provinsi: "Sulawesi Selatan",
        alamat: "Jl. Boulevard No. 19, Panakkukang, Kota Makassar",
        koordinat: {
            lat: -5.1477,
            lng: 119.4327,
            googleMapsUrl: "https://www.google.com/maps?q=-5.1477,119.4327"
        },
        rating: 4.7,
        reviewsCount: 39,
        hargaHarian: 25000,
        hargaBulanan: 165000,
        hargaMahasiswa: 125000,
        jamBuka: "06:30 - 22:00 WITA",
        deskripsi: "Gym modern di kawasan Panakkukang Makassar dengan sirkulasi udara optimal dan instruktur berpengalaman. Sangat digemari komunitas olahraga Sulawesi Selatan.",
        fotoUtama: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=70",
        galeri: [
            "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=70"
        ],
        fasilitas: ["Mesin Beban Lengkap", "Kelas Senam & Kardio", "Loker & Kunci", "Parkir Nyaman"],
        mitraId: "mitra-mks-08",
        mitraNama: "Andi Bau Massepe",
        legalitas: {
            nib: "9120708819230",
            sku: "SKU/MKS-PNK/090/2024",
            npwp: "31.901.882.4-805.000",
            ktpPic: "7371101908890001",
            bentukUsaha: "CV Mammiri Kebugaran",
            rekeningBank: "Bank Mandiri 174-00-991122-3 a.n Andi Bau Massepe",
            statusDokumen: "Menunggu Verifikasi"
        },
        statusVerifikasi: "Menunggu Verifikasi"
    }
];

const GYMHUB_DEFAULT_REVIEWS = [
    {
        gymId: "titanium-jakarta",
        userName: "Reza Rahardian",
        role: "Eksekutif & Member Umum",
        rating: 5,
        tanggal: "2026-11-10",
        komentar: "Fasilitas gym standar internasional terbaik di Mega Kuningan Jakarta. Sistem QR Pass GymHub sangat praktis, check-in tanpa antre di resepsionis."
    },
    {
        gymId: "dago-peak-bandung",
        userName: "Aditya Pratama",
        role: "Mahasiswa ITB Bandung",
        rating: 5,
        tanggal: "2026-11-08",
        komentar: "Udaranya sejuk di Dago, alat powerlifting sangat lengkap dan kokoh. Tarif mahasiswa di GymHub diskonnya sangat nyata."
    },
    {
        gymId: "mataram-jogja",
        userName: "Zikrina Istighfaroh",
        role: "Mahasiswi UGM",
        rating: 5,
        tanggal: "2026-11-12",
        komentar: "Sangat bersahabat untuk pemula! Tempatnya bersih, parkir luas, dan lokasinya pas di dekat gerbang kampus Jl. Kaliurang."
    },
    {
        gymId: "dewata-bali",
        userName: "Made Ariawan",
        role: "Member Lokal Bali",
        rating: 5,
        tanggal: "2026-11-05",
        komentar: "Fasilitas ice bath dan saunanya luar biasa sehabis latihan kardio. Koordinat maps akurat langsung mengarah ke pintu masuk Sanur."
    }
];

const GYMHUB_DEFAULT_ORDERS = [
    {
        id: "INV-GH-2611-001",
        gymId: "titanium-jakarta",
        gymNama: "Titanium Elite Fitness Jakarta",
        customerNama: "Rian Pratama",
        customerEmail: "rian.pratama@gmail.com",
        customerPhone: "081234567890",
        paket: "Monthly Pass Umum",
        durasiBulan: 1,
        tanggalMulai: "2026-11-15",
        tanggalBerakhir: "2026-12-15",
        hargaPaket: 290000,
        biayaLayanan: 2500,
        totalBayar: 292500,
        metodeBayar: "QRIS Nasional",
        status: "Lunas",
        statusMitra: "Diterima",
        waktuTransaksi: "2026-11-15 10:30 WIB",
        qrToken: "GH-PASS-RIAN-TITANIUM-2026"
    },
    {
        id: "INV-GH-2611-002",
        gymId: "mataram-jogja",
        gymNama: "Mataram Iron & Cardio Gym Jogja",
        customerNama: "Zikrina Istighfaroh",
        customerEmail: "zikrina@gmail.com",
        customerPhone: "082198765432",
        paket: "Student Rate Pass",
        durasiBulan: 1,
        tanggalMulai: "2026-11-10",
        tanggalBerakhir: "2026-12-10",
        hargaPaket: 95000,
        biayaLayanan: 2500,
        totalBayar: 97500,
        metodeBayar: "BCA Virtual Account",
        status: "Lunas",
        statusMitra: "Diterima",
        waktuTransaksi: "2026-11-10 14:15 WIB",
        qrToken: "GH-PASS-ZIKRINA-MATARAM-2026"
    }
];

function initGymHubStorage(forceReset = false) {
    // Reset data jika struktur versi nasional belum termuat
    const storedGyms = localStorage.getItem("gymhub_gyms");
    let needsUpdate = forceReset || !storedGyms;
    if (storedGyms) {
        try {
            const parsed = JSON.parse(storedGyms);
            // Jika gym pertama belum memiliki data provinsi/koordinat nasional, update data
            if (!parsed[0] || !parsed[0].provinsi || !parsed[0].koordinat || !parsed[0].legalitas) {
                needsUpdate = true;
            }
        } catch (e) {
            needsUpdate = true;
        }
    }

    // Pembersihan otomatis jika masih ada cache nama lama
    const curUserRaw = localStorage.getItem("gymhub_currentUser");
    if (curUserRaw && curUserRaw.includes("Daffa")) {
        localStorage.removeItem("gymhub_currentUser");
    }
    const curOrdersRaw = localStorage.getItem("gymhub_orders");
    if (curOrdersRaw && curOrdersRaw.includes("Daffa")) {
        needsUpdate = true;
    }

    if (needsUpdate) {
        localStorage.setItem("gymhub_gyms", JSON.stringify(GYMHUB_DEFAULT_GYMS));
        localStorage.setItem("gymhub_reviews", JSON.stringify(GYMHUB_DEFAULT_REVIEWS));
        localStorage.setItem("gymhub_orders", JSON.stringify(GYMHUB_DEFAULT_ORDERS));
    }

    if (!localStorage.getItem("gymhub_currentUser")) {
        const defaultUser = {
            role: "pelanggan",
            nama: "Rian Pratama",
            email: "rian.pratama@gmail.com",
            phone: "081234567890",
            kota: "Jakarta Selatan",
            provinsi: "DKI Jakarta",
            tipe: "Member Nasional"
        };
        localStorage.setItem("gymhub_currentUser", JSON.stringify(defaultUser));
    }
}

function getGyms() {
    initGymHubStorage();
    return JSON.parse(localStorage.getItem("gymhub_gyms"));
}

function saveGyms(gyms) {
    localStorage.setItem("gymhub_gyms", JSON.stringify(gyms));
}

function getGymById(id) {
    const gyms = getGyms();
    return gyms.find(g => g.id === id) || gyms[0];
}

function getOrders() {
    initGymHubStorage();
    return JSON.parse(localStorage.getItem("gymhub_orders"));
}

function saveOrders(orders) {
    localStorage.setItem("gymhub_orders", JSON.stringify(orders));
}

function deleteOrder(orderId) {
    const orders = getOrders();
    const filtered = orders.filter(o => o.id !== orderId);
    saveOrders(filtered);
    return filtered;
}

function clearAllOrders() {
    localStorage.setItem("gymhub_orders", JSON.stringify([]));
}

function getReviews(gymId) {
    initGymHubStorage();
    const reviews = JSON.parse(localStorage.getItem("gymhub_reviews"));
    if (gymId) {
        return reviews.filter(r => r.gymId === gymId);
    }
    return reviews;
}

function addReview(reviewObj) {
    initGymHubStorage();
    const reviews = JSON.parse(localStorage.getItem("gymhub_reviews"));
    reviews.unshift(reviewObj);
    localStorage.setItem("gymhub_reviews", JSON.stringify(reviews));
}

function getCurrentUser() {
    initGymHubStorage();
    return JSON.parse(localStorage.getItem("gymhub_currentUser"));
}

function setCurrentUser(userObj) {
    localStorage.setItem("gymhub_currentUser", JSON.stringify(userObj));
    updateNavUserBadge();
}

function updateCustomerProfile(newProfile) {
    let currentUser = getCurrentUser() || { role: "pelanggan" };
    currentUser = { ...currentUser, ...newProfile, role: "pelanggan" };
    setCurrentUser(currentUser);

    const orders = getOrders();
    if (orders.length > 0 && orders[0].customerNama) {
        orders[0].customerNama = currentUser.nama;
        orders[0].qrToken = `GH-PASS-${currentUser.nama.replace(/\s+/g, '').toUpperCase()}-${orders[0].id}`;
        saveOrders(orders);
    }
    return currentUser;
}

function logoutUser() {
    localStorage.removeItem("gymhub_currentUser");
    window.location.href = "auth.html";
}

function formatRupiah(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

// Quick Switch Role
function quickSwitchRole(role) {
    if (role === 'pelanggan') {
        setCurrentUser({
            role: "pelanggan",
            nama: "Rian Pratama",
            email: "rian.pratama@gmail.com",
            phone: "081234567890",
            kota: "Jakarta Selatan",
            provinsi: "DKI Jakarta",
            tipe: "Member Nasional"
        });
        showNotification("Beralih ke Akun Pelanggan (Rian Pratama)");
        window.location.href = "dashboard-pelanggan.html";
    } else if (role === 'mitra') {
        setCurrentUser({
            role: "mitra",
            nama: "Ir. Hendra Gunawan",
            gymId: "titanium-jakarta",
            gymName: "Titanium Elite Fitness Jakarta",
            email: "hendra@titaniumfitness.co.id",
            kota: "Jakarta Selatan"
        });
        showNotification("Beralih ke Portal Mitra Gym (Titanium Jakarta)");
        window.location.href = "dashboard-mitra.html";
    } else if (role === 'admin') {
        setCurrentUser({
            role: "admin",
            nama: "Pengawas Verifikasi Nasional",
            email: "audit.nasional@gymhub.co.id"
        });
        showNotification("Beralih ke Dashboard Admin Platform Nasional");
        window.location.href = "dashboard-admin.html";
    }
}

// Nav User Badge
function updateNavUserBadge() {
    const badgeContainer = document.getElementById("navUserBadge");
    if (!badgeContainer) return;

    const user = getCurrentUser();
    if (!user) {
        badgeContainer.innerHTML = `
            <a href="auth.html" class="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-xl text-xs transition shadow-sm">
                <i class="fa-solid fa-arrow-right-to-bracket text-[11px]"></i>
                <span>Masuk</span>
            </a>
        `;
        return;
    }

    let roleColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    let roleText = "Member";
    let linkDashboard = "dashboard-pelanggan.html";

    if (user.role === "mitra") {
        roleColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        roleText = "Mitra";
        linkDashboard = "dashboard-mitra.html";
    } else if (user.role === "admin") {
        roleColor = "bg-purple-500/10 text-purple-400 border-purple-500/20";
        roleText = "Admin";
        linkDashboard = "dashboard-admin.html";
    }

    badgeContainer.innerHTML = `
        <div class="relative group">
            <button class="flex items-center gap-2 bg-[#172033] hover:bg-[#1e293b] border border-[#27354f] px-3 py-1.5 rounded-xl transition text-xs">
                <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-[11px] border border-emerald-500/30">
                    ${user.nama ? user.nama.charAt(0).toUpperCase() : "U"}
                </span>
                <span class="font-medium text-slate-200 hidden sm:inline max-w-[100px] truncate">${user.nama.split(" ")[0]}</span>
                <span class="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded border ${roleColor}">${roleText}</span>
                <i class="fa-solid fa-chevron-down text-[10px] text-slate-400"></i>
            </button>

            <!-- Dropdown Menu -->
            <div class="hidden group-hover:block absolute right-0 top-full pt-1.5 w-52 z-50 animate-fade-in">
                <div class="bg-[#151c2c] border border-[#243147] rounded-2xl p-1.5 shadow-2xl text-xs space-y-0.5">
                    <div class="px-3 py-2 border-b border-[#243147] mb-1">
                        <p class="font-bold text-white truncate">${user.nama}</p>
                        <span class="text-[10px] text-slate-400 capitalize">${user.role} &bull; ${user.kota || 'Indonesia'}</span>
                    </div>
                    <a href="${linkDashboard}" class="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#1f293d] transition">
                        <i class="fa-solid fa-gauge-high text-emerald-400 w-4"></i> Dashboard Saya
                    </a>
                    <a href="dashboard-pelanggan.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#1f293d] transition">
                        <i class="fa-solid fa-user-check text-blue-400 w-4"></i> Mode Pelanggan
                    </a>
                    <a href="dashboard-mitra.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#1f293d] transition">
                        <i class="fa-solid fa-store text-amber-400 w-4"></i> Mode Mitra Gym
                    </a>
                    <a href="dashboard-admin.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#1f293d] transition">
                        <i class="fa-solid fa-shield-halved text-purple-400 w-4"></i> Mode Admin Audit
                    </a>
                    <div class="border-t border-[#243147] pt-1">
                        <button onclick="logoutUser()" class="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition text-left">
                            <i class="fa-solid fa-right-from-bracket w-4"></i> Keluar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Notification Toast
function showNotification(message, type = "success") {
    let toast = document.getElementById("gymhubToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "gymhubToast";
        document.body.appendChild(toast);
    }

    const icon = type === "success" ? "fa-circle-check text-emerald-400" : "fa-circle-exclamation text-rose-400";
    const border = type === "success" ? "border-emerald-500/30" : "border-rose-500/30";

    toast.className = `fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-2xl text-xs font-medium transition-all duration-300 transform translate-y-0 opacity-100 bg-[#151c2c] text-slate-200 border ${border}`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-base"></i> <span>${message}</span>`;

    setTimeout(() => {
        toast.classList.remove("translate-y-0", "opacity-100");
        toast.classList.add("translate-y-16", "opacity-0");
    }, 3200);
}

document.addEventListener("DOMContentLoaded", () => {
    initGymHubStorage();
    updateNavUserBadge();
});
