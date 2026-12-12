export type NavLink = {
  label: string;
  to: string;
};

export type MegaMenuColumn = {
  title: string;
  items: NavLink[];
};

export type EventItem = {
  id: string;
  slug: string;
  dateDay: string;
  dateMonth: string;
  dateISO: string;
  title: string;
  tag: string;
  age: string;
  time: string;
  place: string;
  price: string;
  excerpt: string;
  image: string;
  accent: 'green' | 'red';
};

export type NewsItem = {
  id: string;
  slug: string;
  dateISO: string;
  dateLabel: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
  featured?: boolean;
};

export type Attraction = {
  id: string;
  slug: string;
  name: string;
  category: 'Семейный' | 'Детский' | 'Экстремальный';
  age: string;
  height: string;
  price: number;
  priceDiscount: number;
  description: string;
  image: string;
  accent: 'red' | 'green' | 'tan';
  map: { x: number; y: number };
};

export type MapPoint = {
  id: string;
  title: string;
  kind: 'attraction' | 'entrance' | 'wc';
  note: string;
  x: number;
  y: number;
};

export type SpaceItem = {
  id: string;
  label: string;
  route: string;
  title: string;
  description: string;
  href: string;
  color: 'green' | 'red' | 'ink' | 'white';
  width: number;
};

export const navPrimary: NavLink[] = [
  { label: 'Афиша', to: '/events' },
  { label: 'Новости', to: '/news' },
  { label: 'Карта', to: '/map' },
  { label: 'Аттракционы', to: '/attractions' },
  { label: 'О парке', to: '/about' },
  { label: 'Посетителям', to: '/visitors' },
];

export const navUtility: NavLink[] = [
  { label: 'Документы', to: '/documents' },
  { label: 'Карта гостя', to: '/guest-card' },
];

export const megaMenu: MegaMenuColumn[] = [
  {
    title: 'Посетителям',
    items: [
      { label: 'Афиша событий', to: '/events' },
      { label: 'Аттракционы и цены', to: '/attractions' },
      { label: 'Планировщик визита', to: '/attractions#planner' },
      { label: 'Карта гостя', to: '/guest-card' },
      { label: 'Интерактивная карта', to: '/map' },
      { label: 'Правила и льготы', to: '/visitors' },
    ],
  },
  {
    title: 'О парке',
    items: [
      { label: 'История с 1821 года', to: '/about' },
      { label: 'Реконструкция (I–II очереди)', to: '/about#renovation' },
      { label: 'Интересные места', to: '/about#places' },
      { label: 'Фотогалерея', to: '/about#gallery' },
      { label: 'Новости парка', to: '/news' },
      { label: 'Другие пространства', to: '/about#spaces' },
    ],
  },
  {
    title: 'Учреждение',
    items: [
      { label: 'Официальная информация', to: '/documents' },
      { label: 'Устав и приказы', to: '/documents#charter' },
      { label: 'Руководство и структура', to: '/about#team' },
      { label: 'Антикоррупция и СОУТ', to: '/documents#antikor' },
      { label: 'Интернет-приёмная', to: '/contacts' },
      { label: 'Политика ПДн', to: '/documents#privacy' },
    ],
  },
];

export const events: EventItem[] = [
  {
    id: 'winter-jazz',
    slug: 'zimniy-dzhaz',
    dateDay: '14',
    dateMonth: 'ДЕК',
    dateISO: '2026-12-14T18:00:00+03:00',
    title: 'Зимний джаз у «Башен-жёлудей»',
    tag: 'Главное событие',
    age: '0+',
    time: '18:00',
    place: 'Новая танцплощадка, II очередь',
    price: 'Вход свободный',
    excerpt:
      'Тёплый вечер в глубине парка: живой квартет, глинтвейн и световые «жёлуди» над новой танцплощадкой.',
    image: '/images/event-newyear.jpg',
    accent: 'green',
  },
  {
    id: 'new-year-yards',
    slug: 'novyy-god-v-kazhdyy-dvor',
    dateDay: '20',
    dateMonth: 'ДЕК',
    dateISO: '2026-12-20T12:00:00+03:00',
    title: 'Новый год в каждый двор!',
    tag: 'Афиша',
    age: '0+',
    time: '12:00',
    place: 'Входная площадь',
    price: 'Бесплатно',
    excerpt: 'Театрализованная программа для всей семьи: Дед Мороз, духовой оркестр и хороводы.',
    image: '/images/news-newyear.jpg',
    accent: 'red',
  },
  {
    id: 'vr-space',
    slug: 'virtualnaya-realnost',
    dateDay: '21',
    dateMonth: 'ДЕК',
    dateISO: '2026-12-21T11:00:00+03:00',
    title: '«Виртуальная реальность»',
    tag: 'Новое пространство',
    age: '6+',
    time: '11:00–20:00',
    place: 'Павильон у перголы',
    price: '300 ₽',
    excerpt: 'VR-зона для всей семьи: прогулки по парку будущего и зимние истории.',
    image: '/images/news-vr.jpg',
    accent: 'green',
  },
  {
    id: 'new-year-fair',
    slug: 'novogodnyaya-yarmarka',
    dateDay: '24',
    dateMonth: 'ДЕК',
    dateISO: '2026-12-24T10:00:00+03:00',
    title: 'Новогодняя ярмарка',
    tag: 'Ярмарка',
    age: '0+',
    time: '10:00–20:00',
    place: 'Аллея от Карла Маркса',
    price: 'Вход свободный',
    excerpt: 'Пензенские мастера, горячий чай, подарки и музыкальные сеты весь день.',
    image: '/images/news-stage2.jpg',
    accent: 'red',
  },
];

export const news: NewsItem[] = [
  {
    id: 'new-year-program',
    slug: 'novogodnyaya-programma-v-parke',
    dateISO: '2026-12-10',
    dateLabel: '10 декабря 2026',
    tag: 'Афиша парка',
    title: 'Новогодняя программа в парке',
    excerpt: 'Праздничные мероприятия для всей семьи — с 14 по 28 декабря.',
    image: '/images/news-poster.jpg',
    featured: true,
    paragraphs: [
      'С 14 по 28 декабря парк Белинского превращается в большую зимнюю сцену: театрализованные программы, джазовые вечера, ярмарка и световые инсталляции в глубине парка.',
      'Каждые выходные на входной площади работает новогодняя ярмарка, а у «Башен-жёлудей» проходит вечерняя музыкальная программа. Вход на большинство событий свободный.',
      'Полное расписание смотрите в афише парка. Для семей с детьми подготовлены отдельные маршруты и тёплые зоны ожидания.',
    ],
  },
  {
    id: 'new-year-jazz',
    slug: 'zimniy-dzhaz-u-bashen',
    dateISO: '2026-12-09',
    dateLabel: '9 декабря 2026',
    tag: 'Событие',
    title: 'Зимний джаз у «Башен-жёлудей»',
    excerpt: '14 декабря в 18:00 — живой квартет и световая программа на новой танцплощадке.',
    image: '/images/event-newyear.jpg',
    paragraphs: [
      'Новая танцплощадка II очереди впервые примет зимний джазовый вечер. На сцене — квартет Пензенской филармонии, световая партитура от студии «ВЕЩЬ!».',
      'Начало в 18:00, вход свободный. Рядом с площадкой откроется тёплый павильон с чаем и глинтвейном.',
    ],
  },
  {
    id: 'new-benches',
    slug: 'novye-lavochki',
    dateISO: '2026-12-08',
    dateLabel: '8 декабря 2026',
    tag: 'Благоустройство',
    title: 'В парке появились новые лавочки',
    excerpt: 'Дубовые скамейки с терракотовым покрытием установили вдоль главной аллеи.',
    image: '/images/news-vr.jpg',
    paragraphs: [
      'Вдоль главной аллеи установили 24 новых лавочки: дубовый каркас, терракотовые рейки и подлокотники. Часть скамеек адаптирована для маломобильных посетителей.',
      'Форма повторяет мотив перголы входной площади — так парк сохраняет единый архитектурный язык.',
    ],
  },
  {
    id: 'attractions-winter',
    slug: 'zapusk-attrakcionov-zimoy',
    dateISO: '2026-12-05',
    dateLabel: '5 декабря 2026',
    tag: 'Аттракционы',
    title: 'Запуск аттракционов в зимний период',
    excerpt: 'С 5 декабря аттракционы работают ежедневно с 10:00 до 19:00.',
    image: '/images/attraction-featured.jpg',
    paragraphs: [
      'Зимний режим: ежедневно с 10:00 до 19:00. Кассы закрываются на 30 минут раньше.',
      'Для владельцев карты гостя действует скидка до 50% на все аттракционы. Проверка баланса и пополнение — на cli25.gkpay.ru.',
    ],
  },
  {
    id: 'stage-two-results',
    slug: 'itogi-vtoroy-ocheredi',
    dateISO: '2026-12-01',
    dateLabel: '1 декабря 2026',
    tag: 'Благоустройство',
    title: 'Итоги II очереди реконструкции',
    excerpt: 'Танцплощадка, «Тайный сад» и новая система освещения.',
    image: '/images/news-stage2.jpg',
    paragraphs: [
      'Вторая очередь реконструкции завершена: в глубине парка открылись новая танцплощадка с перфорированными «Башнями-жёлудями» и камерный «Тайный сад».',
      'Вдоль аллей обновили освещение: тёплые линейные светильники подчёркивают дубовую вязь и терракотовую перголу.',
      'Всего в рамках двух очередей реконструировано более 6 гектаров парка. Отчёты о благоустройстве доступны в разделе «Документы».',
    ],
  },
  {
    id: 'vr-space-news',
    slug: 'virtualnaya-realnost-otkrytie',
    dateISO: '2026-11-28',
    dateLabel: '28 ноября 2026',
    tag: 'Новое пространство',
    title: '«Виртуальная реальность» — новое пространство для всей семьи',
    excerpt: 'VR-павильон открылся рядом с терракотовой перголой.',
    image: '/images/news-vr.jpg',
    paragraphs: [
      'В павильоне у перголы открылась VR-зона: шесть сценариев прогулок по парку — от исторической Пензы 1821 года до парка будущего.',
      'Сеансы каждые 20 минут, стоимость — 300 ₽. Детям до 6 лет — в сопровождении взрослых.',
    ],
  },
];

export const attractions: Attraction[] = [
  {
    id: 'ermak',
    slug: 'ermak',
    name: 'Аттракцион «Ермак»',
    category: 'Семейный',
    age: 'от 6 лет',
    height: 'рост от 1.2 м',
    price: 360,
    priceDiscount: 180,
    description: 'Большие качели-лодки с плавным размахом и видом на главную аллею.',
    image: '/images/attraction-ermak.jpg',
    accent: 'red',
    map: { x: 34.8, y: 31.1 },
  },
  {
    id: 'dragons',
    slug: 'dragons',
    name: '«Драконы»',
    category: 'Семейный',
    age: 'от 4 лет',
    height: 'до 10 лет со взрослым',
    price: 500,
    priceDiscount: 250,
    description: 'Круговая карусель с подъёмом: драконы летают над кронами.',
    image: '/images/attraction-dragons.jpg',
    accent: 'green',
    map: { x: 54.9, y: 55.3 },
  },
  {
    id: 'horses',
    slug: 'horses',
    name: '«Лошадки»',
    category: 'Детский',
    age: 'от 2 до 6 лет',
    height: 'рост до 1.2 м',
    price: 180,
    priceDiscount: 90,
    description: 'Классическая детская карусель с деревянными лошадками.',
    image: '/images/attraction-horses.jpg',
    accent: 'tan',
    map: { x: 83.2, y: 69.8 },
  },
  {
    id: 'bell',
    slug: 'bell',
    name: '«Колокольчик»',
    category: 'Детский',
    age: 'от 2 до 7 лет',
    height: 'сопровождение взрослым',
    price: 200,
    priceDiscount: 100,
    description: 'Мягкие кабинки-колокольчики с музыкой и медленным вращением.',
    image: '/images/attraction-bells.jpg',
    accent: 'green',
    map: { x: 22.5, y: 44.5 },
  },
  {
    id: 'wedding-carousel',
    slug: 'wedding-carousel',
    name: '«Свадебная карусель»',
    category: 'Семейный',
    age: 'от 3 лет',
    height: 'рост от 1 м',
    price: 360,
    priceDiscount: 180,
    description: 'Двухъярусная карусель ручной сборки: зеркала, латунь и тёплый свет.',
    image: '/images/attraction-featured.jpg',
    accent: 'red',
    map: { x: 14.7, y: 60.2 },
  },
  {
    id: 'ferris-wheel',
    slug: 'ferris-wheel',
    name: 'Колесо обозрения',
    category: 'Семейный',
    age: 'от 6 лет',
    height: 'рост от 1.2 м',
    price: 300,
    priceDiscount: 150,
    description: 'Самый высокий обзор парка: Пенза, Планетарий и дубовые аллеи.',
    image: '/images/hero-park.jpg',
    accent: 'green',
    map: { x: 71.3, y: 26.3 },
  },
];

export const mapPoints: MapPoint[] = [
  ...attractions.map((a) => ({
    id: a.id,
    title: a.name,
    kind: 'attraction' as const,
    note: `${a.price} / ${a.priceDiscount} ₽`,
    x: a.map.x,
    y: a.map.y,
  })),
  { id: 'entrance-main', title: 'Главный вход', kind: 'entrance', note: 'ул. Карла Маркса, 1', x: 6, y: 84 },
  { id: 'entrance-park', title: 'Вход со стороны парка', kind: 'entrance', note: 'Олимпийская аллея', x: 94, y: 88 },
  { id: 'wc-main', title: 'Туалет', kind: 'wc', note: 'у перголы', x: 88, y: 12 },
  { id: 'wc-deep', title: 'Туалет', kind: 'wc', note: 'II очередь', x: 42, y: 88 },
];

export const spaces: SpaceItem[] = [
  {
    id: 'kindergarten',
    label: 'Район Арбеково',
    route: '/ulyan/',
    title: 'Детский парк',
    description: 'Тихие аллеи, песочницы и маленькая сцена.',
    href: '/about#spaces',
    color: 'green',
    width: 100,
  },
  {
    id: 'family',
    label: 'Семейный отдых',
    route: '/family-park/',
    title: 'Парк Семейный',
    description: 'Аттракционы, кафе и большая поляна для пикников.',
    href: '/about#spaces',
    color: 'red',
    width: 92,
  },
  {
    id: 'alley',
    label: 'Прогулки и спорт',
    route: '/alleya/',
    title: 'Олимпийская аллея',
    description: 'Беговая дорожка, воркаут и велопрокат.',
    href: '/about#spaces',
    color: 'ink',
    width: 84,
  },
  {
    id: 'tourism',
    label: 'Маршруты Пензы',
    route: '/penzatourism/',
    title: 'Туристский центр',
    description: 'Экскурсии, аудиогид и карта городских маршрутов.',
    href: '/about#spaces',
    color: 'white',
    width: 76,
  },
];

export const visitorLinks = [
  { label: 'Режим работы парка, аттракционов и администрации', to: '/visitors#hours' },
  { label: 'Льготы: участники СВО и их семьи, многодетные семьи', to: '/visitors#benefits' },
  { label: 'Правила посещения пешеходной зоны и безопасность', to: '/visitors#rules' },
  { label: 'Доступная среда и клубные формирования', to: '/visitors#accessibility' },
];

export const footerColumns = [
  {
    title: 'Парк и посетителям',
    links: [
      { label: 'Афиша событий', to: '/events' },
      { label: 'Аттракционы и цены', to: '/attractions' },
      { label: 'Планировщик', to: '/attractions#planner' },
      { label: 'Карта гостя', to: '/guest-card' },
      { label: 'Карта парка', to: '/map' },
      { label: 'Правила', to: '/visitors#rules' },
      { label: 'Льготы', to: '/visitors#benefits' },
      { label: 'Доступная среда', to: '/visitors#accessibility' },
      { label: 'Галерея', to: '/about#gallery' },
    ],
  },
  {
    title: 'Об учреждении',
    links: [
      { label: 'Официальная информация', to: '/documents' },
      { label: 'Устав и приказы', to: '/documents#charter' },
      { label: 'Руководство', to: '/about#team' },
      { label: 'Структура', to: '/about#team' },
      { label: 'Антикоррупция', to: '/documents#antikor' },
      { label: 'СОУТ', to: '/documents#antikor' },
      { label: 'Вакансии', to: '/contacts' },
      { label: 'Наше НКО', to: '/documents' },
      { label: 'Оценка качества', to: '/contacts' },
    ],
  },
  {
    title: 'Пространства и госресурсы',
    links: [
      { label: 'Детский парк', to: '/about#spaces' },
      { label: 'Парк Семейный', to: '/about#spaces' },
      { label: 'Олимпийская аллея', to: '/about#spaces' },
      { label: 'ТИЦ', to: '/about#spaces' },
      { label: 'Минкульт РФ', to: 'https://culture.gov.ru' },
      { label: 'Госуслуги', to: 'https://gosuslugi.ru' },
      { label: 'ПРОКУЛЬТУРА.РФ', to: 'https://proculture.ru' },
    ],
  },
];

export const parkContacts = {
  address: 'г. Пенза, ул. Карла Маркса, 1',
  phone: '(8412) 688-688',
  phoneHref: 'tel:+78412688688',
  email: 'priemnaya_parka@mail.ru',
  hours: '10:00–19:00',
  founded: 1821,
};
