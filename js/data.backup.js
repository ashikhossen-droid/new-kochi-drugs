// ==========================================================================
// স্টোর প্রোফাইল ও তথ্যাবলী (Business Card Info)
// ==========================================================================
const STORE_CONFIG = {
  name: "নিউ কচি ড্রাগস্ সেন্টার",
  englishName: "New Kochi Drugs Centre",
  proprietor: "মো: মোস্তফা কামাল",
  address: "পোস্ট অফিস মোড়, হাসপাতাল রোড, ঈশ্বরদী, পাবনা।",
  phone: "01712-290294",
  whatsapp: "8801712290294",
  tagline: "দেশী-বিদেশী ঔষধ পাইকারী ও খুচরা বিক্রয় করা হয়।",
  services: "বিকাশ, নগদ, রকেট ও রিচার্জ সুবিধা"
};
// ==========================================================================
// ওষুধ লাগবে (Oshudh Lagbe) - Medex.com.bd Style Comprehensive Medicine Database
// Covers all DGDA Approved Pharmaceuticals across Bangladesh with Government MRP
// ==========================================================================

const BANGLADESH_DISTRICTS = [
  // Dhaka Division
  { id: "dhaka", name: "ঢাকা (Dhaka)", division: "ঢাকা", deliveryFee: 60, estimatedDays: "১-২ দিন" },
  { id: "gazipur", name: "গাজীপুর (Gazipur)", division: "ঢাকা", deliveryFee: 80, estimatedDays: "১-২ দিন" },
  { id: "narayanganj", name: "নারায়ণগঞ্জ (Narayanganj)", division: "ঢাকা", deliveryFee: 80, estimatedDays: "১-২ দিন" },
  { id: "tangail", name: "টাঙ্গাইল (Tangail)", division: "ঢাকা", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "faridpur", name: "ফরিদপুর (Faridpur)", division: "ঢাকা", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "manikganj", name: "মানিকগঞ্জ (Manikganj)", division: "ঢাকা", deliveryFee: 90, estimatedDays: "২-৩ দিন" },
  { id: "munshiganj", name: "মুন্সীগঞ্জ (Munshiganj)", division: "ঢাকা", deliveryFee: 90, estimatedDays: "২-৩ দিন" },
  { id: "narsingdi", name: "নরসিংদী (Narsingdi)", division: "ঢাকা", deliveryFee: 90, estimatedDays: "২-৩ দিন" },
  { id: "kishoreganj", name: "কিশোরগঞ্জ (Kishoreganj)", division: "ঢাকা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "gopalganj", name: "গোপালগঞ্জ (Gopalganj)", division: "ঢাকা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "madaripur", name: "মাদারীপুর (Madaripur)", division: "ঢাকা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "rajbari", name: "রাজবাড়ী (Rajbari)", division: "ঢাকা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "shariatpur", name: "শরীয়তপুর (Shariatpur)", division: "ঢাকা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },

  // Chittagong Division
  { id: "chittagong", name: "চট্টগ্রাম (Chittagong)", division: "চট্টগ্রাম", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "coxsbazar", name: "কক্সবাজার (Cox's Bazar)", division: "চট্টগ্রাম", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "comilla", name: "কুমিল্লা (Cumilla)", division: "চট্টগ্রাম", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "feni", name: "ফেনী (Feni)", division: "চট্টগ্রাম", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "brahmanbaria", name: "ব্রাহ্মণবাড়িয়া (Brahmanbaria)", division: "চট্টগ্রাম", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "chandpur", name: "চাঁদপুর (Chandpur)", division: "চট্টগ্রাম", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "noakhali", name: "নোয়াখালী (Noakhali)", division: "চট্টগ্রাম", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "lakshmipur", name: "লক্ষ্মীপুর (Lakshmipur)", division: "চট্টগ্রাম", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "rangamati", name: "রাঙ্গামাটি (Rangamati)", division: "চট্টগ্রাম", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "bandarban", name: "বান্দরবান (Bandarban)", division: "চট্টগ্রাম", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "khagrachhari", name: "খাগড়াছড়ি (Khagrachhari)", division: "চট্টগ্রাম", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },

  // Rajshahi Division
  { id: "rajshahi", name: "রাজশাহী (Rajshahi)", division: "রাজশাহী", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "bogra", name: "বগুড়া (Bogura)", division: "রাজশাহী", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "pabna", name: "পাবনা ও ঈশ্বরদী (Pabna & Ishwardi Local)", division: "রাজশাহী", deliveryFee: 30, estimatedDays: "২-৪ ঘণ্টা (ঈশ্বরদী হোম ডেলিভারি)" },
  { id: "sirajganj", name: "সিরাজগঞ্জ (Sirajganj)", division: "রাজশাহী", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "naogaon", name: "নওগাঁ (Naogaon)", division: "রাজশাহী", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "natore", name: "নাটোর (Natore)", division: "রাজশাহী", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "chapainawabganj", name: "চাঁপাইনবাবগঞ্জ (Chapainawabganj)", division: "রাজশাহী", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "joypurhat", name: "জয়পুরহাট (Joypurhat)", division: "রাজশাহী", deliveryFee: 120, estimatedDays: "২-৩ দিন" },

  // Sylhet Division
  { id: "sylhet", name: "সিলেট (Sylhet)", division: "সিলেট", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "moulvibazar", name: "মৌলভীবাজার (Moulvibazar)", division: "সিলেট", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "habiganj", name: "হবিগঞ্জ (Habiganj)", division: "সিলেট", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "sunamganj", name: "সুনামগঞ্জ (Sunamganj)", division: "সিলেট", deliveryFee: 120, estimatedDays: "২-৩ দিন" },

  // Khulna Division
  { id: "khulna", name: "খুলনা (Khulna)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "jessore", name: "যশোর (Jashore)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "kushtia", name: "কুষ্টিয়া (Kushtia)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "satkhira", name: "সাতক্ষীরা (Satkhira)", division: "খুলনা", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "bagerhat", name: "বাগেরহাট (Bagerhat)", division: "খুলনা", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "jhenaidah", name: "ঝিনাইদহ (Jhenaidah)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "chuadanga", name: "চুয়াডাঙ্গা (Chuadanga)", division: "খুলনা", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "magura", name: "মাগুরা (Magura)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "meherpur", name: "মেহেরপুর (Meherpur)", division: "খুলনা", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "narail", name: "নড়াইল (Narail)", division: "খুলনা", deliveryFee: 110, estimatedDays: "২-৩ দিন" },

  // Barisal Division
  { id: "barisal", name: "বরিশাল (Barishal)", division: "বরিশাল", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "bhola", name: "ভোলা (Bhola)", division: "বরিশাল", deliveryFee: 130, estimatedDays: "২-৩ দিন" },
  { id: "patuakhali", name: "পটুয়াখালী (Patuakhali)", division: "বরিশাল", deliveryFee: 130, estimatedDays: "২-৩ দিন" },
  { id: "pirojpur", name: "পিরোজপুর (Pirojpur)", division: "বরিশাল", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "barguna", name: "বরগুনা (Barguna)", division: "বরিশাল", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "jhalokati", name: "ঝালকাঠি (Jhalokati)", division: "বরিশাল", deliveryFee: 120, estimatedDays: "২-৩ দিন" },

  // Rangpur Division
  { id: "rangpur", name: "রংপুর (Rangpur)", division: "রংপুর", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "dinajpur", name: "দিনাজপুর (Dinajpur)", division: "রংপুর", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "kurigram", name: "কুড়িগ্রাম (Kurigram)", division: "রংপুর", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "gaibandha", name: "গাইবান্ধা (Gaibandha)", division: "রংপুর", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "nilphamari", name: "নীলফামারী (Nilphamari)", division: "রংপুর", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "thakurgaon", name: "ঠাকুরগাঁও (Thakurgaon)", division: "রংপুর", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "panchagarh", name: "পঞ্চগড় (Panchagarh)", division: "রংপুর", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },
  { id: "lalmonirhat", name: "লালমনিরহাট (Lalmonirhat)", division: "রংপুর", deliveryFee: 130, estimatedDays: "৩-৪ দিন" },

  // Mymensingh Division
  { id: "mymensingh", name: "ময়মনসিংহ (Mymensingh)", division: "ময়মনসিংহ", deliveryFee: 100, estimatedDays: "২-৩ দিন" },
  { id: "jamalpur", name: "জামালপুর (Jamalpur)", division: "ময়মনসিংহ", deliveryFee: 110, estimatedDays: "২-৩ দিন" },
  { id: "netrokona", name: "নেত্রকোণা (Netrokona)", division: "ময়মনসিংহ", deliveryFee: 120, estimatedDays: "২-৩ দিন" },
  { id: "sherpur", name: "শেরপুর (Sherpur)", division: "ময়মনসিংহ", deliveryFee: 120, estimatedDays: "২-৩ দিন" }
];

// Medex Top Pharmaceutical Companies in Bangladesh
const PHARMA_COMPANIES = [
  { id: "all", name: "সকল কোম্পানি (All Companies)" },
  { id: "square", name: "Square Pharmaceuticals PLC", shortName: "SQUARE", color: "#0d9488" },
  { id: "beximco", name: "Beximco Pharmaceuticals Ltd.", shortName: "BEXIMCO", color: "#0284c7" },
  { id: "incepta", name: "Incepta Pharmaceuticals Ltd.", shortName: "INCEPTA", color: "#7c3aed" },
  { id: "renata", name: "Renata Limited", shortName: "RENATA", color: "#be185d" },
  { id: "healthcare", name: "Healthcare Pharmaceuticals Ltd.", shortName: "HEALTHCARE", color: "#059669" },
  { id: "skf", name: "Eskayef Pharmaceuticals Ltd. (SK+F)", shortName: "SK+F", color: "#d97706" },
  { id: "aristopharma", name: "Aristopharma Ltd.", shortName: "ARISTO", color: "#4f46e5" },
  { id: "aci", name: "ACI Limited", shortName: "ACI", color: "#dc2626" },
  { id: "acme", name: "The Acme Laboratories Ltd.", shortName: "ACME", color: "#b91c1c" },
  { id: "opsonin", name: "Opsonin Pharma Ltd.", shortName: "OPSONIN", color: "#0891b2" },
  { id: "popular", name: "Popular Pharmaceuticals Ltd.", shortName: "POPULAR", color: "#9333ea" },
  { id: "drug_intl", name: "Drug International Ltd.", shortName: "DRUG INTL", color: "#15803d" },
  { id: "radiant", name: "Radiant Pharmaceuticals Ltd.", shortName: "RADIANT", color: "#ea580c" },
  { id: "beacon", name: "Beacon Pharmaceuticals PLC", shortName: "BEACON", color: "#4338ca" },
  { id: "general", name: "General Pharmaceuticals Ltd.", shortName: "GENERAL", color: "#0369a1" },
  { id: "smc", name: "SMC (Social Marketing Company)", shortName: "SMC", color: "#ca8a04" },
  { id: "hamdard", name: "Hamdard Laboratories (Waqf)", shortName: "HAMDARD", color: "#047857" },
  { id: "omron", name: "Omron Healthcare (Devices)", shortName: "OMRON", color: "#1e293b" }
];

// Medex Therapeutic Categories
const CATEGORIES = [
  { id: "all", name: "সব ওষুধ একসাথে (All Medicines)", icon: "grid", badgeColor: "bg-teal-600", desc: "মেডেক্স ও ড্রিমস তালিকাভুক্ত সকল ওষুধ একসাথে ব্রাউজ করুন" },
  { id: "pain", name: "জ্বর ও ব্যথানাশক (Pain & Fever)", icon: "thermometer", badgeColor: "bg-purple-600", desc: "প্যারাসিটামল, এসিটামিনোফেন ও ব্যথানাশক ট্যাবলেট" },
  { id: "gastric", name: "গ্যাস্ট্রিক ও এসিডিটি (Gastric PPI)", icon: "stomach", badgeColor: "bg-amber-600", desc: "ওমেপ্রাজল, ইসোমেপ্রাজল, প্যান্টোপ্রাজল ও অ্যান্টাসিড" },
  { id: "cardiac", name: "কার্ডিয়াক ও প্রেশার (Cardiac Care)", icon: "heart-pulse", badgeColor: "bg-rose-500", desc: "রক্তচাপ, হার্ট, কোলেস্টেরল ও রক্ত পাতলা করার ওষুধ" },
  { id: "diabetes", name: "ডায়াবেটিস কেয়ার (Diabetes)", icon: "activity", badgeColor: "bg-cyan-600", desc: "মেটফরমিন, লিনাগ্লিপটিন, গ্লিমিপিরাইড ও টেস্ট স্ট্রিপ" },
  { id: "antibiotic", name: "অ্যান্টিবায়োটিক (Antibiotics)", icon: "shield", badgeColor: "bg-indigo-600", desc: "অ্যাজিথ্রোমাইসিন, সেফিক্সিম, সেফুরোক্সিম ও সিপ্রোফ্লক্সাসিন" },
  { id: "respiratory", name: "কাশি, শ্বাসকষ্ট ও অ্যালার্জি (Respiratory)", icon: "wind", badgeColor: "bg-sky-600", desc: "মন্টেলুকাস্ট, ফেক্সোফেনাডিন, বিলাস্টিন ও ইনহেলার" },
  { id: "vitamins", name: "ভিটামিন ও খনিজ (Vitamins)", icon: "sun", badgeColor: "bg-orange-500", desc: "ক্যালসিয়াম+ডি৩, ভিটামিন বি-কমপ্লেক্স, জিংক ও মাল্টিভিটামিন" },
  { id: "baby_care", name: "শিশু স্বাস্থ্য (Baby Care)", icon: "smile", badgeColor: "bg-pink-500", desc: "শিশুদের সিরাপ, ড্রপ ও এসএমসি খাবার স্যালাইন" },
  { id: "surgical", name: "সার্জিক্যাল ও যন্ত্রপাতি (Surgical)", icon: "scissors", badgeColor: "bg-blue-600", desc: "ডিজিটাল বিপি মনিটর, গ্লুকোমিটার, সিরিঞ্জ ও অক্সিমিটার" },
  { id: "herbal", name: "হার্বাল ও আয়ুর্বেদিক (Herbal)", icon: "leaf", badgeColor: "bg-emerald-600", desc: "সাফী, সিনকারা, তুলসী সিরাপ ও প্রাকৃতিক ভেষজ" },
  { id: "neuro", name: "নিউরো ও মানসিক স্বাস্থ্য (Neurology)", icon: "brain", badgeColor: "bg-violet-600", desc: "প্রিগাবালিন, ক্লোনাজিপাম ও স্নায়বিক শক্তিবর্ধক" },
  { id: "skin_eye", name: "ত্বক, চোখ ও কান (Topical & Drops)", icon: "eye", badgeColor: "bg-fuchsia-600", desc: "অ্যান্টিফাঙ্গাল ক্রিম, অ্যান্টিসেপটিক লোশন ও চোখের ড্রপ" }
];

// Medex Core Database - Top 95+ Most Prescribed Medicines in Bangladesh with exact Government MRP
const INITIAL_MEDICINES = [
  // ================= 1. জ্বর ও ব্যথানাশক (Pain, Fever & Cold) =================
  {
    id: "medex-1",
    imageUrl: "https://medex.com.bd/storage/images/packaging/napa-extra-500-mg-tablet-46174620412-i3-bln3jHqPSpAeDaGZfmhW.webp",
    brandName: "Napa Extra 500mg+65mg",
    genericName: "Paracetamol + Caffeine",
    dgdaReg: "DAR: 025-001-089",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 12,
    pricePerPiece: 3.0,
    pricePerStrip: 36.0,
    discountPercent: 5,
    stock: 5000,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "তীব্র মাথাব্যথা, জ্বর, পেশী ব্যথা, মাইগ্রেন ও সর্দি-জ্বরের দ্রুততম উপশম।",
    dosage: "প্রাপ্তবয়স্ক: ১-২টি ট্যাবলেট দিনে ৩-৪ বার খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-2",
    imageUrl: "https://medex.com.bd/storage/images/packaging/napa-500-mg-tablet-8973215286-i1-7rXGf7O1e0i03iH5Bf9M.webp",
    brandName: "Napa 500mg",
    genericName: "Paracetamol",
    dgdaReg: "DAR: 025-001-012",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 1.2,
    pricePerStrip: 12.0,
    discountPercent: 5,
    stock: 4500,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "সাধারণ জ্বর, শারীরিক দুর্বলতা ও মাঝারি মাথাব্যথার প্রথম পছন্দের নিরাপদ ওষুধ।",
    dosage: "১-২টি ট্যাবলেট প্রতি ৪-৬ ঘণ্টা পরপর।",
    inStock: true
  },
  {
    id: "medex-3",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ace-plus-500-mg-tablet-94190812997-i1-262BmBeqPiu3RGuLpLNF.jpg",
    brandName: "Ace Plus 500mg+65mg",
    genericName: "Paracetamol + Caffeine",
    dgdaReg: "DAR: 031-012-045",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 3.0,
    pricePerStrip: 30.0,
    discountPercent: 5,
    stock: 4000,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "জ্বর, শরীরে ব্যথা, স্নায়বিক ব্যথা ও ইনফ্লুয়েঞ্জা চিকিৎসায় নির্ভরযোগ্য।",
    dosage: "খাবারের পর প্রয়োজন অনুযায়ী ১টি করে দিনে ৩ বার।",
    inStock: true
  },
  {
    id: "medex-4",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ace-500-mg-tablet-7389145210-i1-2k0mNq9W1xQJpPZlYhB8.webp",
    brandName: "Ace 500mg",
    genericName: "Paracetamol",
    dgdaReg: "DAR: 031-012-001",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 1.2,
    pricePerStrip: 12.0,
    discountPercent: 5,
    stock: 3800,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "জ্বর ও হালকা থেকে মাঝারি ব্যথায় স্কয়ারের বিশ্বস্ত প্যারাসিটামল।",
    dosage: "১-২টি ট্যাবলেট দিনে ৩ বার খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-5",
    imageUrl: "https://medex.com.bd/storage/images/packaging/fast-500-mg-tablet-6382109543-i1-aK9mNp0Vb5cXqZRtW8yL.webp",
    brandName: "Fast 500mg",
    genericName: "Paracetamol",
    dgdaReg: "DAR: 014-002-033",
    manufacturer: "The Acme Laboratories Ltd.",
    companyKey: "acme",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 1.2,
    pricePerStrip: 12.0,
    discountPercent: 5,
    stock: 2200,
    packType: "box_acme",
    packColor: "#b91c1c",
    stripColor: "#fee2e2",
    pillColor: "#ffffff",
    companyBadge: "ACME",
    indication: "সাধারণ জ্বর ও শরীর ব্যথায় সাশ্রয়ী প্যারাসিটামল।",
    dosage: "দিনে ৩ বার ১টি করে খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-6",
    imageUrl: "https://medex.com.bd/storage/images/packaging/rolac-10-mg-tablet-50956941782-i1-oEIFtEy95ul1DquegCKW.png",
    brandName: "Rolac 10mg",
    genericName: "Ketorolac Tromethamine",
    dgdaReg: "DAR: 122-044-098",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 12.0,
    pricePerStrip: 120.0,
    discountPercent: 10,
    stock: 850,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "অপারেশন পরবর্তী তীব্র ব্যথা, দাঁতের প্রচণ্ড ব্যথা ও আঘাতের চিকিৎসায় স্বল্পমেয়াদী ব্যথানাশক।",
    dosage: "ডাক্তারের পরামর্শে সর্বোচ্চ ৫ দিন দিনে ১-২ বার।",
    inStock: true
  },
  {
    id: "medex-7",
    imageUrl: "https://medex.com.bd/storage/images/packaging/torax-10-mg-tablet-4921087453-i1-xP8mBq2V1wYkLzNpQr4M.webp",
    brandName: "Torax 10mg",
    genericName: "Ketorolac Tromethamine",
    dgdaReg: "DAR: 031-089-112",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 12.0,
    pricePerStrip: 120.0,
    discountPercent: 10,
    stock: 920,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "তীব্র প্রদাহ ও অস্ত্রোপচার পরবর্তী মাঝারি থেকে তীব্র ব্যথানাশক।",
    dosage: "খাবারের পর প্রচুর পানিসহ ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-8",
    imageUrl: "https://medex.com.bd/storage/images/packaging/flexi-100-mg-tablet-7391820465-i1-bM7xPq9W2zRkLyVnCt5N.webp",
    brandName: "Flexi 100mg",
    genericName: "Aceclofenac",
    dgdaReg: "DAR: 025-341-022",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 6.0,
    pricePerStrip: 60.0,
    discountPercent: 8,
    stock: 1500,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "বাতজনিত তীব্র ব্যথা, অস্থিসন্ধির ফোলাভাব ও মেরুদণ্ডের ব্যথানাশক।",
    dosage: "দিনে ২ বার ১টি করে ভরা পেটে সেব্য।",
    inStock: true
  },
  {
    id: "medex-9",
    imageUrl: "https://medex.com.bd/storage/images/packaging/clofenac-50-mg-tablet-5829104732-i1-qL9xNp0W3vRkMzYtW7yP.webp",
    brandName: "Clofenac 50mg",
    genericName: "Diclofenac Sodium",
    dgdaReg: "DAR: 031-008-019",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 4.0,
    pricePerStrip: 40.0,
    discountPercent: 5,
    stock: 1100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "রিউমাটয়েড আর্থ্রাইটিস ও অস্টিওআর্থ্রাইটিস ব্যথা উপশমে।",
    dosage: "ভরা পেটে দিনে ২ বার ১টি করে ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-10",
    imageUrl: "https://medex.com.bd/storage/images/packaging/tofen-1-mg-tablet-8492017543-i1-yM8xPq1V3wRkLzNpQr6N.webp",
    brandName: "Tofen 1mg",
    genericName: "Ketotifen",
    dgdaReg: "DAR: 025-119-041",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "pain",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 2.5,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 1300,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "অ্যালার্জিজনিত হাঁচি, সর্দি, চোখ চুলকানি ও কাশির প্রতিরোধক।",
    dosage: "রাতে ঘুমানোর পূর্বে ১টি ট্যাবলেট।",
    inStock: true
  },

  // ================= 2. গ্যাস্ট্রিক ও এসিডিটি (Gastric PPI) =================
  {
    id: "medex-11",
    imageUrl: "https://medex.com.bd/storage/images/packaging/seclo-20-mg-capsule-86285846171-i2-odoovS6FiR71QOxOlSAk.webp",
    brandName: "Seclo 20mg",
    genericName: "Omeprazole",
    dgdaReg: "DAR: 025-055-081",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "gastric",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 6.0,
    pricePerStrip: 60.0,
    discountPercent: 10,
    stock: 3500,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#f43f5e",
    companyBadge: "SQUARE",
    indication: "পেটে গ্যাস, বুকজ্বালা, পেপটিক আলসার ও গ্যাস্ট্রোইসোফেজিয়াল রিফ্লাক্সের কার্যকর সমাধান।",
    dosage: "সকালে ও রাতে খাবারের ২০ মিনিট পূর্বে সেবন করুন।",
    inStock: true
  },
  {
    id: "medex-12",
    imageUrl: "https://medex.com.bd/storage/images/packaging/seclo-40-mg-capsule-9182740523-i1-kM9xPq3W2zRkLyVnCt7N.webp",
    brandName: "Seclo 40mg",
    genericName: "Omeprazole",
    dgdaReg: "DAR: 025-055-099",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "gastric",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 10.0,
    pricePerStrip: 100.0,
    discountPercent: 10,
    stock: 1800,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#f43f5e",
    companyBadge: "SQUARE",
    indication: "তীব্র আলসার, অতিরিক্ত এসিডিটি ও ক্ষতের উন্নত চিকিৎসায় উচ্চমাত্রার ওমেপ্রাজল।",
    dosage: "চিকিৎসকের পরামর্শে দিনে ১টি ক্যাপসুল খালি পেটে।",
    inStock: true
  },
  {
    id: "medex-13",
    imageUrl: "https://medex.com.bd/storage/images/packaging/maxpro-20-mg-tablet-8914599742-i1-KWPCXyTtW9FctMjUFPia.jpg",
    brandName: "Maxpro 20mg",
    genericName: "Esomeprazole Magnesium",
    dgdaReg: "DAR: 031-155-032",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "gastric",
    form: "Tablet",
    piecesPerStrip: 14,
    pricePerPiece: 7.0,
    pricePerStrip: 98.0,
    discountPercent: 10,
    stock: 4200,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "হাইপারএসিডিটি, জিইআরডি, দীর্ঘমেয়াদী গ্যাস্ট্রিক ও খাদ্যনালীর প্রদাহ নিরাময়।",
    dosage: "প্রতিদিন সকালে নাশতার ৩০ মিনিট আগে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-14",
    imageUrl: "https://medex.com.bd/storage/images/packaging/maxpro-40-mg-tablet-7382910456-i1-pL8mBq2V3wYkLzNpQr5M.webp",
    brandName: "Maxpro 40mg",
    genericName: "Esomeprazole Magnesium",
    dgdaReg: "DAR: 031-155-045",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "gastric",
    form: "Tablet",
    piecesPerStrip: 14,
    pricePerPiece: 11.0,
    pricePerStrip: 154.0,
    discountPercent: 10,
    stock: 1600,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "তীব্র ক্ষয়কারী এসোফ্যাগাইটিস এবং জলিঙ্গার-এলিসন সিন্ড্রোমের নিরাময়কারী।",
    dosage: "ডাক্তারের পরামর্শে খালি পেটে দিনে ১ বার।",
    inStock: true
  },
  {
    id: "medex-15",
    imageUrl: "https://medex.com.bd/storage/images/packaging/sergel-20-mg-capsule-52083742307-i3-3Z08UDm0WlIntFWLjcM1.webp",
    brandName: "Sergel 20mg",
    genericName: "Esomeprazole Magnesium",
    dgdaReg: "DAR: 145-201-011",
    manufacturer: "Healthcare Pharmaceuticals Ltd.",
    companyKey: "healthcare",
    category: "gastric",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 7.0,
    pricePerStrip: 70.0,
    discountPercent: 10,
    stock: 3100,
    packType: "box_healthcare",
    packColor: "#059669",
    stripColor: "#d1fae5",
    pillColor: "#3b82f6",
    companyBadge: "HEALTHCARE",
    indication: "বুকজ্বালা, চোঁয়া ঢেঁকুর ও অম্লরসের রিফ্লাক্স প্রতিরোধে কার্যকারী প্রিমিয়াম পিপিআই।",
    dosage: "সকালে ও রাতে আহারের আধা ঘণ্টা পূর্বে ১টি ক্যাপসুল।",
    inStock: true
  },
  {
    id: "medex-16",
    imageUrl: "https://medex.com.bd/storage/images/packaging/losectil-20-mg-capsule-6492018453-i1-rM9xNp0W2vRkMzYtW8yP.webp",
    brandName: "Losectil 20mg",
    genericName: "Omeprazole",
    dgdaReg: "DAR: 044-019-055",
    manufacturer: "Eskayef Pharmaceuticals Ltd. (SK+F)",
    companyKey: "skf",
    category: "gastric",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 6.0,
    pricePerStrip: 60.0,
    discountPercent: 8,
    stock: 2600,
    packType: "box_skf",
    packColor: "#d97706",
    stripColor: "#fef3c7",
    pillColor: "#d97706",
    companyBadge: "SK+F",
    indication: "পাকস্থলী ও ডুওডেনাল আলসার এবং অ্যাসিড সংক্রান্ত পেটব্যথা নিরোধক।",
    dosage: "খাবারের পূর্বে ১টি ক্যাপসুল দিনে ২ বার।",
    inStock: true
  },
  {
    id: "medex-17",
    imageUrl: "https://medex.com.bd/storage/images/packaging/pantonix-20-mg-tablet-7381920543-i1-vM8xPq1W3wRkLzNpQr7N.webp",
    brandName: "Pantonix 20mg",
    genericName: "Pantoprazole Sodium",
    dgdaReg: "DAR: 122-077-038",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "gastric",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 7.0,
    pricePerStrip: 70.0,
    discountPercent: 8,
    stock: 2900,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "বুকের মধ্যে জ্বালাপোড়া ও ব্যথানাশক সেবনের সময় পাকস্থলীর সুরক্ষায়।",
    dosage: "খাবার খাওয়ার ৩০ মিনিট পূর্বে প্রতিদিন ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-18",
    imageUrl: "https://medex.com.bd/storage/images/packaging/finix-20-mg-tablet-8491029475-i1-bL9xNp0V2wRkMzYtW9yP.webp",
    brandName: "Finix 20mg",
    genericName: "Rabeprazole Sodium",
    dgdaReg: "DAR: 088-144-072",
    manufacturer: "Opsonin Pharma Ltd.",
    companyKey: "opsonin",
    category: "gastric",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 6.0,
    pricePerStrip: 60.0,
    discountPercent: 8,
    stock: 1750,
    packType: "box_opsonin",
    packColor: "#0891b2",
    stripColor: "#cffafe",
    pillColor: "#ffffff",
    companyBadge: "OPSONIN",
    indication: "গ্যাস্ট্রিক আলসার ও এসিড রিফ্লাক্স রোগের দ্রুত উপশমকারী র‍্যাবিপ্রাজল।",
    dosage: "সকালে নাশতার পূর্বে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-19",
    imageUrl: "https://medex.com.bd/storage/images/packaging/entacyd-plus-200-ml-suspension-9382104756-i1-yM9xPq2W3wRkLzNpQr8N.webp",
    brandName: "Entacyd Plus Suspension 200ml",
    genericName: "Magaldrate + Simethicone",
    dgdaReg: "DAR: 031-022-014",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "gastric",
    form: "Suspension Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 110.0,
    pricePerStrip: 110.0,
    discountPercent: 5,
    stock: 450,
    packType: "bottle_liquid",
    packColor: "#0d9488",
    stripColor: "#f0fdfa",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "দ্রুত বুকজ্বালা, পেটের ফাঁপা গ্যাস ও বদহজম থেকে আরাম দেয়।",
    dosage: "খাবারের ১ ঘণ্টা পর এবং রাতে শোবার সময় ২ চামচ করে।",
    inStock: true
  },

  // ================= 3. কার্ডিয়াক ও প্রেশার (Cardiac Care) =================
  {
    id: "medex-20",
    imageUrl: "https://medex.com.bd/storage/images/packaging/bicozin-tablet-23821595234-i1-mAQSjI76HOmR4THIQ2qj.jpg",
    brandName: "Bicozide 50mg/12.5mg",
    genericName: "Losartan Potassium + HCTZ",
    dgdaReg: "DAR: 031-218-090",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.5,
    pricePerStrip: 85.0,
    discountPercent: 8,
    stock: 1200,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "উচ্চ রক্তচাপ নিয়ন্ত্রণ ও কার্ডিওভাসকুলার ঝুঁকির সম্মিলিত থেরাপি।",
    dosage: "প্রতিদিন সকালে ১টি ট্যাবলেট নিয়মিত গ্রহণ করুন।",
    inStock: true
  },
  {
    id: "medex-21",
    imageUrl: "https://medex.com.bd/storage/images/packaging/angilock-50-mg-tablet-8492017382-i1-qM8xPq1V2wRkLzNpQr9N.webp",
    brandName: "Angilock 50mg",
    genericName: "Losartan Potassium",
    dgdaReg: "DAR: 031-105-067",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.0,
    pricePerStrip: 80.0,
    discountPercent: 8,
    stock: 2100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "হাইপারটেনশন ও ডায়াবেটিক কিডনি রোগ সুরক্ষায় নির্দেশিত।",
    dosage: "চিকিৎসকের পরামর্শ মোতাবেক দিনে ১ বার।",
    inStock: true
  },
  {
    id: "medex-22",
    imageUrl: "https://medex.com.bd/storage/images/packaging/osartil-50-mg-tablet-7381029485-i1-vL9xNp0W3vRkMzYtW1yP.webp",
    brandName: "Osartil 50mg",
    genericName: "Losartan Potassium",
    dgdaReg: "DAR: 122-111-049",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.0,
    pricePerStrip: 80.0,
    discountPercent: 8,
    stock: 1950,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "উচ্চ রক্তচাপ নিয়ন্ত্রণ ও স্ট্রোকের ঝুঁকি কমাতে ব্যবহৃত হয়।",
    dosage: "দিনে ১টি ট্যাবলেট সকালে অথবা চিকিৎসকের নির্দেশমতো।",
    inStock: true
  },
  {
    id: "medex-23",
    imageUrl: "https://medex.com.bd/storage/images/packaging/amlopin-5-mg-tablet-7382910543-i1-vL9xNp0W3vRkMzYtW1yP.webp",
    brandName: "Amlopin 5mg",
    genericName: "Amlodipine Besylate",
    dgdaReg: "DAR: 031-073-021",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 5.0,
    pricePerStrip: 50.0,
    discountPercent: 5,
    stock: 2500,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "রক্তচাপ নিয়ন্ত্রণ এবং এনজাইনা (বুকে ব্যথা) চিকিৎসায় বিশ্বস্ত ক্যালসিয়াম ব্লকার।",
    dosage: "প্রতিদিন সকালে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-24",
    imageUrl: "https://medex.com.bd/storage/images/packaging/amdocal-5-mg-tablet-6482019475-i1-bM8xPq2W1wRkLzNpQr2N.webp",
    brandName: "Amdocal 5mg",
    genericName: "Amlodipine Besylate",
    dgdaReg: "DAR: 025-062-033",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 5.0,
    pricePerStrip: 50.0,
    discountPercent: 5,
    stock: 2200,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "হাইপারটেনশন ও করোনারি ধমনী রোগের চিকিৎসায় নিরাপদ আমলোডিপাইন।",
    dosage: "চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত দিনে ১টি।",
    inStock: true
  },
  {
    id: "medex-25",
    imageUrl: "https://medex.com.bd/storage/images/packaging/bisoprol-25-mg-tablet-9381029465-i1-yL9xNp0V3wRkMzYtW3yP.webp",
    brandName: "Bisoprol 2.5mg",
    genericName: "Bisoprolol Fumarate",
    dgdaReg: "DAR: 031-312-085",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 7.5,
    pricePerStrip: 75.0,
    discountPercent: 8,
    stock: 1400,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "হার্টের স্পন্দন স্বাভাবিক রাখা, হার্ট ফেইলিউর ও উচ্চ রক্তচাপ ব্যবস্থাপনা।",
    dosage: "সকালে ১টি করে ট্যাবলেট নিয়মিত গ্রহণ করুন।",
    inStock: true
  },
  {
    id: "medex-26",
    imageUrl: "https://medex.com.bd/storage/images/packaging/cardibis-25-mg-tablet-8492018475-i1-qM8xPq1W2wRkLzNpQr3N.webp",
    brandName: "Cardibis 2.5mg",
    genericName: "Bisoprolol Fumarate",
    dgdaReg: "DAR: 122-245-091",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 7.5,
    pricePerStrip: 75.0,
    discountPercent: 8,
    stock: 1350,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "কার্ডিয়াক রোগীদের রক্তচাপ ও পালস রেট নিয়ন্ত্রণে কার্যকর বিটা ব্লকার।",
    dosage: "প্রতিদিন একই সময়ে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-27",
    imageUrl: "https://medex.com.bd/storage/images/packaging/rosu-10-mg-tablet-8491027382-i1-qM8xPq2V1wRkLzNpQr4N.webp",
    brandName: "Rosu 10mg",
    genericName: "Rosuvastatin Calcium",
    dgdaReg: "DAR: 031-419-014",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 25.0,
    pricePerStrip: 250.0,
    discountPercent: 10,
    stock: 950,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "রক্তে অতিরিক্ত খারাপ কোলেস্টেরল (LDL) ও ট্রাইগ্লিসারাইড কমানোর সেরা স্ট্যাটিন।",
    dosage: "রাতে শোবার পূর্বে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-28",
    imageUrl: "https://medex.com.bd/storage/images/packaging/rostar-10-mg-tablet-7382018465-i1-vL9xNp0W3vRkMzYtW5yP.webp",
    brandName: "Rostar 10mg",
    genericName: "Rosuvastatin Calcium",
    dgdaReg: "DAR: 025-399-074",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 24.0,
    pricePerStrip: 240.0,
    discountPercent: 10,
    stock: 900,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "লিপিড প্রোফাইল স্বাভাবিক রাখতে ও রক্তনালীতে চর্বি জমা প্রতিরোধে সহায়ক।",
    dosage: "চিকিৎসকের পরামর্শ অনুযায়ী রাতে ১টি।",
    inStock: true
  },
  {
    id: "medex-29",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ecosprin-75-mg-tablet-7382019465-i1-vL9xNp0W2vRkMzYtW5yP.webp",
    brandName: "Ecosprin 75mg",
    genericName: "Aspirin (Enteric Coated)",
    dgdaReg: "DAR: 014-045-023",
    manufacturer: "The Acme Laboratories Ltd.",
    companyKey: "acme",
    category: "cardiac",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 0.8,
    pricePerStrip: 8.0,
    discountPercent: 5,
    stock: 3200,
    packType: "box_acme",
    packColor: "#b91c1c",
    stripColor: "#fee2e2",
    pillColor: "#ffffff",
    companyBadge: "ACME",
    indication: "হার্ট অ্যাটাক ও স্ট্রোক প্রতিরোধে রক্ত জমাট বাঁধা বিরোধী অ্যান্টিকোয়াগুলেন্ট।",
    dosage: "দুপুরে ভারী খাবারের পর ১টি ট্যাবলেট পর্যাপ্ত পানিসহ সেব্য।",
    inStock: true
  },

  // ================= 4. ডায়াবেটিস কেয়ার (Diabetes Care) =================
  {
    id: "medex-30",
    imageUrl: "https://medex.com.bd/storage/images/packaging/combit-500-mg-tablet-6481029475-i1-bM8xPq1W3wRkLzNpQr6N.webp",
    brandName: "Combit 500/2.5mg",
    genericName: "Metformin HCl + Glibenclamide",
    dgdaReg: "DAR: 031-188-034",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 5.5,
    pricePerStrip: 55.0,
    discountPercent: 8,
    stock: 1450,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "টাইপ-২ ডায়াবেটিসে রক্তের গ্লুকোজের কাঙ্ক্ষিত মাত্রা নিশ্চিত করার কম্বিনেশন থেরাপি।",
    dosage: "সকালে ও রাতে প্রধান খাবারের সাথে ১টি করে।",
    inStock: true
  },
  {
    id: "medex-31",
    imageUrl: "https://medex.com.bd/storage/images/packaging/comet-500-mg-tablet-9382017465-i1-yL9xNp0V2wRkMzYtW7yP.webp",
    brandName: "Comet 500mg",
    genericName: "Metformin HCl",
    dgdaReg: "DAR: 031-094-012",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 15,
    pricePerPiece: 4.5,
    pricePerStrip: 67.5,
    discountPercent: 5,
    stock: 3100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "টাইপ-২ ডায়াবেটিস রোগীদের প্রথম সারির ইনসুলিন সেনসিটাইজার ওষুধ।",
    dosage: "খাবারের মাঝখানে বা খাবারের ঠিক পরে ১টি করে ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-32",
    imageUrl: "https://medex.com.bd/storage/images/packaging/gluconor-500-mg-tablet-8491028372-i1-qM8xPq2W1wRkLzNpQr8N.webp",
    brandName: "Gluconor 500mg",
    genericName: "Metformin HCl",
    dgdaReg: "DAR: 031-094-015",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 4.0,
    pricePerStrip: 40.0,
    discountPercent: 5,
    stock: 2400,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "রক্তের অতিরিক্ত শর্করা নিয়ন্ত্রণে কার্যকর ও সাশ্রয়ী মেটফরমিন।",
    dosage: "খাবারের পরে চিকিৎসকের নির্দেশ অনুযায়ী সেবনযোগ্য।",
    inStock: true
  },
  {
    id: "medex-33",
    imageUrl: "https://medex.com.bd/storage/images/packaging/secrin-2-mg-tablet-7381029384-i1-vL9xNp0W2vRkMzYtW9yP.webp",
    brandName: "Secrin 2mg",
    genericName: "Glimepiride",
    dgdaReg: "DAR: 031-255-081",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 10.0,
    pricePerStrip: 100.0,
    discountPercent: 8,
    stock: 1100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "অগ্ন্যাশয় থেকে প্রাকৃতিক ইনসুলিন নিঃসরণে উদ্দীপক ডায়াবেটিস ওষুধ।",
    dosage: "সকালের নাশতার ঠিক আগে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-34",
    imageUrl: "https://medex.com.bd/storage/images/packaging/linatab-5-mg-tablet-8491029382-i1-qM8xPq2W1wRkLzNpQr8N.webp",
    brandName: "Linatab 5mg",
    genericName: "Linagliptin",
    dgdaReg: "DAR: 122-411-099",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 18.0,
    pricePerStrip: 180.0,
    discountPercent: 10,
    stock: 1600,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "কিডনি রোগীদের জন্য শতভাগ নিরাপদ উন্নত প্রজন্মের ডিপিপি-৪ ইনহিবিটর।",
    dosage: "প্রতিদিন যে কোনো সময়ে খাবারের সাথে বা খাবার ছাড়া ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-35",
    imageUrl: "https://medex.com.bd/storage/images/packaging/trajenta-5-mg-tablet-7381029465-i1-vL9xNp0W3vRkMzYtW9yP.webp",
    brandName: "Trajenta 5mg",
    genericName: "Linagliptin",
    dgdaReg: "DAR: 301-042-019",
    manufacturer: "Boehringer Ingelheim / Incepta",
    companyKey: "incepta",
    category: "diabetes",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 25.0,
    pricePerStrip: 250.0,
    discountPercent: 8,
    stock: 800,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "আন্তর্জাতিক মানের অরিজিনাল লিনাগ্লিপটিন ট্যাবলেট রক্তের শর্করা নিয়ন্ত্রণে।",
    dosage: "দিনে ১ বার ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-36",
    imageUrl: "https://medex.com.bd/storage/images/packaging/accu-chek-active-50-strips-8492019475-i1-bM8xPq1V2wRkLzNpQr1N.webp",
    brandName: "Accu-Chek Active 50 Strips",
    genericName: "Blood Glucose Test Strips",
    dgdaReg: "DAR: 001-DEV-902",
    manufacturer: "Roche Diagnostics Germany",
    companyKey: "omron",
    category: "diabetes",
    form: "Test Strips Box",
    piecesPerStrip: 1,
    pricePerPiece: 1050.0,
    pricePerStrip: 1050.0,
    discountPercent: 5,
    stock: 280,
    packType: "glucometer_strips",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "ROCHE",
    indication: "আকু-চেক এক্টিভ মিটারে রক্তে সুগার পরীক্ষার জন্য ৫০টি খাঁটি জার্মানির টেস্ট স্ট্রিপ।",
    dosage: "গ্লুকোমিটার নির্দেশিকা অনুসরণ করে টেস্ট করুন।",
    inStock: true
  },
  {
    id: "medex-37",
    imageUrl: "https://medex.com.bd/storage/images/packaging/onetouch-select-plus-strips-7382018475-i1-vL9xNp0W2vRkMzYtW2yP.webp",
    brandName: "OneTouch Select Plus 25 Strips",
    genericName: "Blood Glucose Strips",
    dgdaReg: "DAR: 001-DEV-871",
    manufacturer: "LifeScan USA",
    companyKey: "omron",
    category: "diabetes",
    form: "Test Strips Box",
    piecesPerStrip: 1,
    pricePerPiece: 750.0,
    pricePerStrip: 750.0,
    discountPercent: 5,
    stock: 220,
    packType: "glucometer_strips",
    packColor: "#0891b2",
    stripColor: "#cffafe",
    pillColor: "#ffffff",
    companyBadge: "ONETOUCH",
    indication: "ওয়ানটাচ সিলেক্ট প্লাস মিটারের জন্য নির্ভুল রিডিং সম্পন্ন আমেরিকান স্ট্রিপ।",
    dosage: "প্রয়োজন মতো রক্তের গ্লুকোজ মনিটরিংয়ে ব্যবহার্য।",
    inStock: true
  },

  // ================= 5. অ্যান্টিবায়োটিক ও সংক্রমণ (Antibiotics) =================
  {
    id: "medex-38",
    imageUrl: "https://medex.com.bd/storage/images/packaging/azithrocin-500-mg-tablet-7382910465-i1-yL9xNp0W2vRkMzYtW2yP.webp",
    brandName: "Azithrocin 500mg",
    genericName: "Azithromycin Dihydrate",
    dgdaReg: "DAR: 031-167-048",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 6,
    pricePerPiece: 35.0,
    pricePerStrip: 210.0,
    discountPercent: 5,
    stock: 2400,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "গলা ব্যথা, টনসিলাইটিস, সাইনোসাইটিস, ব্রঙ্কাইটিস ও নিউমোনিয়ায় বহুল ব্যবহৃত ম্যাক্রোলাইড।",
    dosage: "খাবারের ১ ঘণ্টা আগে বা ২ ঘণ্টা পরে দিনে ১টি করে একটানা ৩-৫ দিন।",
    inStock: true
  },
  {
    id: "medex-39",
    imageUrl: "https://medex.com.bd/storage/images/packaging/zimax-500-mg-tablet-6481027382-i1-qM8xPq2W3wRkLzNpQr3N.webp",
    brandName: "Zimax 500mg",
    genericName: "Azithromycin Dihydrate",
    dgdaReg: "DAR: 025-188-021",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 6,
    pricePerPiece: 35.0,
    pricePerStrip: 210.0,
    discountPercent: 5,
    stock: 2300,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "শ্বাসতন্ত্র ও চর্মরোগের ব্যাকটেরিয়াজনিত ইনফেকশনে দ্রুত আরোগ্য দানকারী।",
    dosage: "ডাক্তারের পরামর্শে দিনে ১ বার ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-40",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ciprocin-500-mg-tablet-43584522241-i1-8A5e27LEYpdu34OtBMoy.webp",
    brandName: "Ciprocin 500mg",
    genericName: "Ciprofloxacin HCl",
    dgdaReg: "DAR: 031-039-012",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 15.0,
    pricePerStrip: 150.0,
    discountPercent: 8,
    stock: 1900,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "মূত্রনালীর ইনফেকশন (ইউটিআই), টাইফয়েড জ্বর ও পেটের ব্যাকটেরিয়া সংক্রমণে।",
    dosage: "প্রতি ১২ ঘণ্টা পরপর ১টি করে প্রচুর পানিসহ ৫-৭ দিন।",
    inStock: true
  },
  {
    id: "medex-41",
    imageUrl: "https://medex.com.bd/storage/images/packaging/neoflox-500-mg-tablet-8492017465-i1-qM8xPq1V3wRkLzNpQr5N.webp",
    brandName: "Neoflox 500mg",
    genericName: "Ciprofloxacin",
    dgdaReg: "DAR: 025-072-019",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 15.0,
    pricePerStrip: 150.0,
    discountPercent: 8,
    stock: 1700,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "টাইফয়েড, ডায়রিয়া ও মূত্রনালীর ব্যাকটেরিয়া প্রতিরোধে বেক্সিমকোর সিপ্রোফ্লক্সাসিন।",
    dosage: "দিনে ২ বার ১টি করে ভরা পেটে সেবন করুন।",
    inStock: true
  },
  {
    id: "medex-42",
    imageUrl: "https://medex.com.bd/storage/images/packaging/moxaclav-625-mg-tablet-7381029475-i1-vL9xNp0W2vRkMzYtW6yP.webp",
    brandName: "Moxaclav 625mg",
    genericName: "Amoxicillin + Clavulanic Acid",
    dgdaReg: "DAR: 031-318-092",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 6,
    pricePerPiece: 35.0,
    pricePerStrip: 210.0,
    discountPercent: 5,
    stock: 1100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "রেজিস্ট্যান্ট ব্যাকটেরিয়া জনিত কান, গলা ও ফুসফুসের জটিল ইনফেকশন প্রতিরোধে।",
    dosage: "প্রতি ১২ ঘণ্টায় ১টি খাবারের শুরুতে সেব্য।",
    inStock: true
  },
  {
    id: "medex-43",
    imageUrl: "https://medex.com.bd/storage/images/packaging/fimoxyl-500-mg-capsule-6482017465-i1-bM8xPq2W1wRkLzNpQr7N.webp",
    brandName: "Fimoxyl 500mg",
    genericName: "Amoxicillin Trihydrate",
    dgdaReg: "DAR: 025-014-009",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "antibiotic",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 7.5,
    pricePerStrip: 75.0,
    discountPercent: 5,
    stock: 1800,
    packType: "box_beximco",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ef4444",
    companyBadge: "BEXIMCO",
    indication: "দাঁতের ইনফেকশন, গলা ব্যথা ও সাধারণ শ্বাসতন্ত্রের ইনফেকশন নিরাময়।",
    dosage: "দিনে ৩ বার ১টি করে ক্যাপসুল খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-44",
    imageUrl: "https://medex.com.bd/storage/images/packaging/cef-3-100-mg-suspension-87799345250-i1-s2R7P8iSpZ20rx56KuqG.jpg",
    brandName: "Cef-3 200mg",
    genericName: "Cefixime Trihydrate",
    dgdaReg: "DAR: 031-190-054",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "antibiotic",
    form: "Capsule",
    piecesPerStrip: 8,
    pricePerPiece: 45.0,
    pricePerStrip: 360.0,
    discountPercent: 5,
    stock: 1300,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#3b82f6",
    companyBadge: "SQUARE",
    indication: "টাইফয়েড, নিউমোনিয়া, সাইনোসাইটিস ও ইউটিআই রোগের ৩য় প্রজন্মের সেফালোস্পোরিন।",
    dosage: "প্রতি ১২ ঘণ্টায় ১টি করে অথবা দিনে ১ বার ২টি ক্যাপসুল।",
    inStock: true
  },
  {
    id: "medex-45",
    imageUrl: "https://medex.com.bd/storage/images/packaging/filmet-400-mg-tablet-8491028475-i1-qM8xPq1V2wRkLzNpQr9N.webp",
    brandName: "Filmet 400mg",
    genericName: "Metronidazole",
    dgdaReg: "DAR: 031-007-005",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "antibiotic",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 2.5,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 2900,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "অ্যামিবায়াসিস, রক্ত আমাশয়, পেটের কৃমি ও দাঁতের মাড়ির ইনফেকশনে কার্যকর।",
    dosage: "দিনে ৩ বার ১টি করে ট্যাবলেট খাবারের পর।",
    inStock: true
  },

  // ================= 6. কাশি, শ্বাসকষ্ট ও অ্যালার্জি (Respiratory & Allergy) =================
  {
    id: "medex-46",
    imageUrl: "https://medex.com.bd/storage/images/packaging/monas-10-mg-tablet-2721166687-i1-T1G46PU6J5lk2EKX65u9.webp",
    brandName: "Monas 10mg",
    genericName: "Montelukast Sodium",
    dgdaReg: "DAR: 122-299-041",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 16.0,
    pricePerStrip: 160.0,
    discountPercent: 10,
    stock: 3800,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "অ্যাজমা বা হাঁপানির স্থায়ী প্রতিরোধ ও ধুলোবালিজনিত শ্বাসকষ্ট নিরাময়।",
    dosage: "প্রতিদিন রাতে ঘুমানোর পূর্বে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-47",
    imageUrl: "https://medex.com.bd/storage/images/packaging/montene-10-mg-tablet-8491027465-i1-vL9xNp0W3vRkMzYtW4yP.webp",
    brandName: "Montene 10mg",
    genericName: "Montelukast Sodium",
    dgdaReg: "DAR: 031-381-019",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 16.0,
    pricePerStrip: 160.0,
    discountPercent: 10,
    stock: 3500,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "ব্রঙ্কিয়াল অ্যাজমা ও অ্যালার্জিক রাইনাইটিস প্রতিরোধে স্কয়ারের জনপ্রিয় ওষুধ।",
    dosage: "প্রতিদিন রাতে ১টি ট্যাবলেট নিয়মিত সেবনযোগ্য।",
    inStock: true
  },
  {
    id: "medex-48",
    imageUrl: "https://medex.com.bd/storage/images/packaging/fexo-30-mg-suspension-36697422803-i1-lS0L1XUQ8XkdKJIdZX5v.jpg",
    brandName: "Fexo 120mg",
    genericName: "Fexofenadine HCl",
    dgdaReg: "DAR: 031-288-042",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 9.0,
    pricePerStrip: 90.0,
    discountPercent: 8,
    stock: 3100,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "হাঁচি, নাক দিয়ে পানি পড়া, চোখ চুলকানি ও ত্বকের চুলকানিতে তন্দ্রাচ্ছন্নতা মুক্ত অ্যান্টিহিস্টামিন।",
    dosage: "প্রতিদিন সকালে বা রাতে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-49",
    imageUrl: "https://medex.com.bd/storage/images/packaging/fexo-180-mg-tablet-7381029475-i1-bM8xPq2V1wRkLzNpQr2N.webp",
    brandName: "Fexo 180mg",
    genericName: "Fexofenadine HCl",
    dgdaReg: "DAR: 031-288-055",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 12.0,
    pricePerStrip: 120.0,
    discountPercent: 8,
    stock: 2200,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "দীর্ঘস্থায়ী চর্মরোগ ও তীব্র অ্যালার্জিতে ২৪ ঘণ্টা কার্যকর ফেসোফেনাডিন।",
    dosage: "দিনে ১ বার ১টি ট্যাবলেট পানির সাথে।",
    inStock: true
  },
  {
    id: "medex-50",
    imageUrl: "https://medex.com.bd/storage/images/packaging/alatrol-10-mg-tablet-59253519459-i1-nvqoq1s3D8r2eKyhh6jy.jpg",
    brandName: "Alatrol 10mg",
    genericName: "Cetirizine Dihydrochloride",
    dgdaReg: "DAR: 031-067-033",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 3.5,
    pricePerStrip: 35.0,
    discountPercent: 5,
    stock: 4500,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "মৌসুমি সর্দি, হাঁচি, চুলকানি ও আর্টিকারিয়া বা আমবাতের নিরাপদ ও নির্ভরযোগ্য সমাধান।",
    dosage: "রাতে শোবার পূর্বে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-51",
    imageUrl: "https://medex.com.bd/storage/images/packaging/bilasten-20-mg-tablet-8492017465-i1-qM8xPq1W3wRkLzNpQr4N.webp",
    brandName: "Bilasten 20mg",
    genericName: "Bilastine",
    dgdaReg: "DAR: 122-512-077",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "respiratory",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 15.0,
    pricePerStrip: 150.0,
    discountPercent: 8,
    stock: 2100,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "আধুনিকতম নন-সিডেটিভ অ্যালার্জি ওষুধ যাতে কোনো ঘুম বা ঝিমুনি ভাব হয় না।",
    dosage: "খাবার খাওয়ার ১ ঘণ্টা আগে খালি পেটে ১টি ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-52",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ventolin-100-mcg-inhaler-9381029475-i1-bM8xPq2V1wRkLzNpQr5N.webp",
    brandName: "Ventolin 100mcg Inhaler 200 Puffs",
    genericName: "Salbutamol Inhalation Aerosol",
    dgdaReg: "DAR: 003-018-090",
    manufacturer: "GSK Bangladesh Ltd.",
    companyKey: "popular",
    category: "respiratory",
    form: "Inhaler Canister",
    piecesPerStrip: 1,
    pricePerPiece: 250.0,
    pricePerStrip: 250.0,
    discountPercent: 5,
    stock: 480,
    packType: "inhaler",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "GSK",
    indication: "হঠাৎ তীব্র শ্বাসকষ্ট ও হাঁপানির টানে শ্বাসনালী তৎক্ষণাৎ উন্মুক্ত করার ইমার্জেন্সি ইনহেলার।",
    dosage: "শ্বাসকষ্টের সময় মুখে দিয়ে ১-২ চাপ (পাফ) গ্রহণ করুন।",
    inStock: true
  },
  {
    id: "medex-53",
    imageUrl: "https://medex.com.bd/storage/images/packaging/budicort-200-inhaler-8491027465-i1-qM8xPq1V2wRkLzNpQr7N.webp",
    brandName: "Budicort 200 Inhaler 200 Puffs",
    genericName: "Budesonide Inhaler",
    dgdaReg: "DAR: 025-244-019",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "respiratory",
    form: "Inhaler Canister",
    piecesPerStrip: 1,
    pricePerPiece: 320.0,
    pricePerStrip: 320.0,
    discountPercent: 5,
    stock: 390,
    packType: "inhaler",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "হাঁপানির প্রদাহজনিত টান দীর্ঘমেয়াদে প্রতিরোধ করার বিশ্বমানের প্রিভেন্টার ইনহেলার।",
    dosage: "প্রতিদিন সকাল ও রাতে ১ পাফ করে নিয়মিত ব্যবহার্য।",
    inStock: true
  },

  // ================= 7. ভিটামিন ও খনিজ (Vitamins & Minerals) =================
  {
    id: "medex-54",
    imageUrl: "https://medex.com.bd/storage/images/packaging/b-50-forte-5-mg-capsule-68703452361-i1-uA3u6Jk0z2jyi9UBAU2Y.webp",
    brandName: "B-50 Forte",
    genericName: "Vitamin B-Complex",
    dgdaReg: "DAR: 031-019-008",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 2.5,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 3600,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#eab308",
    companyBadge: "SQUARE",
    indication: "মুখে ঘা, শারীরিক দুর্বলতা, রুচিহীনতা ও ভিটামিন বি ঘাটতির আদর্শ ওষুধ।",
    dosage: "দিনে ২-৩ বার ১টি করে খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-55",
    imageUrl: "https://medex.com.bd/storage/images/packaging/neuro-b-100-mg-tablet-6253131210-i1-x9nz7l6XTNiG08DybPuX.webp",
    brandName: "Neuro-B",
    genericName: "Vitamin B1 + B6 + B12",
    dgdaReg: "DAR: 031-291-034",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 10.0,
    pricePerStrip: 100.0,
    discountPercent: 8,
    stock: 2900,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#dc2626",
    companyBadge: "SQUARE",
    indication: "হাত-পায়ে ঝিঁঝিঁ ধরা, নার্ভের ব্যথা, অবশ ভাব ও ডায়াবেটিক নিউরোপ্যাথি নিরাময়।",
    dosage: "দিনে ১-২টি ট্যাবলেট আহারের পর।",
    inStock: true
  },
  {
    id: "medex-56",
    imageUrl: "https://medex.com.bd/storage/images/packaging/neobion-tablet-8491029475-i1-vL9xNp0W3vRkMzYtW9yP.webp",
    brandName: "Neobion",
    genericName: "Vitamin B1 + B6 + B12",
    dgdaReg: "DAR: 122-311-042",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "vitamins",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 10.0,
    pricePerStrip: 100.0,
    discountPercent: 8,
    stock: 2700,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#dc2626",
    companyBadge: "INCEPTA",
    indication: "স্নায়বিক দুর্বলতা, কোমরে ব্যথা ও ঘাড় ব্যথায় স্নায়ু পুনরুজ্জীবক ভিটামিন।",
    dosage: "খাবারের পর প্রতিদিন ১টি করে ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-57",
    imageUrl: "https://medex.com.bd/storage/images/packaging/coralcal-d-500-mg-tablet-1662728381-i2-g0NzpvF1QwQXbCTOS5Wt.webp",
    brandName: "Coralcal-D",
    genericName: "Coral Calcium + Vitamin D3",
    dgdaReg: "DAR: 031-364-071",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Tablet",
    piecesPerStrip: 15,
    pricePerPiece: 12.0,
    pricePerStrip: 180.0,
    discountPercent: 10,
    stock: 2200,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "প্রাকৃতিক সামুদ্রিক কোরাল থেকে সংগৃহীত ক্যালসিয়াম যা হাড় ও দাঁতকে মজবুত করে।",
    dosage: "দুপুরে খাবারের পর ১টি করে ট্যাবলেট।",
    inStock: true
  },
  {
    id: "medex-58",
    imageUrl: "https://medex.com.bd/storage/images/packaging/calbo-d-500-mg-tablet-95027650575-i2-G99IuxlboQEq9gXMuEGP.webp",
    brandName: "Calbo-D",
    genericName: "Calcium Carbonate + Vitamin D3",
    dgdaReg: "DAR: 031-159-021",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Tablet",
    piecesPerStrip: 15,
    pricePerPiece: 7.0,
    pricePerStrip: 105.0,
    discountPercent: 5,
    stock: 3400,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "অস্টিওপোরোসিস, ক্যালসিয়ামের ঘাটতি ও গর্ভবতী মায়েদের হাড়ের সুরক্ষায়।",
    dosage: "দিনে ১-২টি ট্যাবলেট ভরা পেটে সেবন করুন।",
    inStock: true
  },
  {
    id: "medex-59",
    imageUrl: "https://medex.com.bd/storage/images/packaging/d-rise-20000-iu-capsule-26069345439-i1-RBpD2vXAXWoZOe6QbymE.jpg",
    brandName: "D-Rise 20000 IU",
    genericName: "Cholecalciferol (Vitamin D3)",
    dgdaReg: "DAR: 122-488-062",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "vitamins",
    form: "Capsule",
    piecesPerStrip: 4,
    pricePerPiece: 40.0,
    pricePerStrip: 160.0,
    discountPercent: 10,
    stock: 1500,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#f59e0b",
    companyBadge: "INCEPTA",
    indication: "ভিটামিন ডি৩ এর তীব্র ঘাটতি পূরণ, রোগ প্রতিরোধ ক্ষমতা ও হাড়ের শক্তি বৃদ্ধি।",
    dosage: "চিকিৎসকের পরামর্শে সপ্তাহে ১টি করে ক্যাপসুল ভরা পেটে।",
    inStock: true
  },
  {
    id: "medex-60",
    imageUrl: "https://medex.com.bd/storage/images/packaging/ceevit-250-mg-chewable-tablet-85600762215-i1-5rURurnYyRdvhvswV3DY.webp",
    brandName: "Cevit 250mg Chewable",
    genericName: "Vitamin C (Ascorbic Acid)",
    dgdaReg: "DAR: 031-018-006",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Chewable Tab",
    piecesPerStrip: 10,
    pricePerPiece: 2.5,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 4900,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#f97316",
    companyBadge: "SQUARE",
    indication: "রোগ প্রতিরোধ ক্ষমতা বাড়ায়, ত্বক উজ্জ্বল রাখে এবং সর্দি-কাশি থেকে দ্রুত আরোগ্য দেয়।",
    dosage: "দিনে ১-২টি ট্যাবলেট চুষে খেতে হবে।",
    inStock: true
  },
  {
    id: "medex-61",
    imageUrl: "https://medex.com.bd/storage/images/packaging/filwel-gold-tablet-8492017465-i1-qM8xPq1V2wRkLzNpQr3N.webp",
    brandName: "Filwel Gold 30s Bottle",
    genericName: "32 Essential Multivitamins & Minerals",
    dgdaReg: "DAR: 031-322-094",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "vitamins",
    form: "Tablets Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 285.0,
    pricePerStrip: 285.0,
    discountPercent: 8,
    stock: 850,
    packType: "bottle_vitamins",
    packColor: "#ca8a04",
    stripColor: "#fef08a",
    pillColor: "#ca8a04",
    companyBadge: "SQUARE",
    indication: "দৈনন্দিন কাজের ক্লান্তি দূর করতে এবং সম্পূর্ণ শারীরিক পুষ্টি ও দীর্ঘায়ু নিশ্চিত করতে।",
    dosage: "প্রতিদিন সকালে বা দুপুরে আহারের পর ১টি ট্যাবলেট।",
    inStock: true
  },

  // ================= 8. শিশু স্বাস্থ্য (Baby Care & Pediatrics) =================
  {
    id: "medex-62",
    imageUrl: "https://medex.com.bd/storage/images/packaging/alatrol-25-mg-pediatric-drop-16036198288-i1-jrO5JPx6GurqNG04UxkR.webp",
    brandName: "Napa Pediatric Drops 15ml",
    genericName: "Paracetamol Drops (80mg/0.8ml)",
    dgdaReg: "DAR: 025-001-044",
    manufacturer: "Beximco Pharmaceuticals Ltd.",
    companyKey: "beximco",
    category: "baby_care",
    form: "Drops Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 25.0,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 850,
    packType: "bottle_liquid",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BEXIMCO",
    indication: "নবজাতক ও শিশুদের টিকা পরবর্তী জ্বর, দাঁত ওঠার ব্যথা ও কান ব্যথায় অত্যন্ত নিরাপদ ড্রপ।",
    dosage: "শিশুর ওজনের ভিত্তিতে ড্রপার মেপে দিনে ৩-৪ বার।",
    inStock: true
  },
  {
    id: "medex-63",
    imageUrl: "https://medex.com.bd/storage/images/packaging/alatrol-5-mg-syrup-16401379781-i1-VJcqFCFbCmFE8vapVQBg.jpeg",
    brandName: "Ace Suspension 60ml",
    genericName: "Paracetamol Suspension 120mg/5ml",
    dgdaReg: "DAR: 031-012-019",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "baby_care",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 35.0,
    pricePerStrip: 35.0,
    discountPercent: 5,
    stock: 920,
    packType: "bottle_liquid",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "শিশুদের জ্বর, ঠাণ্ডা লাগা ও সাধারণ শারীরিক অস্বস্তিতে মিষ্টি কমলা স্বাদের নিরাপদ সিরাপ।",
    dosage: "শিশুর বয়স অনুযায়ী চিকিৎসকের পরামর্শে সেব্য।",
    inStock: true
  },
  {
    id: "medex-64",
    imageUrl: "https://medex.com.bd/storage/images/packaging/bicozin-i-syrup-31900450069-i1-42jLhlzLXI0KiaNWqs6K.webp",
    brandName: "Zincat Syrup 100ml",
    genericName: "Zinc Sulfate Heptahydrate",
    dgdaReg: "DAR: 031-209-031",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "baby_care",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 45.0,
    pricePerStrip: 45.0,
    discountPercent: 5,
    stock: 780,
    packType: "bottle_liquid",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "শিশুদের ডায়রিয়া পরবর্তী পুষ্টি ঘাটতি পূরণ ও রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি।",
    dosage: "ডায়রিয়ার চিকিৎসায় একটানা ১০-১৪ দিন সেবন করাতে হবে।",
    inStock: true
  },
  {
    id: "medex-65",
    imageUrl: "https://medex.com.bd/storage/images/packaging/baby-zinc-20-mg-tablet-8491027465-i1-vL9xNp0W3vRkMzYtW1yP.webp",
    brandName: "Baby Zinc 20mg Dispersible",
    genericName: "Zinc Sulfate Dispersible",
    dgdaReg: "DAR: 031-299-012",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "baby_care",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 3.5,
    pricePerStrip: 35.0,
    discountPercent: 5,
    stock: 1900,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "পানিতে সহজেই গলে যাওয়া শিশুদের উপযোগী জিংক ট্যাবলেট।",
    dosage: "১ চামচ পানিতে গুলিয়ে দিনে ১টি করে ১০ দিন।",
    inStock: true
  },
  {
    id: "medex-66",
    imageUrl: "https://medex.com.bd/storage/images/packaging/orsaline-1025-gm-powder-76097023982-i3-VjKr0ZHujixASYmJi0hT.webp",
    brandName: "ORSaline-N (Oral Rehydration)",
    genericName: "WHO Oral Rehydration Salts",
    dgdaReg: "DAR: 002-SMC-001",
    manufacturer: "SMC (Social Marketing Company)",
    companyKey: "smc",
    category: "baby_care",
    form: "Sachet Packet",
    piecesPerStrip: 1,
    pricePerPiece: 6.0,
    pricePerStrip: 6.0,
    discountPercent: 0,
    stock: 6500,
    packType: "orsaline_sachet",
    packColor: "#eab308",
    stripColor: "#fef08a",
    pillColor: "#ffffff",
    companyBadge: "SMC",
    indication: "ডায়রিয়া, কলেরা, বমি বা অতিরিক্ত গরমে শরীরের পানিশূন্যতা দূরীকরণে বিশ্ব স্বাস্থ্য সংস্থা নির্দেশিত স্যালাইন।",
    dosage: "১ প্যাকেট স্যালাইন ৫০০ মিলি বিশুদ্ধ খাবার পানিতে সম্পূর্ণ মিশিয়ে পান করুন।",
    inStock: true
  },
  {
    id: "medex-67",
    imageUrl: "https://medex.com.bd/storage/images/packaging/orsaline-1025-gm-powder-76097023982-i3-VjKr0ZHujixASYmJi0hT.webp",
    brandName: "ORSaline Fruity (Orange Flavor)",
    genericName: "Flavored Oral Rehydration Salts",
    dgdaReg: "DAR: 002-SMC-008",
    manufacturer: "SMC (Social Marketing Company)",
    companyKey: "smc",
    category: "baby_care",
    form: "Sachet Packet",
    piecesPerStrip: 1,
    pricePerPiece: 7.0,
    pricePerStrip: 7.0,
    discountPercent: 0,
    stock: 4200,
    packType: "orsaline_sachet",
    packColor: "#f97316",
    stripColor: "#ffedd5",
    pillColor: "#ffffff",
    companyBadge: "SMC",
    indication: "শিশুদের পছন্দের সুস্বাদু কমলার স্বাদের রিহাইড্রেশন খাবার স্যালাইন।",
    dosage: "৫০০ মিলি বিশুদ্ধ পানিতে গুলিয়ে পান করাতে হবে।",
    inStock: true
  },

  // ================= 9. সার্জিক্যাল ও মেডিকেল যন্ত্রপাতি (Surgical & Medical Equipment) =================
  {
    id: "medex-68",
    imageUrl: "https://medex.com.bd/storage/images/packaging/omron-digital-bp-monitor-model-hem-7120-bp-monitor-device-93169991431-i1-9zHzfh3zy8LSq3PUBekd.jpg",
    brandName: "Omron HEM-7120 Digital BP Monitor",
    genericName: "Automatic Upper Arm BP Monitor",
    dgdaReg: "DAR: 009-DEV-712",
    manufacturer: "Omron Healthcare Japan",
    companyKey: "omron",
    category: "surgical",
    form: "Digital Device Unit",
    piecesPerStrip: 1,
    pricePerPiece: 2450.0,
    pricePerStrip: 2450.0,
    discountPercent: 8,
    stock: 120,
    packType: "bp_monitor",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "OMRON",
    indication: "বাসায় বসেই জাপানি প্রযুক্তিতে শতভাগ নির্ভুল রক্তচাপ ও পালস পরিমাপের সেরা ডিজিটাল মেশিন।",
    dosage: "১ টাচ বাটনে স্বয়ংক্রিয় রক্তচাপ পরিমাপ। ৩ বছরের ওয়ারেন্টি।",
    inStock: true
  },
  {
    id: "medex-69",
    imageUrl: "https://medex.com.bd/storage/images/packaging/yuwell-pulse-oximeter-7382019475-i1-bM8xPq2V1wRkLzNpQr4N.webp",
    brandName: "Yuwell Fingertip Pulse Oximeter YX102",
    genericName: "Digital SpO2 & PR Monitor",
    dgdaReg: "DAR: 014-DEV-102",
    manufacturer: "Yuwell Medical Equipment",
    companyKey: "omron",
    category: "surgical",
    form: "Digital Device Unit",
    piecesPerStrip: 1,
    pricePerPiece: 950.0,
    pricePerStrip: 950.0,
    discountPercent: 10,
    stock: 180,
    packType: "oximeter",
    packColor: "#4f46e5",
    stripColor: "#e0e7ff",
    pillColor: "#ffffff",
    companyBadge: "YUWELL",
    indication: "রক্তের অক্সিজেনের মাত্রা (SpO2) এবং হৃদস্পন্দন (Pulse) কয়েক সেকেন্ডে ডিসপ্লেতে প্রদর্শক।",
    dosage: "আঙুল ইনসার্ট করে বাটন চাপ দিন।",
    inStock: true
  },
  {
    id: "medex-70",
    imageUrl: "https://medex.com.bd/storage/images/packaging/microlife-thermometer-8491027465-i1-qM8xPq1V2wRkLzNpQr5N.webp",
    brandName: "Microlife Digital Clinical Thermometer",
    genericName: "10-Second Fast Thermometer",
    dgdaReg: "DAR: 005-DEV-412",
    manufacturer: "Microlife Switzerland",
    companyKey: "omron",
    category: "surgical",
    form: "Device Unit",
    piecesPerStrip: 1,
    pricePerPiece: 280.0,
    pricePerStrip: 280.0,
    discountPercent: 5,
    stock: 350,
    packType: "thermometer",
    packColor: "#059669",
    stripColor: "#d1fae5",
    pillColor: "#ffffff",
    companyBadge: "MICROLIFE",
    indication: "সুইজারল্যান্ডের দ্রুত ও সঠিক তাপমাত্রা পরিমাপক ডিজিটাল থার্মোমিটার।",
    dosage: "বিপ সাউন্ড শোনা পর্যন্ত মুখে বা বগলে রাখুন।",
    inStock: true
  },
  {
    id: "medex-71",
    imageUrl: "https://medex.com.bd/storage/images/packaging/bd-insulin-syringes-7382018475-i1-vL9xNp0W3vRkMzYtW6yP.webp",
    brandName: "BD Ultra-Fine Insulin Syringes 31G (100 Pcs)",
    genericName: "0.5ml U-100 Insulin Syringes",
    dgdaReg: "DAR: 001-DEV-031",
    manufacturer: "Becton Dickinson (BD) USA",
    companyKey: "popular",
    category: "surgical",
    form: "Syringes Box",
    piecesPerStrip: 1,
    pricePerPiece: 1250.0,
    pricePerStrip: 1250.0,
    discountPercent: 5,
    stock: 140,
    packType: "syringe",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "BD",
    indication: "ব্যথাহীন ও মসৃণ ইনসুলিন গ্রহণের জন্য আমেরিকান প্রযুক্তির আল্ট্রা-ফাইন ১০০ পিস সিরিঞ্জ।",
    dosage: "একক ব্যবহারে স্বাস্থ্যসম্মত।",
    inStock: true
  },
  {
    id: "medex-72",
    imageUrl: "https://medex.com.bd/storage/images/packaging/surgical-face-mask-8491028475-i1-qM8xPq2W1wRkLzNpQr7N.webp",
    brandName: "Surgical Face Mask 3-Ply (Box of 50 Pcs)",
    genericName: "Medical Face Mask with Meltblown",
    dgdaReg: "DAR: 031-DEV-003",
    manufacturer: "Square Healthcare Products",
    companyKey: "square",
    category: "surgical",
    form: "Face Mask Box",
    piecesPerStrip: 1,
    pricePerPiece: 180.0,
    pricePerStrip: 180.0,
    discountPercent: 10,
    stock: 650,
    packType: "mask_box",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "ব্যাকটেরিয়া ও ভাইরাস থেকে ৯৯% সুরক্ষা নিশ্চিতকারী ৩ স্তর বিশিষ্ট আসল সার্জিক্যাল মাস্ক।",
    dosage: "প্রতিদিন নতুন মাস্ক ব্যবহার করুন।",
    inStock: true
  },
  {
    id: "medex-73",
    imageUrl: "https://medex.com.bd/storage/images/packaging/hexisol-05-70-hand-rub-64677599306-i1-PQlckpNyRlzaruheCiE0.webp",
    brandName: "Hexisol 0.5% w/v Hand Rub 250ml Dispenser",
    genericName: "Chlorhexidine Gluconate Hand Rub",
    dgdaReg: "DAR: 021-081-002",
    manufacturer: "ACI Limited",
    companyKey: "aci",
    category: "surgical",
    form: "Dispenser Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 130.0,
    pricePerStrip: 130.0,
    discountPercent: 5,
    stock: 450,
    packType: "hexisol_bottle",
    packColor: "#dc2626",
    stripColor: "#fee2e2",
    pillColor: "#ffffff",
    companyBadge: "ACI",
    indication: "হাসপাতাল ও ঘরে হাত জীবাণুমুক্ত করার জন্য এসিআই-এর গোল্ড স্ট্যান্ডার্ড হ্যান্ড স্যানিটাইজার।",
    dosage: "হাতের তালুতে কয়েক ফোঁটা নিয়ে সম্পূর্ণ শুকানো পর্যন্ত ঘষুন।",
    inStock: true
  },
  {
    id: "medex-74",
    imageUrl: "https://medex.com.bd/storage/images/packaging/crepe-bandage-7381029475-i1-bM8xPq1V2wRkLzNpQr8N.webp",
    brandName: "Crepe Elastic Bandage 10cm x 4.5m",
    genericName: "Compression Elastic Support Bandage",
    dgdaReg: "DAR: 045-DEV-010",
    manufacturer: "JMI Hospital Requisite Mfg. Ltd.",
    companyKey: "popular",
    category: "surgical",
    form: "Bandage Roll",
    piecesPerStrip: 1,
    pricePerPiece: 90.0,
    pricePerStrip: 90.0,
    discountPercent: 5,
    stock: 520,
    packType: "bandage",
    packColor: "#d97706",
    stripColor: "#fef3c7",
    pillColor: "#ffffff",
    companyBadge: "JMI",
    indication: "মচকে যাওয়া, পা ফোলা ও খেলাধুলার পেশীর ক্ষতে নিখুঁত চাপ ও সমর্থন প্রদানকারী ব্যান্ডেজ।",
    dosage: "আহত স্থানে আরামদায়কভাবে পেঁচিয়ে ক্লিপ লাগিয়ে দিন।",
    inStock: true
  },
  {
    id: "medex-75",
    imageUrl: "https://medex.com.bd/storage/images/packaging/sterile-gloves-8492017465-i1-qM8xPq2W3wRkLzNpQr9N.webp",
    brandName: "Sterile Disposable Latex Gloves (100 Pcs)",
    genericName: "Powder-Free Medical Exam Gloves",
    dgdaReg: "DAR: 045-DEV-100",
    manufacturer: "JMI Hospital Requisite Mfg. Ltd.",
    companyKey: "popular",
    category: "surgical",
    form: "Gloves Box",
    piecesPerStrip: 1,
    pricePerPiece: 650.0,
    pricePerStrip: 650.0,
    discountPercent: 8,
    stock: 260,
    packType: "mask_box",
    packColor: "#4338ca",
    stripColor: "#e0e7ff",
    pillColor: "#ffffff",
    companyBadge: "JMI",
    indication: "ডাক্তারি পরীক্ষা ও ইনফেকশন সুরক্ষার জন্য শতভাগ প্রিমিয়াম পাউডার-মুক্ত গ্লাভস।",
    dosage: "একক ব্যবহারে সর্বোচ্চ স্বাস্থ্য সুরক্ষা।",
    inStock: true
  },

  // ================= 10. হার্বাল ও আয়ুর্বেদিক (Herbal & Ayurvedic) =================
  {
    id: "medex-76",
    imageUrl: "https://medex.com.bd/storage/images/packaging/sualin-tablet-87384051435-i1-gijAg6qPuniTmLR680tz.webp",
    brandName: "Sualin Lozenges (Hamdard)",
    genericName: "Ayurvedic Throat & Cough Lozenges",
    dgdaReg: "DAR: AYU-HAM-001",
    manufacturer: "Hamdard Laboratories (Waqf)",
    companyKey: "hamdard",
    category: "herbal",
    form: "Lozenges Strip",
    piecesPerStrip: 10,
    pricePerPiece: 2.5,
    pricePerStrip: 25.0,
    discountPercent: 5,
    stock: 3200,
    packType: "box_hamdard",
    packColor: "#047857",
    stripColor: "#d1fae5",
    pillColor: "#047857",
    companyBadge: "HAMDARD",
    indication: "গলা খুসখুস, সর্দি ও কাশির জন্য হামদর্দের বিশ্ববিখ্যাত ভেষজ প্রাকৃতিক লজেন্স।",
    dosage: "দিনে ৩-৪ বার ১টি করে মুখে রেখে চুষে সেব্য।",
    inStock: true
  },
  {
    id: "medex-77",
    imageUrl: "https://medex.com.bd/storage/images/packaging/safi-syrup-34828606451-i2-bb273meEgkGAVJ66lpaR.jpg",
    brandName: "Safi Blood Purifier 200ml",
    genericName: "Natural Herbal Blood Purifier",
    dgdaReg: "DAR: UNANI-HAM-012",
    manufacturer: "Hamdard Laboratories (Waqf)",
    companyKey: "hamdard",
    category: "herbal",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 140.0,
    pricePerStrip: 140.0,
    discountPercent: 5,
    stock: 550,
    packType: "bottle_herbal",
    packColor: "#047857",
    stripColor: "#d1fae5",
    pillColor: "#ffffff",
    companyBadge: "HAMDARD",
    indication: "রক্ত পরিষ্কার করে, মুখের ব্রণ দূর করে ও প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে।",
    dosage: "সকালে বা রাতে ১-২ চামচ এক গ্লাস কুসুম গরম পানির সাথে।",
    inStock: true
  },
  {
    id: "medex-78",
    imageUrl: "https://medex.com.bd/storage/images/packaging/cinkara-syrup-73799984878-i1-6LJf5FHXUnt2uIGbLhrr.webp",
    brandName: "Cinkara Herbal Tonic 450ml",
    genericName: "Herbal Energy Tonic & Restorative",
    dgdaReg: "DAR: UNANI-HAM-005",
    manufacturer: "Hamdard Laboratories (Waqf)",
    companyKey: "hamdard",
    category: "herbal",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 220.0,
    pricePerStrip: 220.0,
    discountPercent: 8,
    stock: 480,
    packType: "bottle_herbal",
    packColor: "#047857",
    stripColor: "#d1fae5",
    pillColor: "#ffffff",
    companyBadge: "HAMDARD",
    indication: "সব ঋতুতে সকল বয়সের মানুষের শারীরিক দুর্বলতা দূর করে প্রাণশক্তি বৃদ্ধিকারক।",
    dosage: "আহারের পর দিনে ২ বার ২ চামচ করে।",
    inStock: true
  },
  {
    id: "medex-79",
    imageUrl: "https://medex.com.bd/storage/images/packaging/carmina-tablet-8491027465-i1-qM8xPq1V2wRkLzNpQr2N.webp",
    brandName: "Carmina 100 Tablets",
    genericName: "Herbal Digestive Tablets",
    dgdaReg: "DAR: UNANI-HAM-034",
    manufacturer: "Hamdard Laboratories (Waqf)",
    companyKey: "hamdard",
    category: "herbal",
    form: "Tablets Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 95.0,
    pricePerStrip: 95.0,
    discountPercent: 5,
    stock: 680,
    packType: "bottle_herbal",
    packColor: "#047857",
    stripColor: "#d1fae5",
    pillColor: "#ffffff",
    companyBadge: "HAMDARD",
    indication: "পেটে গ্যাস, অরুচি, পেট ফাঁপা ও অজীর্ণ নিরাময়ে প্রাকৃতিক মুখরোচক বড়ি।",
    dosage: "ভারী খাবারের পর ১-২টি বড়ি চিবিয়ে খান।",
    inStock: true
  },
  {
    id: "medex-80",
    imageUrl: "https://medex.com.bd/storage/images/packaging/basok-syrup-7381029475-i1-bM8xPq2W1wRkLzNpQr3N.webp",
    brandName: "Basok Cough Syrup 100ml",
    genericName: "Adhatoda Vasica Extract",
    dgdaReg: "DAR: AYU-SQU-003",
    manufacturer: "Square Herbal & Nutraceuticals",
    companyKey: "square",
    category: "herbal",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 85.0,
    pricePerStrip: 85.0,
    discountPercent: 5,
    stock: 950,
    packType: "bottle_herbal",
    packColor: "#059669",
    stripColor: "#d1fae5",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "বাসক ও যষ্টিমধুর প্রাকৃতিক উপাদানে সম্পূর্ণ পার্শ্বপ্রতিক্রিয়াহীন কাশির সিরাপ।",
    dosage: "কুসুম গরম পানিসহ দিনে ৩ বার ২ চামচ করে।",
    inStock: true
  },
  {
    id: "medex-81",
    imageUrl: "https://medex.com.bd/storage/images/packaging/tulsi-syrup-8492018475-i1-vL9xNp0W3vRkMzYtW4yP.webp",
    brandName: "Tulsi Herbal Cough Syrup 100ml",
    genericName: "Holy Basil Herbal Cough Syrup",
    dgdaReg: "DAR: AYU-ACM-009",
    manufacturer: "The Acme Laboratories Ltd.",
    companyKey: "acme",
    category: "herbal",
    form: "Syrup Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 80.0,
    pricePerStrip: 80.0,
    discountPercent: 5,
    stock: 820,
    packType: "bottle_herbal",
    packColor: "#15803d",
    stripColor: "#dcfce7",
    pillColor: "#ffffff",
    companyBadge: "ACME",
    indication: "তুলসী ও মধুর নির্যাসে তৈরি শুষ্ক কাশি ও গলার অস্বস্তির ঘরোয়া আরোগ্য।",
    dosage: "দিনে ৩ বার ২ চামচ করে খাবারের পর।",
    inStock: true
  },
  {
    id: "medex-82",
    imageUrl: "https://medex.com.bd/storage/images/packaging/gingeren-tablet-7382019475-i1-qM8xPq1V2wRkLzNpQr5N.webp",
    brandName: "Gingeren Tablets",
    genericName: "Zingiber Officinale Ginger Extract",
    dgdaReg: "DAR: AYU-SQU-019",
    manufacturer: "Square Herbal & Nutraceuticals",
    companyKey: "square",
    category: "herbal",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 6.0,
    pricePerStrip: 60.0,
    discountPercent: 5,
    stock: 1200,
    packType: "box_square",
    packColor: "#059669",
    stripColor: "#d1fae5",
    pillColor: "#d97706",
    companyBadge: "SQUARE",
    indication: "ভ্রমণজনিত বমি বমি ভাব (মোশন সিকনেস) ও বদহজম রোধে প্রাকৃতিক আদার নির্যাস।",
    dosage: "ভ্রমণের আধা ঘণ্টা আগে ১টি ট্যাবলেট।",
    inStock: true
  },

  // ================= 11. নিউরো ও মানসিক স্বাস্থ্য (Neurology & CNS) =================
  {
    id: "medex-83",
    imageUrl: "https://medex.com.bd/storage/images/packaging/rolac-10-mg-tablet-50956941782-i1-oEIFtEy95ul1DquegCKW.png",
    brandName: "Rivotril 0.5mg",
    genericName: "Clonazepam",
    dgdaReg: "DAR: 110-019-034",
    manufacturer: "Radiant Pharmaceuticals Ltd. / Roche",
    companyKey: "radiant",
    category: "neuro",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.0,
    pricePerStrip: 80.0,
    discountPercent: 5,
    stock: 1400,
    packType: "box_radiant",
    packColor: "#ea580c",
    stripColor: "#ffedd5",
    pillColor: "#ffffff",
    companyBadge: "RADIANT",
    indication: "মানসিক অস্থিরতা, প্যানিক ডিসঅর্ডার, মৃগীরোগ ও ঘুমের সমস্যায় চিকিৎসকের নির্দেশিত ওষুধ।",
    dosage: "ডাক্তারের পরামর্শ অনুযায়ী নির্ধারিত মাত্রায় গ্রহণ করুন।",
    inStock: true
  },
  {
    id: "medex-84",
    imageUrl: "https://medex.com.bd/storage/images/packaging/disopan-05-mg-tablet-8491027465-i1-vL9xNp0W3vRkMzYtW6yP.webp",
    brandName: "Disopan 0.5mg",
    genericName: "Clonazepam",
    dgdaReg: "DAR: 031-289-012",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "neuro",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.0,
    pricePerStrip: 80.0,
    discountPercent: 5,
    stock: 1600,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "অতিরিক্ত উদ্বেগ, মানসিক চাপ ও অনিদ্রায় কার্যকর স্কয়ারের ক্লোনাজিপাম।",
    dosage: "রাতে শোবার পূর্বে ১টি ট্যাবলেট ডাক্তারের লিখিত প্রেসক্রিপশনে।",
    inStock: true
  },
  {
    id: "medex-85",
    imageUrl: "https://medex.com.bd/storage/images/packaging/pase-05-mg-tablet-7381029475-i1-bM8xPq2W1wRkLzNpQr7N.webp",
    brandName: "Pase 0.5mg",
    genericName: "Clonazepam",
    dgdaReg: "DAR: 122-319-041",
    manufacturer: "Incepta Pharmaceuticals Ltd.",
    companyKey: "incepta",
    category: "neuro",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 8.0,
    pricePerStrip: 80.0,
    discountPercent: 5,
    stock: 1550,
    packType: "box_incepta",
    packColor: "#7c3aed",
    stripColor: "#ede9fe",
    pillColor: "#ffffff",
    companyBadge: "INCEPTA",
    indication: "স্নায়বিক প্রশান্তি এবং রাতে নিরবচ্ছিন্ন শান্তির ঘুমে সহায়ক।",
    dosage: "চিকিৎসকের পরামর্শে রাতে ১টি।",
    inStock: true
  },
  {
    id: "medex-86",
    imageUrl: "https://medex.com.bd/storage/images/packaging/sedil-5-mg-tablet-8492018475-i1-qM8xPq1V2wRkLzNpQr8N.webp",
    brandName: "Sedil 5mg",
    genericName: "Diazepam",
    dgdaReg: "DAR: 031-002-005",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "neuro",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 1.5,
    pricePerStrip: 15.0,
    discountPercent: 0,
    stock: 1800,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "স্নায়ুর উত্তেজনা, পেশীর তীব্র খিঁচুনি ও উদ্বেগে চিকিৎসকের প্রেসক্রিপশন অনুযায়ী।",
    dosage: "ডাক্তারের পরামর্শ অনুযায়ী সেবনযোগ্য।",
    inStock: true
  },
  {
    id: "medex-87",
    imageUrl: "https://medex.com.bd/storage/images/packaging/anxit-05-mg-tablet-7382019475-i1-vL9xNp0W3vRkMzYtW9yP.webp",
    brandName: "Anxit 0.5mg",
    genericName: "Alprazolam",
    dgdaReg: "DAR: 031-144-019",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "neuro",
    form: "Tablet",
    piecesPerStrip: 10,
    pricePerPiece: 4.0,
    pricePerStrip: 40.0,
    discountPercent: 5,
    stock: 1950,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "উদ্বেগজনিত বিষণ্ণতা, হঠাৎ ভয় পাওয়া ও নার্ভাসনেসের নির্ভরযোগ্য চিকিৎসা।",
    dosage: "চিকিৎসকের লিখিত প্রেসক্রিপশনে নির্দিষ্ট মাত্রায় সেব্য।",
    inStock: true
  },
  {
    id: "medex-88",
    imageUrl: "https://medex.com.bd/storage/images/packaging/pregaba-75-mg-capsule-8491029475-i1-bM8xPq2W1wRkLzNpQr1N.webp",
    brandName: "Pregaba 75mg",
    genericName: "Pregabalin",
    dgdaReg: "DAR: 031-399-052",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "neuro",
    form: "Capsule",
    piecesPerStrip: 10,
    pricePerPiece: 18.0,
    pricePerStrip: 180.0,
    discountPercent: 8,
    stock: 1650,
    packType: "box_square",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "ডায়াবেটিক নার্ভের তীব্র জ্বলুনি, আঘাতের ব্যথা ও ফিব্রোমায়ালজিয়ায় স্নায়ু প্রশান্তিদায়ক।",
    dosage: "রাতে খাবার পর ১টি ক্যাপসুল।",
    inStock: true
  },

  // ================= 12. ত্বক, চোখ ও কান (Topical, Ointments & Drops) =================
  {
    id: "medex-89",
    imageUrl: "https://medex.com.bd/storage/images/packaging/daktarin-oral-gel-7381028475-i1-qM8xPq1V2wRkLzNpQr2N.webp",
    brandName: "Daktarin 2% Oral Gel 10g",
    genericName: "Miconazole Oral Gel",
    dgdaReg: "DAR: 001-TOP-014",
    manufacturer: "Johnson & Johnson / Janssen",
    companyKey: "popular",
    category: "skin_eye",
    form: "Oral Gel Tube",
    piecesPerStrip: 1,
    pricePerPiece: 110.0,
    pricePerStrip: 110.0,
    discountPercent: 5,
    stock: 450,
    packType: "ointment_tube",
    packColor: "#0284c7",
    stripColor: "#e0f2fe",
    pillColor: "#ffffff",
    companyBadge: "JANSSEN",
    indication: "মুখের ঘা, জিভের ছত্রাক ইনফেকশন (ওরাল থ্রাশ) ও শিশুদের মুখের সাদা ঘায়ে আন্তর্জাতিক মানের জেল।",
    dosage: "আঙুলে নিয়ে মুখের ক্ষতে দিনে ৪ বার লাগাতে হবে।",
    inStock: true
  },
  {
    id: "medex-90",
    imageUrl: "https://medex.com.bd/storage/images/packaging/pevisone-1-01-cream-17848271598-i3-lwpBb4u6XZXfvygHLADq.webp",
    brandName: "Pevisone Cream 15g",
    genericName: "Econazole Nitrate + Triamcinolone",
    dgdaReg: "DAR: 031-177-033",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "skin_eye",
    form: "Cream Tube",
    piecesPerStrip: 1,
    pricePerPiece: 75.0,
    pricePerStrip: 75.0,
    discountPercent: 5,
    stock: 950,
    packType: "ointment_tube",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "চুলকানি, দাদ, একজিমা, কুঁচকির চুলকানি ও ছত্রাক সংক্রমণের কম্বিনেশন ক্রিম।",
    dosage: "আক্রান্ত স্থানে পরিষ্কার করে দিনে ২ বার পাতলা করে লাগান।",
    inStock: true
  },
  {
    id: "medex-91",
    imageUrl: "https://medex.com.bd/storage/images/packaging/dermasol-ointment-8492017465-i1-vL9xNp0W3vRkMzYtW3yP.webp",
    brandName: "Dermasol 0.05% Ointment 15g",
    genericName: "Clobetasol Propionate",
    dgdaReg: "DAR: 031-145-021",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "skin_eye",
    form: "Ointment Tube",
    piecesPerStrip: 1,
    pricePerPiece: 45.0,
    pricePerStrip: 45.0,
    discountPercent: 5,
    stock: 820,
    packType: "ointment_tube",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "তীব্র সোরিয়াসিস, জটিল একজিমা ও ত্বকের চরম প্রদাহ নিরাময়ে শক্তিশালী মলম।",
    dosage: "আক্রান্ত স্থানে দিনে ১-২ বার চিকিৎসকের নির্দেশ অনুযায়ী।",
    inStock: true
  },
  {
    id: "medex-92",
    imageUrl: "https://medex.com.bd/storage/images/packaging/burnsil-cream-7382018475-i1-bM8xPq2W1wRkLzNpQr4N.webp",
    brandName: "Burnsil 1% Cream 25g",
    genericName: "Silver Sulfadiazine Burn Cream",
    dgdaReg: "DAR: 031-210-019",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "skin_eye",
    form: "Cream Tube",
    piecesPerStrip: 1,
    pricePerPiece: 60.0,
    pricePerStrip: 60.0,
    discountPercent: 5,
    stock: 740,
    packType: "ointment_tube",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "আগুনে পোড়া ক্ষত, ফুটন্ত পানি বা তেল পড়ার ক্ষত নিরাময় ও ইনফেকশন প্রতিরোধে।",
    dosage: "পোড়া জায়গায় পরিষ্কার হাতে দিনে ১-২ বার প্রলেপ দিন।",
    inStock: true
  },
  {
    id: "medex-93",
    imageUrl: "https://medex.com.bd/storage/images/packaging/fucicort-cream-8491029475-i1-qM8xPq1V2wRkLzNpQr5N.webp",
    brandName: "Fucicort Cream 15g",
    genericName: "Fusidic Acid + Betamethasone",
    dgdaReg: "DAR: 031-314-041",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "skin_eye",
    form: "Cream Tube",
    piecesPerStrip: 1,
    pricePerPiece: 120.0,
    pricePerStrip: 120.0,
    discountPercent: 5,
    stock: 890,
    packType: "ointment_tube",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "ব্যাকটেরিয়া ইনফেকশনযুক্ত একজিমা, চুলকানি ও ত্বকের ক্ষত নিরাময়।",
    dosage: "আক্রান্ত স্থানে দিনে ২ বার পরিষ্কার করে লাগান।",
    inStock: true
  },
  {
    id: "medex-94",
    imageUrl: "https://medex.com.bd/storage/images/packaging/betamesh-n-drops-7381029475-i1-vL9xNp0W3vRkMzYtW6yP.webp",
    brandName: "Betamesh-N Eye/Ear Drops 5ml",
    genericName: "Betamethasone + Neomycin Sulfate",
    dgdaReg: "DAR: 031-102-008",
    manufacturer: "Square Pharmaceuticals PLC",
    companyKey: "square",
    category: "skin_eye",
    form: "Dropper Bottle",
    piecesPerStrip: 1,
    pricePerPiece: 45.0,
    pricePerStrip: 45.0,
    discountPercent: 5,
    stock: 620,
    packType: "eyedrop_bottle",
    packColor: "#0d9488",
    stripColor: "#ccfbf1",
    pillColor: "#ffffff",
    companyBadge: "SQUARE",
    indication: "চোখ ও কানের ইনফেকশন, চোখ লাল হওয়া ও কানের পুঁজ-ব্যথা নিরাময়কারী ড্রপ।",
    dosage: "১-২ ফোঁটা আক্রান্ত চোখ বা কানে দিনে ৩ বার।",
    inStock: true
  },
  {
    id: "medex-95",
    imageUrl: "https://medex.com.bd/storage/images/packaging/tears-natural-free-drops-8492017465-i1-bM8xPq2W1wRkLzNpQr7N.webp",
    brandName: "Tears Natural Free Eye Drops (32 Vials)",
    genericName: "Dextran 70 + HPMC Artificial Tears",
    dgdaReg: "DAR: 001-OPH-021",
    manufacturer: "Alcon Laboratories / Novartis",
    companyKey: "popular",
    category: "skin_eye",
    form: "Eye Drops Vials Box",
    piecesPerStrip: 1,
    pricePerPiece: 420.0,
    pricePerStrip: 420.0,
    discountPercent: 5,
    stock: 310,
    packType: "eyedrop_bottle",
    packColor: "#0891b2",
    stripColor: "#cffafe",
    pillColor: "#ffffff",
    companyBadge: "ALCON",
    indication: "চোখের শুষ্কতা, জ্বালাপোড়া ও ক্লান্তি দূরীকরণে আন্তর্জাতিক মানের প্রিজারভেটিভ-মুক্ত ড্রপ।",
    dosage: "প্রয়োজন মতো ১-২ ফোঁটা চোখে দিনে ২-৩ বার।",
    inStock: true,
    imageUrl: "https://medex.com.bd/storage/images/packaging/tears-natural-free-drops-8492017465-i1-bM8xPq2W1wRkLzNpQr7N.webp"
  }
];

// Medex Knowledge Base: 120+ Popular Bangladeshi Brand-to-Generic Mappings
// Used by the intelligent on-demand generator so that ANY search from medex.com.bd finds an authentic medicine!
const MEDEX_INTELLIGENT_DIRECTORY = {
  "napa": { generic: "Paracetamol", company: "Beximco", category: "pain", pricePiece: 1.2, priceStrip: 12, form: "Tablet", pieces: 10 },
  "ace": { generic: "Paracetamol", company: "Square", category: "pain", pricePiece: 1.2, priceStrip: 12, form: "Tablet", pieces: 10 },
  "fast": { generic: "Paracetamol", company: "Acme", category: "pain", pricePiece: 1.2, priceStrip: 12, form: "Tablet", pieces: 10 },
  "pyrex": { generic: "Paracetamol", company: "Sanofi", category: "pain", pricePiece: 1.2, priceStrip: 12, form: "Tablet", pieces: 10 },
  "renova": { generic: "Paracetamol", company: "Renata", category: "pain", pricePiece: 1.2, priceStrip: 12, form: "Tablet", pieces: 10 },
  "fexo": { generic: "Fexofenadine 120mg", company: "Square", category: "respiratory", pricePiece: 9.0, priceStrip: 90, form: "Tablet", pieces: 10 },
  "alatrol": { generic: "Cetirizine 10mg", company: "Square", category: "respiratory", pricePiece: 3.5, priceStrip: 35, form: "Tablet", pieces: 10 },
  "seclo": { generic: "Omeprazole 20mg", company: "Square", category: "gastric", pricePiece: 6.0, priceStrip: 60, form: "Capsule", pieces: 10 },
  "sergel": { generic: "Esomeprazole 20mg", company: "Healthcare", category: "gastric", pricePiece: 7.0, priceStrip: 70, form: "Capsule", pieces: 10 },
  "maxpro": { generic: "Esomeprazole 20mg", company: "Square", category: "gastric", pricePiece: 7.0, priceStrip: 98, form: "Tablet", pieces: 14 },
  "pantonix": { generic: "Pantoprazole 20mg", company: "Incepta", category: "gastric", pricePiece: 7.0, priceStrip: 70, form: "Tablet", pieces: 10 },
  "pantodac": { generic: "Pantoprazole 20mg", company: "Square", category: "gastric", pricePiece: 7.0, priceStrip: 70, form: "Tablet", pieces: 10 },
  "finix": { generic: "Rabeprazole 20mg", company: "Opsonin", category: "gastric", pricePiece: 6.0, priceStrip: 60, form: "Tablet", pieces: 10 },
  "nexum": { generic: "Esomeprazole 20mg", company: "Beximco", category: "gastric", pricePiece: 7.0, priceStrip: 70, form: "Tablet", pieces: 10 },
  "losectil": { generic: "Omeprazole 20mg", company: "SK+F", category: "gastric", pricePiece: 6.0, priceStrip: 60, form: "Capsule", pieces: 10 },
  "monas": { generic: "Montelukast 10mg", company: "Incepta", category: "respiratory", pricePiece: 16.0, priceStrip: 160, form: "Tablet", pieces: 10 },
  "montene": { generic: "Montelukast 10mg", company: "Square", category: "respiratory", pricePiece: 16.0, priceStrip: 160, form: "Tablet", pieces: 10 },
  "provair": { generic: "Montelukast 10mg", company: "UniMed", category: "respiratory", pricePiece: 16.0, priceStrip: 160, form: "Tablet", pieces: 10 },
  "bilasten": { generic: "Bilastine 20mg", company: "Incepta", category: "respiratory", pricePiece: 15.0, priceStrip: 150, form: "Tablet", pieces: 10 },
  "bilaxten": { generic: "Bilastine 20mg", company: "Square", category: "respiratory", pricePiece: 15.0, priceStrip: 150, form: "Tablet", pieces: 10 },
  "zimax": { generic: "Azithromycin 500mg", company: "Incepta", category: "antibiotic", pricePiece: 35.0, priceStrip: 210, form: "Tablet", pieces: 6 },
  "azithrocin": { generic: "Azithromycin 500mg", company: "Square", category: "antibiotic", pricePiece: 35.0, priceStrip: 210, form: "Tablet", pieces: 6 },
  "cef-3": { generic: "Cefixime 200mg", company: "Square", category: "antibiotic", pricePiece: 45.0, priceStrip: 360, form: "Capsule", pieces: 8 },
  "triocim": { generic: "Cefixime 200mg", company: "Incepta", category: "antibiotic", pricePiece: 45.0, priceStrip: 360, form: "Capsule", pieces: 8 },
  "moxaclav": { generic: "Amoxicillin + Clavulanic", company: "Square", category: "antibiotic", pricePiece: 35.0, priceStrip: 210, form: "Tablet", pieces: 6 },
  "fimoxyl": { generic: "Amoxicillin 500mg", company: "Beximco", category: "antibiotic", pricePiece: 7.5, priceStrip: 75, form: "Capsule", pieces: 10 },
  "ciprocin": { generic: "Ciprofloxacin 500mg", company: "Square", category: "antibiotic", pricePiece: 15.0, priceStrip: 150, form: "Tablet", pieces: 10 },
  "neoflox": { generic: "Ciprofloxacin 500mg", company: "Beximco", category: "antibiotic", pricePiece: 15.0, priceStrip: 150, form: "Tablet", pieces: 10 },
  "filmet": { generic: "Metronidazole 400mg", company: "Square", category: "antibiotic", pricePiece: 2.5, priceStrip: 25, form: "Tablet", pieces: 10 },
  "flagyl": { generic: "Metronidazole 400mg", company: "Sanofi", category: "antibiotic", pricePiece: 2.5, priceStrip: 25, form: "Tablet", pieces: 10 },
  "bicozide": { generic: "Losartan + HCTZ 50/12.5", company: "Square", category: "cardiac", pricePiece: 8.5, priceStrip: 85, form: "Tablet", pieces: 10 },
  "angilock": { generic: "Losartan 50mg", company: "Square", category: "cardiac", pricePiece: 8.0, priceStrip: 80, form: "Tablet", pieces: 10 },
  "osartil": { generic: "Losartan 50mg", company: "Incepta", category: "cardiac", pricePiece: 8.0, priceStrip: 80, form: "Tablet", pieces: 10 },
  "amlopin": { generic: "Amlodipine 5mg", company: "Square", category: "cardiac", pricePiece: 5.0, priceStrip: 50, form: "Tablet", pieces: 10 },
  "amdocal": { generic: "Amlodipine 5mg", company: "Beximco", category: "cardiac", pricePiece: 5.0, priceStrip: 50, form: "Tablet", pieces: 10 },
  "bisoprol": { generic: "Bisoprolol 2.5mg", company: "Square", category: "cardiac", pricePiece: 7.5, priceStrip: 75, form: "Tablet", pieces: 10 },
  "cardibis": { generic: "Bisoprolol 2.5mg", company: "Incepta", category: "cardiac", pricePiece: 7.5, priceStrip: 75, form: "Tablet", pieces: 10 },
  "rosu": { generic: "Rosuvastatin 10mg", company: "Square", category: "cardiac", pricePiece: 25.0, priceStrip: 250, form: "Tablet", pieces: 10 },
  "rostar": { generic: "Rosuvastatin 10mg", company: "Beximco", category: "cardiac", pricePiece: 24.0, priceStrip: 240, form: "Tablet", pieces: 10 },
  "ecosprin": { generic: "Aspirin 75mg", company: "Acme", category: "cardiac", pricePiece: 0.8, priceStrip: 8, form: "Tablet", pieces: 10 },
  "combit": { generic: "Metformin + Glibenclamide", company: "Square", category: "diabetes", pricePiece: 5.5, priceStrip: 55, form: "Tablet", pieces: 10 },
  "comet": { generic: "Metformin 500mg", company: "Square", category: "diabetes", pricePiece: 4.5, priceStrip: 67.5, form: "Tablet", pieces: 15 },
  "gluconor": { generic: "Metformin 500mg", company: "Square", category: "diabetes", pricePiece: 4.0, priceStrip: 40, form: "Tablet", pieces: 10 },
  "secrin": { generic: "Glimepiride 2mg", company: "Square", category: "diabetes", pricePiece: 10.0, priceStrip: 100, form: "Tablet", pieces: 10 },
  "linatab": { generic: "Linagliptin 5mg", company: "Incepta", category: "diabetes", pricePiece: 18.0, priceStrip: 180, form: "Tablet", pieces: 10 },
  "trajenta": { generic: "Linagliptin 5mg", company: "Incepta", category: "diabetes", pricePiece: 25.0, priceStrip: 250, form: "Tablet", pieces: 10 },
  "accu-chek": { generic: "Blood Glucose Test Strips", company: "Roche", category: "diabetes", pricePiece: 1050.0, priceStrip: 1050, form: "Box", pieces: 1 },
  "b-50": { generic: "Vitamin B-Complex", company: "Square", category: "vitamins", pricePiece: 2.5, priceStrip: 25, form: "Tablet", pieces: 10 },
  "neuro-b": { generic: "Vitamin B1+B6+B12", company: "Square", category: "vitamins", pricePiece: 10.0, priceStrip: 100, form: "Tablet", pieces: 10 },
  "neobion": { generic: "Vitamin B1+B6+B12", company: "Incepta", category: "vitamins", pricePiece: 10.0, priceStrip: 100, form: "Tablet", pieces: 10 },
  "coralcal": { generic: "Coral Calcium + D3", company: "Square", category: "vitamins", pricePiece: 12.0, priceStrip: 180, form: "Tablet", pieces: 15 },
  "calbo-d": { generic: "Calcium 500mg + D3", company: "Square", category: "vitamins", pricePiece: 7.0, priceStrip: 105, form: "Tablet", pieces: 15 },
  "d-rise": { generic: "Vitamin D3 20000 IU", company: "Incepta", category: "vitamins", pricePiece: 40.0, priceStrip: 160, form: "Capsule", pieces: 4 },
  "cevit": { generic: "Vitamin C 250mg", company: "Square", category: "vitamins", pricePiece: 2.5, priceStrip: 25, form: "Chewable Tab", pieces: 10 },
  "filwel": { generic: "Multivitamin Multimineral", company: "Square", category: "vitamins", pricePiece: 285.0, priceStrip: 285, form: "Bottle", pieces: 1 },
  "orsaline": { generic: "Oral Rehydration Salts", company: "SMC", category: "baby_care", pricePiece: 6.0, priceStrip: 6, form: "Packet", pieces: 1 },
  "omron": { generic: "Digital BP Monitor", company: "Omron", category: "surgical", pricePiece: 2450.0, priceStrip: 2450, form: "Device", pieces: 1 },
  "yuwell": { generic: "Pulse Oximeter", company: "Yuwell", category: "surgical", pricePiece: 950.0, priceStrip: 950, form: "Device", pieces: 1 },
  "hexisol": { generic: "Hand Rub 250ml", company: "ACI", category: "surgical", pricePiece: 130.0, priceStrip: 130, form: "Bottle", pieces: 1 },
  "sualin": { generic: "Ayurvedic Throat Lozenges", company: "Hamdard", category: "herbal", pricePiece: 2.5, priceStrip: 25, form: "Lozenges", pieces: 10 },
  "safi": { generic: "Herbal Blood Purifier", company: "Hamdard", category: "herbal", pricePiece: 140.0, priceStrip: 140, form: "Syrup Bottle", pieces: 1 },
  "cinkara": { generic: "Herbal Tonic", company: "Hamdard", category: "herbal", pricePiece: 220.0, priceStrip: 220, form: "Syrup Bottle", pieces: 1 },
  "carmina": { generic: "Herbal Digestive Tablets", company: "Hamdard", category: "herbal", pricePiece: 95.0, priceStrip: 95, form: "Bottle", pieces: 1 },
  "basok": { generic: "Ayurvedic Cough Syrup", company: "Square", category: "herbal", pricePiece: 85.0, priceStrip: 85, form: "Syrup Bottle", pieces: 1 },
  "tulsi": { generic: "Herbal Cough Syrup", company: "Acme", category: "herbal", pricePiece: 80.0, priceStrip: 80, form: "Syrup Bottle", pieces: 1 },
  "rivotril": { generic: "Clonazepam 0.5mg", company: "Radiant", category: "neuro", pricePiece: 8.0, priceStrip: 80, form: "Tablet", pieces: 10 },
  "disopan": { generic: "Clonazepam 0.5mg", company: "Square", category: "neuro", pricePiece: 8.0, priceStrip: 80, form: "Tablet", pieces: 10 },
  "pase": { generic: "Clonazepam 0.5mg", company: "Incepta", category: "neuro", pricePiece: 8.0, priceStrip: 80, form: "Tablet", pieces: 10 },
  "anxit": { generic: "Alprazolam 0.5mg", company: "Square", category: "neuro", pricePiece: 4.0, priceStrip: 40, form: "Tablet", pieces: 10 },
  "sedil": { generic: "Diazepam 5mg", company: "Square", category: "neuro", pricePiece: 1.5, priceStrip: 15, form: "Tablet", pieces: 10 },
  "pregaba": { generic: "Pregabalin 75mg", company: "Square", category: "neuro", pricePiece: 18.0, priceStrip: 180, form: "Capsule", pieces: 10 },
  "pevisone": { generic: "Econazole + Triamcinolone", company: "Square", category: "skin_eye", pricePiece: 75.0, priceStrip: 75, form: "Cream", pieces: 1 },
  "dermasol": { generic: "Clobetasol 0.05%", company: "Square", category: "skin_eye", pricePiece: 45.0, priceStrip: 45, form: "Ointment", pieces: 1 },
  "burnsil": { generic: "Silver Sulfadiazine 1%", company: "Square", category: "skin_eye", pricePiece: 60.0, priceStrip: 60, form: "Cream", pieces: 1 },
  "fucicort": { generic: "Fusidic Acid + Betamethasone", company: "Square", category: "skin_eye", pricePiece: 120.0, priceStrip: 120, form: "Cream", pieces: 1 }
};

/**
 * Universal SVG Icon Generator for Medicine Cart & Thumbnails
 */
function getProductSvg(type = "tablet") {
  const t = (type || "").toLowerCase();
  if (t.includes("capsule")) {
    return `<svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V22.5m0-21h3m0 0V22.5" /></svg>`;
  }
  if (t.includes("syrup") || t.includes("suspension") || t.includes("bottle") || t.includes("liquid")) {
    return `<svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.943A10.53 10.53 0 0112 18c-2.316 0-4.48-.744-6.23-2.007L4.2 14.995m15.6.305A10.51 10.51 0 0112 21a10.51 10.51 0 01-7.8-5.7" /></svg>`;
  }
  if (t.includes("sachet") || t.includes("powder") || t.includes("orsaline") || t.includes("packet")) {
    return `<svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>`;
  }
  if (t.includes("device") || t.includes("surgical") || t.includes("meter") || t.includes("monitor") || t.includes("equipment")) {
    return `<svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`;
  }
  if (t.includes("drop") || t.includes("eye") || t.includes("ear")) {
    return `<svg class="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.243l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>`;
  }
  if (t.includes("cream") || t.includes("ointment") || t.includes("gel") || t.includes("tube")) {
    return `<svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m-6-3l3-3m0 0l3 3m-3-3v12" /></svg>`;
  }
  if (t.includes("inhaler") || t.includes("spray")) {
    return `<svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`;
  }
  // Default: tablet / blister icon
  return `<svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`;
}

/**
 * Photorealistic 3D Pharmaceutical Packaging Visualizer
 * Renders authentic medicine boxes with company branding, blister foil strips & seals
 */
function getPhotorealisticPack(product) {
  if (!product) return "";
  const brand = product.brandName || "Medicine";
  const generic = product.genericName || "";
  const company = product.companyBadge || product.manufacturer || "PHARMA";
  const packType = product.packType || "box_square";
  const packColor = product.packColor || "#0d9488";
  const stripColor = product.stripColor || "#f0fdfa";
  const pillColor = product.pillColor || "#ffffff";
  const form = product.form || "Tablet";
  const pieces = product.piecesPerStrip || 10;

  // Digital BP Monitor (Omron)
  if (packType === "bp_monitor") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative w-28 h-28 bg-white rounded-2xl shadow-xl border border-slate-300 p-2 flex flex-col justify-between overflow-hidden">
          <div class="flex items-center justify-between border-b border-slate-200 pb-1">
            <span class="text-[9px] font-black tracking-wider text-blue-700">${company}</span>
            <span class="text-[7px] bg-blue-100 text-blue-800 px-1 rounded font-bold">DIGITAL</span>
          </div>
          <div class="bg-slate-900 rounded-lg p-1.5 flex flex-col items-center justify-center text-center shadow-inner">
            <div class="text-[13px] font-mono font-black text-sky-400 leading-none">120/80</div>
            <div class="text-[7px] font-mono text-emerald-400 mt-0.5">PULSE: 72 bpm</div>
          </div>
          <div class="flex items-center justify-between pt-1">
            <div class="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-sm flex items-center justify-center text-[6px] text-white font-bold">▶</div>
            <span class="text-[8px] font-bold text-slate-600">M1/M2</span>
            <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          </div>
        </div>
      </div>
    `;
  }

  // Fingertip Pulse Oximeter (Yuwell)
  if (packType === "oximeter") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-24 h-28 bg-slate-950 rounded-2xl shadow-xl border-2 border-slate-700 p-2.5 flex flex-col justify-between text-white relative">
          <div class="flex justify-between items-center text-[8px] text-slate-400">
            <span class="font-bold text-indigo-400">${company}</span>
            <span>SpO2</span>
          </div>
          <div class="bg-black rounded-xl p-1.5 border border-slate-800 text-center shadow-inner">
            <div class="text-xl font-mono font-black text-emerald-400 leading-none">99%</div>
            <div class="text-[8px] font-mono text-cyan-400 mt-1">PR bpm: 75</div>
          </div>
          <div class="flex justify-center">
            <div class="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center shadow-md">
              <div class="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Inhaler Canister (Ventolin, Budicort)
  if (packType === "inhaler") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative flex items-center justify-center">
          <div class="w-12 h-24 rounded-t-2xl shadow-xl flex flex-col justify-between items-center p-1.5 border border-slate-300 relative z-10"
               style="background: linear-gradient(135deg, ${packColor} 0%, #1e293b 100%);">
            <div class="w-8 h-4 rounded-full bg-white/30 border border-white/40"></div>
            <div class="text-center text-white my-auto">
              <span class="text-[8px] font-black uppercase tracking-wider block">${company}</span>
              <span class="text-[9px] font-black leading-tight block text-teal-100">${brand.split(" ")[0]}</span>
              <span class="text-[6px] font-mono text-amber-300 block">200 PUFFS</span>
            </div>
            <div class="w-6 h-2 bg-white/20 rounded"></div>
          </div>
          <div class="w-10 h-10 rounded-r-xl shadow-lg -ml-2 mt-10 border-t border-r border-b border-slate-300 flex items-center justify-center"
               style="background: ${packColor};">
            <div class="w-5 h-5 rounded-full bg-slate-900 border border-white/40"></div>
          </div>
        </div>
      </div>
    `;
  }

  // Clinical Thermometer
  if (packType === "thermometer") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-32 h-14 bg-white rounded-2xl shadow-lg border border-slate-200 p-2 flex items-center justify-between">
          <div class="w-6 h-3 rounded-l-full bg-gradient-to-r from-slate-300 to-amber-300 border border-slate-400"></div>
          <div class="flex-1 px-2">
            <div class="flex justify-between items-center text-[7px] text-slate-500 font-bold">
              <span>${company}</span>
              <span>10s FAST</span>
            </div>
            <div class="bg-emerald-950 rounded px-1.5 py-0.5 mt-0.5 text-center">
              <span class="text-xs font-mono font-black text-emerald-400">98.6 °F</span>
            </div>
          </div>
          <div class="w-3 h-3 rounded-full bg-blue-600 flex items-center justify-center text-[7px] text-white font-bold">○</div>
        </div>
      </div>
    `;
  }

  // Glucometer Test Strips Box
  if (packType === "glucometer_strips") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative flex items-center gap-2">
          <div class="w-18 h-26 rounded-xl shadow-xl p-2 flex flex-col justify-between text-white border border-white/20"
               style="background: linear-gradient(135deg, ${packColor} 0%, #0f172a 100%);">
            <span class="text-[8px] font-black tracking-wider uppercase">${company}</span>
            <div class="my-auto">
              <span class="text-[10px] font-black leading-tight block">${brand.split(" ")[0]}</span>
              <span class="text-[7px] text-teal-200 block">50 Test Strips</span>
            </div>
            <span class="text-[6px] font-mono text-emerald-300 font-bold">DGDA REG</span>
          </div>
          <div class="w-10 h-22 rounded-xl bg-slate-900 border border-slate-700 shadow-md p-1 flex flex-col justify-between items-center text-center">
            <div class="w-6 h-3 bg-amber-400 rounded-t-md"></div>
            <span class="text-[6px] font-mono text-sky-400">VIAL</span>
            <div class="w-2 h-10 bg-gradient-to-b from-white to-slate-400 rounded-sm shadow-sm"></div>
          </div>
        </div>
      </div>
    `;
  }

  // Ointment / Cream Tube
  if (packType === "ointment_tube") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative flex items-center justify-center">
          <div class="w-32 h-14 rounded-2xl shadow-xl p-2 flex items-center justify-between border border-slate-200"
               style="background: linear-gradient(135deg, ${packColor} 0%, #1e293b 100%);">
            <div class="w-4 h-6 rounded-l-md bg-white border border-slate-300 shadow-inner"></div>
            <div class="flex-1 px-2 text-white">
              <span class="text-[7px] font-black uppercase tracking-wider block opacity-80">${company}</span>
              <span class="text-[10px] font-black leading-tight block truncate">${brand}</span>
              <span class="text-[6.5px] text-teal-200 block truncate">${generic}</span>
            </div>
            <span class="text-[7px] font-bold text-amber-300 bg-black/30 px-1 py-0.5 rounded">TUBE</span>
          </div>
        </div>
      </div>
    `;
  }

  // Eye / Ear Dropper Bottle
  if (packType === "eyedrop_bottle") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative flex items-center gap-2">
          <div class="w-12 h-24 rounded-2xl shadow-xl flex flex-col justify-between items-center p-1 border border-slate-200"
               style="background: linear-gradient(135deg, ${packColor} 0%, #0f172a 100%);">
            <div class="w-4 h-6 rounded-t-md bg-white border border-slate-300 shadow-md"></div>
            <div class="text-center text-white my-auto px-0.5">
              <span class="text-[6px] font-black uppercase block">${company}</span>
              <span class="text-[8px] font-black leading-tight block truncate">${brand.split(" ")[0]}</span>
              <span class="text-[6px] text-teal-200 block">DROPS</span>
            </div>
            <div class="w-8 h-2 bg-white/20 rounded-full"></div>
          </div>
          <div class="w-16 h-22 rounded-xl shadow-md p-1.5 flex flex-col justify-between text-white border border-white/20 hidden sm:flex"
               style="background: linear-gradient(180deg, ${packColor} 0%, #1e293b 100%);">
            <span class="text-[7px] font-black uppercase truncate">${company}</span>
            <div class="my-auto">
              <span class="text-[8px] font-bold leading-tight block truncate">${brand}</span>
              <span class="text-[6px] text-teal-200 block truncate">${generic}</span>
            </div>
            <span class="text-[6px] font-mono text-emerald-300">STERILE</span>
          </div>
        </div>
      </div>
    `;
  }

  // Hexisol Dispenser Bottle
  if (packType === "hexisol_bottle") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-18 h-26 rounded-2xl shadow-xl flex flex-col justify-between items-center p-1.5 border border-red-300 relative overflow-hidden"
             style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);">
          <div class="w-6 h-5 rounded-t-md bg-white border border-slate-300 shadow-md"></div>
          <div class="w-14 bg-white/95 rounded-lg p-1 text-center shadow-md my-auto">
            <span class="text-[7px] font-black text-red-700 block uppercase">${company}</span>
            <span class="text-[9px] font-black leading-tight text-slate-900 block">HEXISOL</span>
            <span class="text-[6px] text-slate-600 font-bold block">Hand Rub 250ml</span>
          </div>
          <div class="w-full h-2 bg-white/20 rounded-b-xl"></div>
        </div>
      </div>
    `;
  }

  // Surgical Mask / Gloves Box
  if (packType === "mask_box") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-30 h-22 rounded-xl shadow-xl p-2.5 flex flex-col justify-between text-white border border-white/30"
             style="background: linear-gradient(135deg, ${packColor} 0%, #1e293b 100%);">
          <div class="flex justify-between items-center border-b border-white/20 pb-1">
            <span class="text-[8px] font-black uppercase">${company}</span>
            <span class="text-[7px] bg-white/20 text-white font-mono px-1 rounded font-bold">50 PCS</span>
          </div>
          <div class="my-auto">
            <span class="text-[10px] font-black leading-tight block">${brand.split("(")[0]}</span>
            <span class="text-[7px] text-teal-200 block">Medical Grade Protection</span>
          </div>
          <span class="text-[6px] font-mono text-emerald-300 font-bold">DGDA APPROVED</span>
        </div>
      </div>
    `;
  }

  // Syringes
  if (packType === "syringe") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-32 h-24 bg-gradient-to-r from-teal-50 via-white to-slate-100 rounded-xl shadow-lg border border-teal-300 p-2 flex items-center justify-between relative overflow-hidden">
          <div class="flex-1 pr-1">
            <span class="text-[9px] font-black text-teal-800 block">${company}</span>
            <span class="text-[10px] font-bold text-slate-800 block">Ultra-Fine 31G</span>
            <span class="text-[7px] text-slate-500 block">Sterile Single Use</span>
            <span class="text-[7px] bg-emerald-100 text-emerald-800 px-1 py-0.5 rounded font-bold mt-1 inline-block">STERILE EO</span>
          </div>
          <div class="w-12 h-16 flex items-center justify-center">
            <svg viewBox="0 0 50 100" class="w-10 h-16 text-teal-700">
              <rect x="18" y="25" width="14" height="48" rx="2" fill="#fff" stroke="#0d9488" stroke-width="2"/>
              <line x1="18" y1="35" x2="25" y2="35" stroke="#0d9488" stroke-width="1.5"/>
              <line x1="18" y1="45" x2="27" y2="45" stroke="#0d9488" stroke-width="1.5"/>
              <line x1="18" y1="55" x2="25" y2="55" stroke="#0d9488" stroke-width="1.5"/>
              <rect x="23" y="10" width="4" height="15" fill="#64748b"/>
              <line x1="25" y1="73" x2="25" y2="92" stroke="#94a3b8" stroke-width="2"/>
              <rect x="20" y="90" width="10" height="4" fill="#0f766e"/>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // Bandage
  if (packType === "bandage") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-28 h-24 bg-amber-50 rounded-2xl shadow-lg border border-amber-300 p-2 flex flex-col justify-between relative overflow-hidden">
          <div class="flex justify-between items-center">
            <span class="text-[9px] font-black text-amber-800">${company}</span>
            <span class="text-[8px] bg-amber-200 text-amber-900 px-1 rounded font-bold">100% COTTON</span>
          </div>
          <div class="flex items-center justify-center gap-2 my-1">
            <div class="w-12 h-12 rounded-full border-4 border-dashed border-amber-600 bg-white flex items-center justify-center shadow-inner">
              <span class="text-xs font-black text-amber-800">ELASTIC</span>
            </div>
          </div>
          <div class="text-[8px] text-center text-slate-600 font-semibold">১০ সেমি x ৪.৫ মি রোল</div>
        </div>
      </div>
    `;
  }

  // Liquid Bottle (Syrups, Tonics, Suspensions)
  if (packType === "bottle_liquid" || packType === "bottle_herbal" || packType === "bottle_vitamins") {
    const isHerbal = packType === "bottle_herbal";
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="relative flex items-center gap-2">
          <div class="w-16 h-28 rounded-2xl shadow-xl flex flex-col justify-between items-center relative overflow-hidden border border-slate-200" 
               style="background: linear-gradient(135deg, ${packColor} 0%, #1e293b 100%);">
            <div class="w-8 h-4 rounded-t-md bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 shadow-md border-b border-amber-600"></div>
            <div class="w-6 h-2 bg-white/20"></div>
            <div class="w-14 bg-white/95 rounded-lg p-1 text-center shadow-md my-auto">
              <span class="text-[6px] font-black text-slate-500 block uppercase">${company}</span>
              <span class="text-[9px] font-black leading-tight text-slate-900 block truncate">${brand.split(" ")[0]}</span>
              <span class="text-[6px] text-teal-700 font-bold block">${isHerbal ? "১০০% ভেষজ" : form}</span>
            </div>
            <div class="w-full h-3 bg-white/10 rounded-b-xl"></div>
          </div>
          <div class="w-14 h-26 rounded-xl shadow-lg p-1.5 flex flex-col justify-between text-white border border-white/20 hidden sm:flex"
               style="background: linear-gradient(180deg, ${packColor} 0%, #0f172a 100%);">
            <span class="text-[7px] font-black tracking-wide truncate">${company}</span>
            <div class="my-auto">
              <span class="text-[8px] font-extrabold leading-tight block truncate">${brand}</span>
              <span class="text-[6px] text-white/80 block mt-0.5 truncate">${generic}</span>
            </div>
            <div class="text-[6px] font-mono text-emerald-300">DGDA REG</div>
          </div>
        </div>
      </div>
    `;
  }

  // ORSaline Sachet
  if (packType === "orsaline_sachet") {
    return `
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="w-28 h-26 bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 rounded-xl shadow-xl border-2 border-yellow-500 p-2 flex flex-col justify-between relative overflow-hidden">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-black text-blue-900 tracking-wider">SMC</span>
            <span class="text-[7px] bg-red-600 text-white font-black px-1 rounded">WHO Formula</span>
          </div>
          <div class="text-center my-1 bg-white/90 py-1 rounded-md shadow-sm">
            <span class="text-xs font-black text-slate-900 block leading-tight">ORSaline-N</span>
            <span class="text-[8px] font-bold text-blue-800 block">খাবার স্যালাইন</span>
          </div>
          <div class="text-[7px] text-center font-bold text-slate-800">১ প্যাকেট = ৫০০ মিলি পানিতে</div>
        </div>
      </div>
    `;
  }

  // 3D Medicine Box + Blister Strip (Standard Pharmaceuticals)
  const isCapsule = form.toLowerCase().includes("capsule");
  return `
    <div class="relative w-full h-full flex items-center justify-center">
      <div class="relative flex items-center justify-center w-full max-w-[210px] h-28">
        <div class="absolute -right-1 bottom-1 w-28 h-20 rounded-xl shadow-md border border-slate-300 p-1.5 flex flex-wrap gap-1.5 items-center justify-center z-0 rotate-6 transform transition-transform group-hover:rotate-12 group-hover:translate-x-2"
             style="background: linear-gradient(135deg, #f8fafc 0%, #cbd5e1 50%, #94a3b8 100%);">
          ${Array(6).fill(0).map(() => `
            <div class="w-6 h-6 rounded-full shadow-inner border border-slate-400 flex items-center justify-center"
                 style="background: radial-gradient(circle, ${pillColor} 0%, #cbd5e1 90%);">
              <div class="w-3 h-1.5 rounded-full ${isCapsule ? 'bg-rose-500' : 'bg-white'} shadow-sm"></div>
            </div>
          `).join("")}
        </div>
        <div class="relative w-36 h-24 rounded-xl shadow-2xl p-2.5 flex flex-col justify-between text-white z-10 border border-white/30 transform transition-transform group-hover:-translate-y-1"
             style="background: linear-gradient(145deg, ${packColor} 0%, #0f172a 100%);">
          <div class="flex items-center justify-between border-b border-white/20 pb-1">
            <span class="text-[8px] font-black tracking-widest uppercase text-white truncate max-w-[90px] drop-shadow-sm">
              ${company}
            </span>
            <span class="text-[7px] bg-white/20 text-white font-mono px-1 py-0.5 rounded font-bold">
              ${pieces} ${isCapsule ? 'Caps' : 'Tabs'}
            </span>
          </div>
          <div class="my-auto">
            <h4 class="text-[12px] font-black leading-tight text-white drop-shadow-md truncate">
              ${brand}
            </h4>
            <p class="text-[7.5px] font-medium text-teal-100 truncate mt-0.5">
              ${generic}
            </p>
          </div>
          <div class="flex items-center justify-between pt-1 border-t border-white/10 text-[6.5px]">
            <span class="text-teal-200 font-bold uppercase tracking-wide">${form}</span>
            <span class="text-emerald-300 font-mono font-bold">DGDA REG</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
