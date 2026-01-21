// Avtomobillər Data
export const cars = [
  {
    id: 1,
    name: "Mercedes-Benz G63 AMG",
    brand: "Mercedes",
    category: "SUV CLASS",
    price: "450",
    image: "https://www.pngmart.com/files/22/Mercedes-Benz-G-Class-PNG-Isolated-Photo.png",
    description: "Güc və statusun simvolu.",
    specs: { speed: "240 km/h", fuel: "Petrol", engine: "4.0L V8", year: "2024", power: "585 at", seats: "5" },
  },
  {
    id: 2,
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    category: "SPORT CLASS",
    price: "800",
    image: "https://www.pngmart.com/files/22/Porsche-911-PNG-Image.png",
    description: "Adrenalin həvəskarları üçün.",
    specs: { speed: "330 km/h", fuel: "Petrol", engine: "3.8L Twin-Turbo", year: "2023", power: "650 at", seats: "2" },
  },
  {
    id: 3,
    name: "BMW M5 Competition",
    brand: "BMW",
    category: "BUSINESS SPORT",
    price: "400",
    image: "https://www.pngmart.com/files/22/BMW-M5-PNG-File.png",
    description: "Biznes görüşünə kostyumla, trasda isə yarışçı kimi.",
    specs: { speed: "305 km/h", fuel: "Petrol", engine: "4.4L V8", year: "2023", power: "625 at", seats: "5" },
  },
  {
    id: 4,
    name: "Lamborghini Urus",
    brand: "Lamborghini",
    category: "SUPER SUV",
    price: "1200",
    image: "https://www.pngmart.com/files/22/Lamborghini-Urus-PNG-Photos.png",
    description: "Dünyanın ən sürətli SUV-u.",
    specs: { speed: "305 km/h", fuel: "Petrol", engine: "4.0L V8 Bi-Turbo", year: "2024", power: "666 at", seats: "5" },
  },
  {
    id: 5,
    name: "Rolls-Royce Cullinan",
    brand: "Rolls Royce",
    category: "ULTRA LUXURY",
    price: "2500",
    image: "https://www.pngmart.com/files/22/Rolls-Royce-Cullinan-PNG-Transparent.png",
    description: "Komfortun zirvəsi.",
    specs: { speed: "250 km/h", fuel: "Petrol", engine: "6.75L V12", year: "2023", power: "571 at", seats: "4" },
  },
  {
    id: 6,
    name: "Bentley Continental GT",
    brand: "Bentley",
    category: "LUXURY SPORT",
    price: "900",
    image: "https://www.pngmart.com/files/22/Bentley-Continental-GT-PNG-Pic.png",
    description: "Britaniya aristokratiyası və idman ruhu.",
    specs: { speed: "335 km/h", fuel: "Petrol", engine: "6.0L W12", year: "2024", power: "650 at", seats: "4" },
  },
  {
    id: 7,
    name: "Range Rover Vogue",
    brand: "Land Rover",
    category: "PREMIUM SUV",
    price: "500",
    image: "https://www.pngmart.com/files/22/Range-Rover-PNG-Image.png",
    description: "Klassik və modern.",
    specs: { speed: "225 km/h", fuel: "Diesel", engine: "3.0L I6", year: "2023", power: "400 at", seats: "5" },
  },
  {
    id: 8,
    name: "Mercedes-Benz S-Class",
    brand: "Mercedes",
    category: "BUSINESS CLASS",
    price: "550",
    image: "https://www.pngmart.com/files/22/Mercedes-Benz-S-Class-PNG-Isolated-HD.png",
    description: "Texnologiya və rahatlığın ən son nöqtəsi.",
    specs: { speed: "250 km/h", fuel: "Petrol", engine: "3.0L I6", year: "2024", power: "435 at", seats: "5" },
  },
  {
    id: 9,
    name: "Ferrari F8 Tributo",
    brand: "Ferrari",
    category: "SUPERCAR",
    price: "1500",
    image: "https://www.pngmart.com/files/22/Ferrari-F8-Tributo-PNG-Photos.png",
    description: "Əsl italyan ehtirası.",
    specs: { speed: "340 km/h", fuel: "Petrol", engine: "3.9L V8", year: "2023", power: "720 at", seats: "2" },
  },
];

// Blog Data (3 Dildə Real Məzmun)
export const blogs = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
    category: { az: "Məsləhət", en: "Tips", ru: "Советы" },
    date: { az: "12 Yanvar, 2025", en: "January 12, 2025", ru: "12 Января, 2025" },
    title: {
      az: "Bakıda Avtomobil İcarəsi: Nələrə Diqqət Etməli?",
      en: "Car Rental in Baku: What to Look For?",
      ru: "Аренда авто в Баку: На что обратить внимание?"
    },
    content: {
      az: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Bakı küləklər şəhəri olmaqla yanaşı, həm də lüks avtomobillərin mərkəzidir. Şəhəri gəzmək üçün ən ideal vasitə şübhəsiz ki, şəxsi avtomobildir. Lakin icarə zamanı bəzi nüanslara diqqət etmək vacibdir.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">1. Sığorta Məsələsi</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">İlk növbədə, avtomobilin tam KASKO sığortasının olub-olmadığını yoxlayın. Bizim şirkətdəki bütün avtomobillər tam paket sığortalıdır. Bu, sizi gözlənilməz xərclərdən qoruyacaq.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">2. Gizli Xərclər</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Bir çox şirkətlər depozit, yuma pulu və ya əlavə yürüş haqqı tələb edə bilər. Müqaviləni diqqətlə oxuyun. Bizim "Premium Paket"imizdə depozit tələb olunmur.</p>

        <h2 class="text-2xl font-bold text-white mb-4 mt-8">3. Avtomobilin Vəziyyəti</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Təhvil alarkən avtomobilin kuzovunda cızıqların olub-olmadığını yoxlayın və video çəkiliş aparın. Bu, təhvil verərkən yaranacaq mübahisələrin qarşısını alacaq.</p>
      `,
      en: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Baku is not only the city of winds but also a hub for luxury cars. The best way to explore the city is undoubtedly by private car. However, there are nuances to consider when renting.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">1. Insurance Coverage</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">First, check if the car has full CASCO insurance. All cars in our company come with a full insurance package. This protects you from unexpected costs.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">2. Hidden Costs</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Many companies may ask for deposits, cleaning fees, or extra mileage charges. Read the contract carefully. Our "Premium Package" requires no deposit.</p>
      `,
      ru: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Баку — это не только город ветров, но и центр роскошных автомобилей. Лучший способ передвижения по городу — это, несомненно, личный автомобиль. Однако при аренде важно учитывать некоторые нюансы.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">1. Страхование</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Прежде всего проверьте наличие полного КАСКО. Все автомобили в нашей компании полностью застрахованы. Это убережет вас от непредвиденных расходов.</p>
      `
    }
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    category: { az: "Səyahət", en: "Travel", ru: "Путешествия" },
    date: { az: "08 Fevral, 2025", en: "February 08, 2025", ru: "08 Февраля, 2025" },
    title: {
      az: "Qış Aylarında Qəbələ və Şahdağ Səfəri",
      en: "Trip to Gabala and Shahdag in Winter",
      ru: "Поездка в Габалу и Шахдаг зимой"
    },
    content: {
      az: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Azərbaycanın qış turizmi hər il daha da populyarlaşır. Şahdağ və Tufandağ xizək kurortlarına getmək üçün sizə güclü və təhlükəsiz bir yolsuzluq avtomobili (SUV) lazımdır.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">Hansı Avtomobili Seçməli?</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Qarlı yollarda Range Rover Vogue və ya Mercedes G-Class ən yaxşı seçimdir. 4 təkərli ötürücü (4WD) sistemi sürüşkən yollarda maksimum təhlükəsizlik təmin edir.</p>

        <h2 class="text-2xl font-bold text-white mb-4 mt-8">Yol Boyu Görüləcək Yerlər</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Bakıdan çıxıb Şamaxı aşırımından keçərkən mənzərənin dadını çıxarın. İsmayıllı meşələrində qısa bir çay fasiləsi verə bilərsiniz.</p>
      `,
      en: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Winter tourism in Azerbaijan is growing every year. To visit Shahdag and Tufandag ski resorts, you need a powerful and safe SUV.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">Which Car to Choose?</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Range Rover Vogue or Mercedes G-Class are the best choices for snowy roads. The 4WD system ensures maximum safety on slippery surfaces.</p>
      `,
      ru: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Зимний туризм в Азербайджане набирает популярность. Для поездки на горнолыжные курорты Шахдаг и Туфандаг вам понадобится мощный и безопасный внедорожник.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">Какую машину выбрать?</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Range Rover Vogue или Mercedes G-Class — лучший выбор для заснеженных дорог. Система полного привода обеспечивает максимальную безопасность.</p>
      `
    }
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop",
    category: { az: "Avtomobillər", en: "Cars", ru: "Автомобили" },
    date: { az: "15 Mart, 2025", en: "March 15, 2025", ru: "15 Марта, 2025" },
    title: {
      az: "Rolls-Royce Cullinan: Lüksün Yeni Zirvəsi",
      en: "Rolls-Royce Cullinan: The New Peak of Luxury",
      ru: "Rolls-Royce Cullinan: Новая вершина роскоши"
    },
    content: {
      az: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Rolls-Royce Cullinan sadəcə bir avtomobil deyil, o bir sənət əsəridir. Dünyanın ən bahalı və ən lüks SUV modeli olan bu avtomobil, Bakı küçələrində bütün diqqətləri üzərinizə çəkəcək.</p>
        
        <h2 class="text-2xl font-bold text-white mb-4 mt-8">Səssiz Güc</h2>
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">V12 mühərrikinə baxmayaraq, salonda tam sakitlik hökm sürür. Sanki uçan xalçanın üzərindəsiniz. Toy karvanları, VIP qonaqların qarşılanması və özəl günlər üçün ideal seçimdir.</p>
      `,
      en: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">The Rolls-Royce Cullinan is not just a car; it's a masterpiece. Being the most expensive and luxurious SUV in the world, it ensures all eyes are on you in Baku streets.</p>
      `,
      ru: `
        <p class="mb-6 text-gray-300 text-lg leading-relaxed">Rolls-Royce Cullinan — это не просто автомобиль, это произведение искусства. Будучи самым дорогим и роскошным внедорожником в мире, он приковывает все взгляды на улицах Баку.</p>
      `
    }
  }
];