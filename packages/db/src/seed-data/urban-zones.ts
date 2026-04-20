export type ZoneSeed = { name: string; nameHi?: string; slug: string };

// ── Mumbai: 24 MCGM Administrative Wards ────────────────────────────────────
export const MUMBAI_WARDS: ZoneSeed[] = [
  { name: "A Ward",   nameHi: "अ वार्ड",   slug: "mumbai-ward-a",   }, // Colaba, Fort, Nariman Point
  { name: "B Ward",   nameHi: "ब वार्ड",   slug: "mumbai-ward-b",   }, // Kalbadevi, Girgaon, Bhuleshwar
  { name: "C Ward",   nameHi: "क वार्ड",   slug: "mumbai-ward-c",   }, // Malabar Hill, Tardeo, Nana Chowk
  { name: "D Ward",   nameHi: "ड वार्ड",   slug: "mumbai-ward-d",   }, // Worli, Mahalaxmi, Mahim
  { name: "E Ward",   nameHi: "इ वार्ड",   slug: "mumbai-ward-e",   }, // Byculla, Mazgaon, Dongri
  { name: "F/N Ward", nameHi: "फ/न वार्ड", slug: "mumbai-ward-f-n", }, // Sion, Dharavi, Wadala
  { name: "F/S Ward", nameHi: "फ/स वार्ड", slug: "mumbai-ward-f-s", }, // Parel, Dadar East, Naigaon
  { name: "G/N Ward", nameHi: "ग/न वार्ड", slug: "mumbai-ward-g-n", }, // Dharavi, Sion, Chunabhatti
  { name: "G/S Ward", nameHi: "ग/स वार्ड", slug: "mumbai-ward-g-s", }, // Matunga, Dadar West
  { name: "H/E Ward", nameHi: "ह/इ वार्ड", slug: "mumbai-ward-h-e", }, // Bandra East, Vakola, Kalina
  { name: "H/W Ward", nameHi: "ह/प वार्ड", slug: "mumbai-ward-h-w", }, // Bandra West, Khar West, Santacruz West
  { name: "K/E Ward", nameHi: "क/इ वार्ड", slug: "mumbai-ward-k-e", }, // Andheri East, Jogeshwari East, Sakinaka
  { name: "K/W Ward", nameHi: "क/प वार्ड", slug: "mumbai-ward-k-w", }, // Andheri West, Vile Parle, Santacruz East
  { name: "L Ward",   nameHi: "ल वार्ड",   slug: "mumbai-ward-l",   }, // Kurla, Safed Pool, Vidyavihar
  { name: "M/E Ward", nameHi: "म/इ वार्ड", slug: "mumbai-ward-m-e", }, // Chembur, Govandi, Mankhurd
  { name: "M/W Ward", nameHi: "म/प वार्ड", slug: "mumbai-ward-m-w", }, // Chembur West, Tilak Nagar
  { name: "N Ward",   nameHi: "न वार्ड",   slug: "mumbai-ward-n",   }, // Ghatkopar East and West
  { name: "P/N Ward", nameHi: "प/न वार्ड", slug: "mumbai-ward-p-n", }, // Malad, Goregaon West, Kandivali East
  { name: "P/S Ward", nameHi: "प/स वार्ड", slug: "mumbai-ward-p-s", }, // Goregaon East, Jogeshwari West
  { name: "R/C Ward", nameHi: "र/क वार्ड", slug: "mumbai-ward-r-c", }, // Borivali West, Kandivali West
  { name: "R/N Ward", nameHi: "र/न वार्ड", slug: "mumbai-ward-r-n", }, // Dahisar
  { name: "R/S Ward", nameHi: "र/स वार्ड", slug: "mumbai-ward-r-s", }, // Borivali East, Magathane
  { name: "S Ward",   nameHi: "स वार्ड",   slug: "mumbai-ward-s",   }, // Mulund, Bhandup West
  { name: "T Ward",   nameHi: "ट वार्ड",   slug: "mumbai-ward-t",   }, // Mulund West, Nahur, Bhandup East
];

// ── Bengaluru: 8 BBMP Administrative Zones ──────────────────────────────────
export const BENGALURU_ZONES: ZoneSeed[] = [
  { name: "Bommanahalli",        slug: "bengaluru-zone-bommanahalli" },
  { name: "Dasarahalli",         slug: "bengaluru-zone-dasarahalli" },
  { name: "East",                slug: "bengaluru-zone-east" },
  { name: "Mahadevapura",        slug: "bengaluru-zone-mahadevapura" },
  { name: "Rajarajeshwari Nagar", slug: "bengaluru-zone-rajarajeshwari-nagar" },
  { name: "South",               slug: "bengaluru-zone-south" },
  { name: "West",                slug: "bengaluru-zone-west" },
  { name: "Yelahanka",           slug: "bengaluru-zone-yelahanka" },
];

// ── Delhi: District-level Zones (11 districts as civic zones) ────────────────
export const DELHI_DISTRICT_ZONES: ZoneSeed[] = [
  { name: "Central Delhi",    nameHi: "मध्य दिल्ली",       slug: "delhi-zone-central" },
  { name: "East Delhi",       nameHi: "पूर्वी दिल्ली",     slug: "delhi-zone-east" },
  { name: "New Delhi",        nameHi: "नई दिल्ली",         slug: "delhi-zone-new-delhi" },
  { name: "North Delhi",      nameHi: "उत्तर दिल्ली",      slug: "delhi-zone-north" },
  { name: "North East Delhi", nameHi: "उत्तर पूर्वी दिल्ली", slug: "delhi-zone-north-east" },
  { name: "North West Delhi", nameHi: "उत्तर पश्चिम दिल्ली", slug: "delhi-zone-north-west" },
  { name: "Shahdara",         nameHi: "शाहदरा",            slug: "delhi-zone-shahdara" },
  { name: "South Delhi",      nameHi: "दक्षिण दिल्ली",     slug: "delhi-zone-south" },
  { name: "South East Delhi", nameHi: "दक्षिण पूर्वी दिल्ली", slug: "delhi-zone-south-east" },
  { name: "South West Delhi", nameHi: "दक्षिण पश्चिम दिल्ली", slug: "delhi-zone-south-west" },
  { name: "West Delhi",       nameHi: "पश्चिम दिल्ली",     slug: "delhi-zone-west" },
];
