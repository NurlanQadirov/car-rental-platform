import { PrismaClient } from "@prisma/client";
import { slugify } from "../lib/slug.mjs";

const prisma = new PrismaClient();

/* -------------------------------- Kateqoriyalar ------------------------------- */

const categories = [
  { nameAz: "SUV", nameEn: "SUV", nameRu: "Внедорожник", order: 1 },
  { nameAz: "Sport", nameEn: "Sport", nameRu: "Спорт", order: 2 },
  { nameAz: "Biznes", nameEn: "Business", nameRu: "Бизнес", order: 3 },
  { nameAz: "Super SUV", nameEn: "Super SUV", nameRu: "Супер внедорожник", order: 4 },
  { nameAz: "Ultra Lüks", nameEn: "Ultra Luxury", nameRu: "Ультра люкс", order: 5 },
  { nameAz: "Superkar", nameEn: "Supercar", nameRu: "Суперкар", order: 6 },
];

/* --------------------------------- Avtomobillər ------------------------------- */

const cars = [
  {
    model: "Mercedes-Benz G63 AMG",
    brand: "Mercedes",
    category: "SUV",
    image: "https://www.pngmart.com/files/22/Mercedes-Benz-G-Class-PNG-Isolated-Photo.png",
    descAz: "Güc və statusun simvolu.",
    descEn: "Symbol of power and status. Be the king of the road.",
    descRu: "Символ власти и статуса. Будьте королем дороги.",
    maxSpeed: "240 km/h", power: "585 at", seats: 5, fuel: "Petrol", engine: "4.0L V8", year: "2024",
    pricePerDay: 450, isFeatured: true,
  },
  {
    model: "Porsche 911 Turbo S",
    brand: "Porsche",
    category: "Sport",
    image: "https://www.pngmart.com/files/22/Porsche-911-PNG-Image.png",
    descAz: "Adrenalin həvəskarları üçün.",
    descEn: "For adrenaline lovers. 0 to 100 in just 2.7 seconds.",
    descRu: "Для любителей адреналина. От 0 до 100 всего за 2.7 секунды.",
    maxSpeed: "330 km/h", power: "650 at", seats: 2, fuel: "Petrol", engine: "3.8L Twin-Turbo", year: "2023",
    pricePerDay: 800, isFeatured: true,
  },
  {
    model: "BMW M5 Competition",
    brand: "BMW",
    category: "Biznes",
    image: "https://www.pngmart.com/files/22/BMW-M5-PNG-File.png",
    descAz: "Biznes görüşünə kostyumla, trasda isə yarışçı kimi.",
    descEn: "Suit up for business, race on the track.",
    descRu: "На деловую встречу в костюме, на трассе как гонщик.",
    maxSpeed: "305 km/h", power: "625 at", seats: 5, fuel: "Petrol", engine: "4.4L V8", year: "2023",
    pricePerDay: 400, isFeatured: true,
  },
  {
    model: "Lamborghini Urus",
    brand: "Lamborghini",
    category: "Super SUV",
    image: "https://www.pngmart.com/files/22/Lamborghini-Urus-PNG-Photos.png",
    descAz: "Dünyanın ən sürətli SUV-u.",
    descEn: "The world's fastest SUV. Italian design and raw power.",
    descRu: "Самый быстрый внедорожник в мире. Итальянский дизайн.",
    maxSpeed: "305 km/h", power: "666 at", seats: 5, fuel: "Petrol", engine: "4.0L V8 Bi-Turbo", year: "2024",
    pricePerDay: 1200, isFeatured: true,
  },
  {
    model: "Rolls-Royce Cullinan",
    brand: "Rolls Royce",
    category: "Ultra Lüks",
    image: "https://www.pngmart.com/files/22/Rolls-Royce-Cullinan-PNG-Transparent.png",
    descAz: "Komfortun zirvəsi.",
    descEn: "The pinnacle of comfort. Silent, soft, and majestic.",
    descRu: "Вершина комфорта. Тихий, мягкий и величественный.",
    maxSpeed: "250 km/h", power: "571 at", seats: 4, fuel: "Petrol", engine: "6.75L V12", year: "2023",
    pricePerDay: 2500,
  },
  {
    model: "Bentley Continental GT",
    brand: "Bentley",
    category: "Sport",
    image: "https://www.pngmart.com/files/22/Bentley-Continental-GT-PNG-Pic.png",
    descAz: "Britaniya aristokratiyası və idman ruhu.",
    descEn: "British aristocracy meets sporting spirit.",
    descRu: "Британская аристократия и спортивный дух.",
    maxSpeed: "335 km/h", power: "650 at", seats: 4, fuel: "Petrol", engine: "6.0L W12", year: "2024",
    pricePerDay: 900,
  },
  {
    model: "Range Rover Vogue",
    brand: "Land Rover",
    category: "SUV",
    image: "https://www.pngmart.com/files/22/Range-Rover-PNG-Image.png",
    descAz: "Klassik və modern.",
    descEn: "Classic and modern. Perfect for city and off-road.",
    descRu: "Классика и современность. Идеально для города.",
    maxSpeed: "225 km/h", power: "400 at", seats: 5, fuel: "Diesel", engine: "3.0L I6", year: "2023",
    pricePerDay: 500,
  },
  {
    model: "Mercedes-Benz S-Class",
    brand: "Mercedes",
    category: "Biznes",
    image: "https://www.pngmart.com/files/22/Mercedes-Benz-S-Class-PNG-Isolated-HD.png",
    descAz: "Texnologiya və rahatlığın ən son nöqtəsi.",
    descEn: "The ultimate point of technology and comfort.",
    descRu: "Конечная точка технологий и комфорта.",
    maxSpeed: "250 km/h", power: "435 at", seats: 5, fuel: "Petrol", engine: "3.0L I6", year: "2024",
    pricePerDay: 550,
  },
  {
    model: "Ferrari F8 Tributo",
    brand: "Ferrari",
    category: "Superkar",
    image: "https://www.pngmart.com/files/22/Ferrari-F8-Tributo-PNG-Photos.png",
    descAz: "Əsl italyan ehtirası.",
    descEn: "True Italian passion. Racetrack feelings on the road.",
    descRu: "Истинная итальянская страсть. Чувства гоночного трека.",
    maxSpeed: "340 km/h", power: "720 at", seats: 2, fuel: "Petrol", engine: "3.9L V8", year: "2023",
    pricePerDay: 1500,
  },
];

/* ----------------------------------- Bloq ------------------------------------ */

const p = (text) => `<p class="mb-6 text-gray-300 text-lg leading-relaxed">${text}</p>`;
const h = (text) => `<h2 class="text-2xl font-bold text-white mb-4 mt-8">${text}</h2>`;

const blogs = [
  {
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
    categoryAz: "Məsləhət", categoryEn: "Tips", categoryRu: "Советы",
    titleAz: "Bakıda Avtomobil İcarəsi: Nələrə Diqqət Etməli?",
    titleEn: "Car Rental in Baku: What to Look For?",
    titleRu: "Аренда авто в Баку: На что обратить внимание?",
    excerptAz: "İcarə zamanı sığorta, gizli xərclər və avtomobilin vəziyyəti barədə bilməli olduqlarınız.",
    excerptEn: "What you should know about insurance, hidden costs and the condition of the car.",
    excerptRu: "Что нужно знать о страховке, скрытых расходах и состоянии автомобиля.",
    contentAz:
      p("Bakı küləklər şəhəri olmaqla yanaşı, həm də lüks avtomobillərin mərkəzidir. Şəhəri gəzmək üçün ən ideal vasitə şübhəsiz ki, şəxsi avtomobildir.") +
      h("1. Sığorta Məsələsi") +
      p("İlk növbədə, avtomobilin tam KASKO sığortasının olub-olmadığını yoxlayın. Bizim şirkətdəki bütün avtomobillər tam paket sığortalıdır.") +
      h("2. Gizli Xərclər") +
      p("Müqaviləni diqqətlə oxuyun. Bizim Premium Paketimizdə depozit tələb olunmur."),
    contentEn:
      p("Baku is not only the city of winds but also a hub for luxury cars. The best way to explore the city is undoubtedly by private car.") +
      h("1. Insurance Coverage") +
      p("First, check if the car has full CASCO insurance. All cars in our company come with a full insurance package.") +
      h("2. Hidden Costs") +
      p("Read the contract carefully. Our Premium Package requires no deposit."),
    contentRu:
      p("Баку — это не только город ветров, но и центр роскошных автомобилей. Лучший способ передвижения по городу — это личный автомобиль.") +
      h("1. Страхование") +
      p("Прежде всего проверьте наличие полного КАСКО. Все автомобили в нашей компании полностью застрахованы.") +
      h("2. Скрытые расходы") +
      p("Внимательно читайте договор. Наш Премиум пакет не требует депозита."),
    publishedAt: new Date("2025-01-12T09:00:00+04:00"),
  },
  {
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    categoryAz: "Səyahət", categoryEn: "Travel", categoryRu: "Путешествия",
    titleAz: "Qış Aylarında Qəbələ və Şahdağ Səfəri",
    titleEn: "Trip to Gabala and Shahdag in Winter",
    titleRu: "Поездка в Габалу и Шахдаг зимой",
    excerptAz: "Xizək kurortlarına rahat və təhlükəsiz getmək üçün hansı avtomobili seçmək lazımdır?",
    excerptEn: "Which car should you choose to reach the ski resorts safely and comfortably?",
    excerptRu: "Какой автомобиль выбрать, чтобы добраться до горнолыжных курортов безопасно?",
    contentAz:
      p("Azərbaycanın qış turizmi hər il daha da populyarlaşır. Şahdağ və Tufandağ xizək kurortlarına getmək üçün sizə güclü və təhlükəsiz bir yolsuzluq avtomobili lazımdır.") +
      h("Ən yaxşı seçim") +
      p("Range Rover Vogue və ya Mercedes G-Class qarlı yollarda maksimum təhlükəsizlik təmin edir."),
    contentEn:
      p("Winter tourism in Azerbaijan is becoming more popular every year. To reach the Shahdag and Tufandag ski resorts you need a powerful and safe off-road vehicle.") +
      h("The best choice") +
      p("Range Rover Vogue or Mercedes G-Class provide maximum safety on snowy roads."),
    contentRu:
      p("Зимний туризм в Азербайджане с каждым годом становится популярнее. Чтобы добраться до курортов Шахдаг и Туфандаг, нужен мощный и безопасный внедорожник.") +
      h("Лучший выбор") +
      p("Range Rover Vogue или Mercedes G-Class обеспечивают максимальную безопасность на заснеженных дорогах."),
    publishedAt: new Date("2025-02-08T09:00:00+04:00"),
  },
  {
    image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop",
    categoryAz: "Avtomobillər", categoryEn: "Cars", categoryRu: "Автомобили",
    titleAz: "Rolls-Royce Cullinan: Lüksün Yeni Zirvəsi",
    titleEn: "Rolls-Royce Cullinan: The New Peak of Luxury",
    titleRu: "Rolls-Royce Cullinan: Новая вершина роскоши",
    excerptAz: "Dünyanın ən bahalı SUV modelinə yaxından baxış.",
    excerptEn: "A close look at the world's most expensive SUV.",
    excerptRu: "Взгляд вблизи на самый дорогой внедорожник в мире.",
    contentAz:
      p("Rolls-Royce Cullinan sadəcə bir avtomobil deyil, o bir sənət əsəridir. Dünyanın ən bahalı və ən lüks SUV modelidir.") +
      h("Salon") +
      p("Əl işi dəri, ulduzlu səma tavanı və tam səs izolyasiyası."),
    contentEn:
      p("The Rolls-Royce Cullinan is not just a car, it is a work of art. It is the most expensive and most luxurious SUV in the world.") +
      h("Interior") +
      p("Handcrafted leather, starlight headliner and complete sound insulation."),
    contentRu:
      p("Rolls-Royce Cullinan — это не просто автомобиль, это произведение искусства. Самый дорогой и роскошный внедорожник в мире.") +
      h("Салон") +
      p("Кожа ручной работы, потолок «звёздное небо» и полная шумоизоляция."),
    publishedAt: new Date("2025-03-15T09:00:00+04:00"),
  },
];

/* --------------------------------- Xidmətlər --------------------------------- */

const services = [
  {
    icon: "ShieldCheck", order: 1,
    titleAz: "Tam Kasko Sığorta", titleEn: "Full Casco Insurance", titleRu: "Полное КАСКО",
    descAz: "Heç bir risk yoxdur. Avtomobillərimiz tam paket sığorta ilə təqdim olunur.",
    descEn: "No risks involved. Our cars come with a full insurance package.",
    descRu: "Никаких рисков. Наши автомобили предоставляются с полным пакетом страхования.",
  },
  {
    icon: "MapPin", order: 2,
    titleAz: "VIP Çatdırılma", titleEn: "VIP Delivery", titleRu: "VIP Доставка",
    descAz: "Hava limanında və ya otelinizin qapısında qarşılanma.",
    descEn: "Meet and greet at the airport or your hotel doorstep.",
    descRu: "Встреча в аэропорту или у дверей вашего отеля.",
  },
  {
    icon: "Clock", order: 3,
    titleAz: "24/7 Konsyerj", titleEn: "24/7 Concierge", titleRu: "24/7 Консьерж",
    descAz: "Gecənin bir yarısı olsa belə, şəxsi meneceriniz bir zəng qədər uzaqdadır.",
    descEn: "Your personal manager is just a call away, even in the middle of the night.",
    descRu: "Ваш личный менеджер на связи, даже посреди ночи.",
  },
  {
    icon: "Sparkles", order: 4,
    titleAz: "Kristal Təmizlik", titleEn: "Crystal Clean", titleRu: "Кристальная Чистота",
    descAz: "Hər kirayədən əvvəl peşəkar deteylinq və dezinfeksiya olunur.",
    descEn: "Professional detailing and disinfection before every rental.",
    descRu: "Профессиональный детейлинг и дезинфекция перед каждой арендой.",
  },
];

/* ------------------------------------ FAQ ------------------------------------ */

const faqs = [
  {
    order: 1,
    questionAz: "İcarə üçün hansı sənədlər lazımdır?",
    questionEn: "What documents are required for rental?",
    questionRu: "Какие документы нужны для аренды?",
    answerAz: "Sadəcə şəxsiyyət vəsiqəsi və sürücülük vəsiqəsi kifayətdir. Xarici vətəndaşlar üçün pasport tələb olunur.",
    answerEn: "Just an ID card and a driving license are sufficient. Passport is required for foreign citizens.",
    answerRu: "Достаточно удостоверения личности и водительских прав. Для иностранцев требуется паспорт.",
  },
  {
    order: 2,
    questionAz: "Depozit məbləği nə qədərdir?",
    questionEn: "How much is the deposit?",
    questionRu: "Какова сумма депозита?",
    answerAz: "Bizim şirkətdə əksər avtomobillər üçün depozit tələb olunmur. Yalnız Premium sinif avtomobillər üçün simvolik bloklama ola bilər.",
    answerEn: "We do not require a deposit for most cars. A symbolic block may apply only for Premium class cars.",
    answerRu: "Для большинства автомобилей депозит не требуется. Символическая блокировка возможна только для авто премиум-класса.",
  },
  {
    order: 3,
    questionAz: "Avtomobili başqa yerdə təhvil verə bilərəm?",
    questionEn: "Can I return the car at a different location?",
    questionRu: "Могу ли я вернуть машину в другом месте?",
    answerAz: "Bəli, 'One Way' xidmətimiz mövcuddur. Bakıda götürüb, Qəbələdə və ya hava limanında təhvil verə bilərsiniz.",
    answerEn: "Yes, we have a 'One Way' service. You can pick it up in Baku and drop it off in Gabala or at the airport.",
    answerRu: "Да, у нас есть услуга 'One Way'. Вы можете взять авто в Баку и вернуть его в Габале или аэропорту.",
  },
  {
    order: 4,
    questionAz: "Sığorta nələri qarşılayır?",
    questionEn: "What does the insurance cover?",
    questionRu: "Что покрывает страховка?",
    answerAz: "Bütün avtomobillərimiz tam KASKO sığortalıdır. Qəza zamanı (sürücü sərxoş deyilsə) bütün xərclər sığorta tərəfindən qarşılanır.",
    answerEn: "All our cars have full CASCO insurance. In case of an accident (if the driver is not drunk), all costs are covered by insurance.",
    answerRu: "Все наши автомобили имеют полное КАСКО. В случае ДТП (если водитель трезв) все расходы покрывает страховка.",
  },
];

/* ------------------------------ Şirkət məlumatları ---------------------------- */

const companyInfo = {
  id: 1,
  yearsExperience: 5,
  happyClients: 1000,
  totalCars: 50,
  whatsapp: "+994501234567",
  phone: "+994501234567",
  email: "info@rentcarbaku.az",
  addressAz: "Port Baku Towers, Neftçilər pr. 153",
  addressEn: "Port Baku Towers, Neftchilar Ave 153",
  addressRu: "Port Baku Towers, пр. Нефтчиляр 153",
  mapLink: "",
  facebook: "",
  instagram: "",
  linkedin: "",
  tiktok: "",
  youtube: "",
};

/* ------------------------------------ Seed ------------------------------------ */

/**
 * Sətrin 3 dilli mətn sahəsindən slug sütunlarını qurur.
 * Tərcüməsi boş olan dil üçün azərbaycanca mətndən istifadə edilir.
 */
function slugsFor(row, field) {
  const az = row[`${field}Az`] ?? "";
  return {
    slugAz: slugify(az),
    slugEn: slugify(row[`${field}En`] || az),
    slugRu: slugify(row[`${field}Ru`] || az),
  };
}

async function main() {
  if ((await prisma.category.count()) === 0) {
    await prisma.category.createMany({
      data: categories.map((category) => ({
        ...category,
        ...slugsFor(category, "name"),
      })),
    });
    console.log(`✓ ${categories.length} kateqoriya əlavə edildi.`);
  }

  if ((await prisma.car.count()) === 0) {
    const categoryRows = await prisma.category.findMany();

    for (const [index, car] of cars.entries()) {
      const category = categoryRows.find((c) => c.nameAz === car.category);
      if (!category) continue;

      const { category: _category, model, ...rest } = car;
      await prisma.car.create({
        data: {
          ...rest,
          modelAz: model,
          modelEn: model,
          modelRu: model,
          // Model adı tərcümə olunmur (xüsusi isim) — slug hər 3 dildə eynidir.
          slugAz: slugify(model),
          slugEn: slugify(model),
          slugRu: slugify(model),
          order: index + 1,
          categoryId: category.id,
        },
      });
    }
    console.log(`✓ ${cars.length} avtomobil əlavə edildi.`);
  }

  if ((await prisma.blog.count()) === 0) {
    for (const blog of blogs) {
      await prisma.blog.create({
        data: { ...blog, ...slugsFor(blog, "title") },
      });
    }
    console.log(`✓ ${blogs.length} bloq yazısı əlavə edildi.`);
  }

  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({ data: services });
    console.log(`✓ ${services.length} xidmət əlavə edildi.`);
  }

  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({ data: faqs });
    console.log(`✓ ${faqs.length} sual əlavə edildi.`);
  }

  await prisma.companyInfo.upsert({
    where: { id: 1 },
    update: {},
    create: companyInfo,
  });
  console.log("✓ Şirkət məlumatları hazırdır.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
