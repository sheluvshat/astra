/* ============================================================
   ASTRA AGENCY — content model
   All business-specific copy lives here. Items marked
   `// TODO: replace` are placeholders to swap for real data.
   ============================================================ */

export const NAV_LINKS = [
  { label: "Подход", href: "/#about" },
  { label: "Услуги", href: "/#services" },
  { label: "Работы", href: "/#work" },
  { label: "Клиенты", href: "/#clients" },
  { label: "Процесс", href: "/#process" },
  { label: "Контакты", href: "/#contact" },
] as const;

/* Capabilities marquee — swap for real client/tech logos when available */
export const TRUST_ITEMS = [
  "Strategy", "Brand Identity", "Web Design", "Development",
  "Content", "Video Production", "Social Media", "AI Automation",
  "Performance Ads", "Growth",
] as const;

export const STATS = [
  // TODO: replace with real, verifiable numbers
  { value: "6+", label: "направлений в одной команде" },
  { value: "360°", label: "полный цикл: от стратегии до роста" },
  { value: "14 дн", label: "средний срок до запуска" },
  { value: "1", label: "команда вместо десяти подрядчиков" },
] as const;

export type Service = {
  id: string;
  index: string;
  en: string;
  title: string;
  result: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    id: "web",
    index: "01",
    en: "Web & Digital",
    title: "Сайты и цифровые продукты",
    result: "Быстрый, продающий сайт, который работает на бизнес и конвертирует внимание в заявки.",
    deliverables: ["UX/UI дизайн", "Разработка", "Анимации и motion", "Аналитика и SEO-база"],
  },
  {
    id: "brand",
    index: "02",
    en: "Branding",
    title: "Бренд и фирменный стиль",
    result: "Сильный узнаваемый образ, который выделяет вас на фоне конкурентов во всех точках контакта.",
    deliverables: ["Логотип и знак", "Айдентика", "Бренд-гайд", "Носители стиля"],
  },
  {
    id: "content",
    index: "03",
    en: "Content Production",
    title: "Продакшн и контент",
    result: "Продающие коммерческие видео и визуал, которые удерживают внимание и продают продукт.",
    deliverables: ["Сценарий и режиссура", "Съёмка и монтаж", "Motion-графика", "Reels / Shorts"],
  },
  {
    id: "social",
    index: "04",
    en: "Social Media",
    title: "Социальные сети",
    result: "Системное присутствие в соцсетях: визуал, контент и рост аудитории под задачи бизнеса.",
    deliverables: ["Стратегия и контент-план", "Дизайн профиля", "Тексты и визуал", "Рост охватов"],
  },
  {
    id: "ai",
    index: "05",
    en: "AI & Automation",
    title: "AI-решения и автоматизация",
    result: "Нейросети внутри процессов и продукта: быстрее, дешевле и умнее классического подхода.",
    deliverables: ["Чат-боты и ассистенты", "Генерация контента", "Автоматизация рутины", "Интеграции с CRM"],
  },
  {
    id: "growth",
    index: "06",
    en: "Performance Marketing",
    title: "Реклама и привлечение",
    result: "Управляемый поток клиентов: таргет, аналитика и работа с воронкой до результата в деньгах.",
    deliverables: ["Таргет и контекст", "Работа с воронкой", "A/B-тесты", "Отчётность по лидам"],
  },
];

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  industry: string;
  year: string;
  task: string;
  services: string[];
  result: string;
  // Detail-page fields
  overview: string;
  challenge: string;
  approach: string;
  outcomes: { value: string; label: string }[];
  // Preview is a generated gradient placeholder; swap `image` for a real asset.
  tint: string;
  image?: string; // TODO: replace with /public path to a real case visual
};

// TODO: replace all cases below with real projects, visuals and metrics
export const CASES: CaseStudy[] = [
  {
    id: "case-1",
    slug: "nova-coffee",
    title: "Nova Coffee",
    industry: "HoReCa · сеть кофеен",
    year: "2025",
    task: "Переупаковка бренда и запуск сайта с онлайн-заказом.",
    services: ["Branding", "Web", "Content"],
    result: "+38% заявок за первый месяц после запуска",
    overview: "Локальная сеть кофеен хотела выглядеть как современный городской бренд и получать заказы онлайн, а не только через кассу.",
    challenge: "Разрозненный визуал в точках и соцсетях, отсутствие сайта и понятного пути к заказу.",
    approach: "Собрали единый бренд, сняли контент для меню и запустили быстрый сайт с онлайн-заказом и интеграцией доставки.",
    outcomes: [
      { value: "+38%", label: "заявок за первый месяц" },
      { value: "×2.4", label: "рост онлайн-заказов" },
      { value: "3 нед", label: "от старта до запуска" },
    ],
    tint: "from-[#20242c] to-[#0c0d10]",
  },
  {
    id: "case-2",
    slug: "vertex-b2b",
    title: "Vertex B2B",
    industry: "B2B · промышленный сервис",
    year: "2025",
    task: "Лендинг и performance-кампания под лидогенерацию.",
    services: ["Web", "Performance", "AI"],
    result: "Стоимость лида снижена на 41%",
    overview: "B2B-сервису нужен был управляемый поток квалифицированных заявок вместо разовых обращений.",
    challenge: "Дорогой трафик и слабая посадочная страница с низкой конверсией в заявку.",
    approach: "Пересобрали лендинг под оффер, настроили performance-кампании и добавили AI-квалификацию лидов в воронке.",
    outcomes: [
      { value: "−41%", label: "стоимость лида" },
      { value: "+27%", label: "конверсия страницы" },
      { value: "24/7", label: "AI-квалификация" },
    ],
    tint: "from-[#23242a] to-[#0b0c0f]",
  },
  {
    id: "case-3",
    slug: "lumen-studio",
    title: "Lumen Studio",
    industry: "Образование · онлайн-школа",
    year: "2024",
    task: "Ребрендинг, видеопродакшн и ведение соцсетей.",
    services: ["Brand", "Content", "Social"],
    result: "Конверсия на вебинары выросла в 2,1×",
    overview: "Онлайн-школе требовался сильный образ и системный контент, чтобы стабильно набирать на вебинары.",
    challenge: "Бренд выглядел дёшево, контент выходил нерегулярно, охваты падали.",
    approach: "Провели ребрендинг, поставили видеопродакшн на поток и выстроили контент-систему в соцсетях.",
    outcomes: [
      { value: "×2.1", label: "конверсия на вебинары" },
      { value: "+64%", label: "вовлечённость" },
      { value: "12+", label: "роликов в месяц" },
    ],
    tint: "from-[#1f2128] to-[#0b0c0e]",
  },
  {
    id: "case-4",
    slug: "atlas-wear",
    title: "Atlas Wear",
    industry: "E-commerce · fashion-бренд",
    year: "2024",
    task: "Digital-присутствие бренда одежды и контент-система.",
    services: ["Social", "Content", "Web"],
    result: "Охваты в соцсетях ×3 за квартал",
    overview: "Молодому fashion-бренду нужно было заметное digital-присутствие и витрина, отражающая уровень продукта.",
    challenge: "Слабый визуальный язык и отсутствие системного контента для соцсетей.",
    approach: "Разработали визуальную систему, сняли лукбук-контент и собрали витрину с акцентом на эстетику бренда.",
    outcomes: [
      { value: "×3", label: "охваты за квартал" },
      { value: "+52%", label: "переходы на витрину" },
      { value: "1", label: "единый визуальный язык" },
    ],
    tint: "from-[#212228] to-[#0c0d0f]",
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);

/* ============================================================
   SITES — live websites built by the team. The card links straight
   to the production site, so there is no detail page to maintain.
   Drop a screenshot into /public and set `image` to swap the
   rendered mock preview for a real one.
   ============================================================ */
export type Site = {
  name: string;
  url: string;
  domain: string; // shown in the mock address bar
  industry: string;
  summary: string;
  headline: string; // echoes the site's own hero line inside the preview
  tags: string[];
  image?: string; // e.g. "/work/mktandem.jpg"
  tint: string;
};

export const SITES: Site[] = [
  {
    name: "Tandem Company",
    url: "https://mktandem.com",
    domain: "mktandem.com",
    industry: "Международная логистика",
    summary:
      "Сайт логистического оператора: направления, услуги и быстрый расчёт перевозки между Азией, СНГ и Европой.",
    headline: "Грузоперевозки между Азией, СНГ и Европой",
    tags: ["Web Design", "Development", "SEO"],
    image: "/work/mktandem-cover.jpg",
    tint: "from-[#20242c] to-[#0b0c0f]",
  },
  {
    name: "ПромПартнёр",
    url: "https://prompartner.kg",
    domain: "prompartner.kg",
    industry: "B2B · поставка подшипников",
    summary:
      "Каталог промышленных и автомобильных подшипников со склада в Бишкеке: подбор по чертежу и оптовые заявки.",
    headline: "Подшипники в Бишкеке от компании ПромПартнёр",
    tags: ["Web Design", "Development", "SEO"],
    image: "/work/prompartner-cover.png",
    tint: "from-[#23242a] to-[#0c0d10]",
  },
];

/* ============================================================
   CLIENTS — accounts run by the in-house performance direction
   (see SERVICES id "growth" / "social"). Ordered by audience size.
   `result` is optional: fill it in only with real, verifiable
   numbers — e.g. result: "−34% цена лида". Cards render fine
   without it, so leave it out rather than inventing a figure.
   ============================================================ */
export type Client = {
  handle: string; // Instagram handle, without the "@"
  name: string;
  niche: string;
  followers: string; // formatted for display; Counter animates it
  tags: string[];
  result?: string;
  /* Brand colour, taken from the profile's own avatar. Used only as a soft
     glow behind the monogram so the grid keeps the site's monochrome feel. */
  accent: string;
  /* Drop a saved profile picture into /public/clients and point here to
     replace the monogram, e.g. "/clients/dami.jpg". */
  avatar?: string;
  tint: string; // monogram gradient
};

export const CLIENTS: Client[] = [
  {
    handle: "dami_collection_kg",
    name: "DAMI Collection",
    niche: "Женская одежда и обувь · ЦУМ, Бишкек",
    followers: "52 тыс.",
    tags: ["Target", "Meta Ads"],
    accent: "#9b9a95",
    avatar: "/clients/dami_collection_kg.png",
    
    tint: "from-[#23252c] to-[#0c0d10]",
  },
  {
    handle: "encaravto",
    name: "Encar-Auto",
    niche: "Авто из Южной Кореи под ключ · Бишкек",
    followers: "28,6 тыс.",
    tags: ["Target", "Meta Ads"],
    accent: "#e31e35",
    avatar: "/clients/encaravto.png",
    
    tint: "from-[#20242c] to-[#0b0c0f]",
  },
  {
    handle: "ginekolog.kg",
    name: "Центр гинекологии",
    niche: "Медицина · Бишкек",
    followers: "28,4 тыс.",
    tags: ["Target", "SMM"],
    accent: "#16a34a",
    avatar: "/clients/ginekolog.kg.png",
    
    tint: "from-[#212228] to-[#0c0d0f]",
  },
  {
    handle: "mollynails.kg",
    name: "Molly Nail Studio",
    niche: "Японский маникюр и педикюр · Бишкек",
    followers: "14,2 тыс.",
    tags: ["Target", "SMM"],
    accent: "#d8b26a",
    avatar: "/clients/mollynails.kg.png",
    
    tint: "from-[#1f2128] to-[#0b0c0e]",
  },
  {
    handle: "marrymagic_kg",
    name: "Marry Magic",
    niche: "Организация предложений руки и сердца · Бишкек",
    followers: "10,6 тыс.",
    tags: ["Target", "Content"],
    accent: "#dfe3ea",
    avatar: "/clients/marrymagic_kg.png",
    
    tint: "from-[#24252b] to-[#0c0d10]",
  },
  {
    handle: "sen.bishkek",
    name: "SEN",
    niche: "Одежда для дома и отдыха · Бишкек",
    followers: "6 421",
    tags: ["Target", "SMM"],
    accent: "#b9bfca",
    avatar: "/clients/sen.bishkek.png",
    
    tint: "from-[#22242a] to-[#0b0c0f]",
  },
  {
    handle: "waynare",
    name: "Waynare Auto",
    niche: "Автомобили на заказ · Бишкек",
    followers: "5 996",
    tags: ["Target", "Meta Ads"],
    accent: "#d5d9e0",
    avatar: "/clients/waynare.png",
    
    tint: "from-[#1e2027] to-[#0b0c0e]",
  },
  {
    handle: "uletnye_veshy_kg",
    name: "Улётные вещи",
    niche: "Женская одежда, опт и розница · Бишкек",
    followers: "4 594",
    tags: ["Target", "SMM"],
    accent: "#f0a92c",
    avatar: "/clients/uletnye_veshy_kg.png",
    
    tint: "from-[#23242a] to-[#0c0d0f]",
  },
  {
    handle: "skazka_kg",
    name: "Сказка",
    niche: "Детские праздники и фотозоны · Бишкек",
    followers: "3 940",
    tags: ["Target", "Content"],
    accent: "#e08ab8",
    avatar: "/clients/skazka_kg.png",
    tint: "from-[#20222a] to-[#0b0c0f]",
  },
  {
    handle: "english_tutor_mia",
    name: "English with Mia",
    niche: "Английский онлайн · IELTS и Business English",
    followers: "1 375",
    tags: ["Target", "SMM"],
    accent: "#58b39b",
    avatar: "/clients/english_tutor_mia.png",
    
    tint: "from-[#1f2027] to-[#0b0c0e]",
  },
];

/* "52 тыс." -> 52000, "28,6 тыс." -> 28600, "6 421" -> 6421 */
const parseFollowers = (s: string) => {
  const n = parseFloat(s.replace(/\s/g, "").replace(",", ".").replace(/[^\d.]/g, ""));
  return /тыс/.test(s) ? n * 1000 : n;
};

const TOTAL_AUDIENCE = CLIENTS.reduce((sum, c) => sum + parseFollowers(c.followers), 0);

/* Aggregate figures above the client grid. Count and audience are derived from
   CLIENTS, so they stay correct when the list changes. */
export const CLIENT_STATS = [
  { value: `${CLIENTS.length}`, label: "проектов в работе" },
  { value: `${Math.round(TOTAL_AUDIENCE / 1000)} тыс.`, label: "совокупная аудитория" },
  { value: "6", label: "ниш: от медицины до авто" },
] as const;

export type Step = {
  index: string;
  en: string;
  title: string;
  text: string;
};

export const PROCESS: Step[] = [
  { index: "01", en: "Discovery", title: "Погружение", text: "Изучаем бизнес, цели, аудиторию и рынок. Формируем гипотезы и фиксируем, что именно двигает продажи." },
  { index: "02", en: "Strategy", title: "Стратегия", text: "Собираем план работ, приоритеты и смету. Вы понимаете, за что платите и какой результат ожидать." },
  { index: "03", en: "Creation", title: "Создание", text: "Дизайн, разработка, бренд и контент. Согласуем ключевые этапы, остальное берём на себя." },
  { index: "04", en: "Launch", title: "Запуск", text: "Тестируем, дорабатываем детали и запускаем: сайт, кампанию, бренд или соцсети." },
  { index: "05", en: "Growth", title: "Рост", text: "Ведём аналитику, масштабируем то, что работает, и системно развиваем digital-присутствие." },
];

export const WHY = [
  { title: "Одна команда — единый вектор", text: "Стратегия, бренд, продукт и маркетинг двигаются в одном темпе, без потерь на координацию между подрядчиками." },
  { title: "Ответственность за результат", text: "Мы отвечаем за систему целиком, а не за отдельный сайт или ролик. Один контакт вместо десяти." },
  { title: "Технологичность и AI", text: "Внедряем современные инструменты и нейросети, чтобы работать быстрее и получать сильный результат." },
  { title: "Прозрачность", text: "Понятные этапы, сроки и отчётность. Вы всегда видите, на каком этапе проект и куда идёт бюджет." },
];

export type Testimonial = { quote: string; name: string; role: string };

// TODO: replace with real client testimonials
export const TESTIMONIALS: Testimonial[] = [
  { quote: "Наконец-то один подрядчик на всё. Единый стиль, адекватные сроки и живой контакт в мессенджере.", name: "Аяна Л.", role: "Студия услуг" },
  { quote: "Собрали лендинг и запустили рекламу — заявки пошли на второй неделе, отчёты прозрачные.", name: "Бектур М.", role: "B2B-сервис" },
  { quote: "Переупаковали бренд и сняли видео. Смотрится дорого, конверсия на вебинары заметно выросла.", name: "Дарьяна К.", role: "Онлайн-школа" },
  { quote: "Кофейне сделали сайт, меню и соцсети за три недели. Поток заявок вырос, а я не вникал в детали.", name: "Адилет С.", role: "Сеть кофеен" },
];

export type Faq = { q: string; a: string };

// TODO: adapt answers to your real terms
export const FAQ: Faq[] = [
  { q: "Сколько стоит работа с Astra?", a: "Стоимость зависит от объёма: набора услуг, количества страниц, контента и сроков. После короткого брифа присылаем понятную смету — вы платите только за то, что нужно именно вам." },
  { q: "Сколько времени занимает запуск?", a: "В среднем сайт запускаем за 14 дней, комплексную упаковку — за 3–4 недели. Точные сроки фиксируем в смете на старте." },
  { q: "Можно заказать только одну услугу?", a: "Да. Можно взять что-то одно — например, только сайт или только соцсети. Но чаще выгоднее пакет: всё в едином стиле и без потерь на координацию." },
  { q: "Как мы будем общаться?", a: "В удобном мессенджере (Telegram/WhatsApp) и на созвонах по ключевым этапам. У вас всегда есть контакт менеджера и понимание, на каком этапе проект." },
  { q: "Что с поддержкой после запуска?", a: "Мы не исчезаем после сдачи. На формате сопровождения ведём проект дальше: контент, обновления, реклама и аналитика, чтобы результат рос." },
  { q: "Работаете с нашей нишей?", a: "Да, работаем со всеми нишами — от услуг и товарки до онлайн-образования, B2B и производства. Подход всегда адаптируем под вашу специфику: на брифе разберём задачи именно вашего бизнеса." },
];

const EMAIL = "astraagencykg@gmail.com";

export const CONTACTS = {
  email: EMAIL,
  // Opens Gmail compose in the browser (works without a configured desktop mail app)
  emailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
  telegram: "https://t.me/sheluvshat",
  whatsapp: "https://wa.me/996999888558",
  instagram: "https://instagram.com/astra_agency_kg",
  location: "Работаем удалённо · GMT+3",
};
