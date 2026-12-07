import { getLanguage as getSavedLanguage, saveLanguage } from "./storage.js";

const ukrainian = {
  "Home": "Головна", "Explore": "Каталог", "Compare": "Порівняти", "Collection": "Колекція",
  "Search devices": "Пошук пристроїв", "Search all devices": "Пошук усіх пристроїв",
  "Search devices (⌘K)": "Пошук пристроїв (⌘K)", "Compare devices": "Порівняти пристрої",
  "Switch language to Ukrainian": "Перемкнути мову на українську", "Switch language to English": "Перемкнути мову на англійську",
  "Switch to dark mode": "Увімкнути темну тему", "Switch to light mode": "Увімкнути світлу тему", "Toggle dark mode": "Змінити тему",
  "Open navigation menu": "Відкрити меню навігації", "Close navigation menu": "Закрити меню навігації",
  "Main navigation": "Головна навігація", "TECHSPACE home": "TECHSPACE — на головну", "Search TECHSPACE": "Пошук у TECHSPACE",
  "Search devices, brands and categories…": "Пошук пристроїв, брендів і категорій…", "Close search": "Закрити пошук",
  "Search across the TECHSPACE catalog": "Пошук у каталозі TECHSPACE", "Esc to close": "Esc — закрити", "to close": "щоб закрити",
  "A clearer way to find your next favorite": "Зручний спосіб знайти свій наступний улюблений пристрій",
  "Your personal": "Твій особистий", "tech universe.": "технологічний всесвіт.",
  "Discover. Explore. Compare. Collect.": "Відкривай. Досліджуй. Порівнюй. Збирай.",
  "Everything about technology, organized in one place.": "Усе про технології — в одному місці.",
  "Explore devices": "Дослідити пристрої", "Discover more": "Дізнатися більше",
  "A personal library for the things you use and love": "Особиста бібліотека техніки, якою ти користуєшся та яку любиш",
  "Illustration of a laptop, phone and headphones in a clean studio composition": "Ноутбук, смартфон і навушники у мінімалістичній студійній композиції",
  "A laptop, smartphone and headphones arranged together": "Ноутбук, смартфон і навушники разом",
  "All your tech,": "Уся твоя техніка,", "one thoughtful space.": "в одному продуманому просторі.",
  "Scroll to featured devices": "Прокрутити до рекомендованих пристроїв", "SCROLL TO EXPLORE": "ПРОКРУТИ, ЩОБ ДОСЛІДИТИ",
  "Handpicked for you": "Обрано для тебе", "Featured devices": "Рекомендовані пристрої",
  "Explore the catalog": "Переглянути каталог", "Find your corner": "Знайди свою категорію",
  "Explore by category": "Досліджуй за категоріями", "From everyday essentials to enthusiast gear.": "Від щоденних потреб до техніки для ентузіастів.",
  "A few people are looking at": "Зараз обирають", "Trending now": "У тренді", "Browse devices": "Переглянути пристрої",
  "A better way to choose": "Кращий спосіб обрати", "Good decisions": "Вдалий вибір",
  "start with a side-by-side.": "починається з порівняння.",
  "Bring your shortlist together. Compare the details that matter, then save your pick to your personal collection.": "Збери обрані варіанти, порівняй важливе та додай свій вибір до особистої колекції.",
  "DEVICE COMPARISON": "ПОРІВНЯННЯ ПРИСТРОЇВ", "Fresh in the space": "Новинки в TECHSPACE",
  "Recently added": "Нещодавно додані", "See what’s new": "Подивитися новинки",
  "Your personal tech universe.": "Твій особистий технологічний всесвіт.",
  "Demo catalog · Prices are illustrative": "Демонстраційний каталог · Ціни наведено для прикладу",
  "Power for work and play.": "Потужність для роботи й розваг.", "The heart of a great build.": "Основа чудової збірки.",
  "A little more of everything.": "Трохи більше можливостей.", "More room to think ahead.": "Запас потужності на майбутнє.",
  "Find your own frequency.": "Знайди своє звучання.", "A better view of your world.": "Кращий погляд на світ.",
  "A seat in another world.": "Квиток в інший світ.", "The little things, just right.": "Дрібниці, що мають значення.",
  "devices": "пристроїв", "Device": "Пристрій", "Devices": "Пристрої", "Laptops": "Ноутбуки",
  "Graphics Cards": "Відеокарти", "Smartphones": "Смартфони", "Processors": "Процесори",
  "Headphones": "Навушники", "Monitors": "Монітори", "Gaming Consoles": "Ігрові консолі", "Accessories": "Аксесуари",
  "The catalog": "Каталог", "Device catalog": "Каталог пристроїв", "Find your next": "Знайди свій наступний", "favorite thing.": "улюблений пристрій.",
  "A considered collection of devices, built to help you explore the details and choose with confidence.": "Добірка пристроїв, яка допоможе розібратися в деталях і впевнено зробити вибір.",
  "Refine": "Фільтри", "Reset": "Скинути",
  "Name, brand or spec…": "Назва, бренд або характеристика…", "Category": "Категорія", "Brand": "Бренд",
  "Release year": "Рік випуску", "Maximum price": "Максимальна ціна", "Any": "Будь-яка",
  "All categories": "Усі категорії", "All brands": "Усі бренди", "Any year": "Будь-який рік",
  "Sort by": "Сортувати", "Featured": "Рекомендовані", "Name A–Z": "Назва А–Я", "Name Z–A": "Назва Я–А",
  "Price: low to high": "Ціна: від нижчої до вищої", "Price: high to low": "Ціна: від вищої до нижчої",
  "Newest first": "Спочатку нові", "Show more devices": "Показати більше пристроїв",
  "No devices match those filters": "За цими фільтрами пристроїв не знайдено",
  "Try adjusting your search or clearing one of the filters.": "Зміни запит або скинь один із фільтрів.", "Reset catalog": "Скинути фільтри",
  "Make the details clear": "Побач різницю в деталях", "Compare devices.": "Порівняй пристрої.",
  "Line up two to four devices and see what sets them apart.": "Порівняй від двох до чотирьох пристроїв і побач, чим вони відрізняються.",
  "Add a device": "Додати пристрій", "Search the catalog to build your comparison.": "Знайди пристрій у каталозі, щоб почати порівняння.",
  "Search devices to compare": "Знайти пристрої для порівняння", "Search name or brand…": "Назва або бренд…",
  "Clear comparison": "Очистити порівняння", "Start a comparison": "Почни порівняння",
  "Search for a device above, or add one from the catalog to see its specifications here.": "Знайди пристрій вище або додай його з каталогу, щоб побачити характеристики тут.",
  "Specification": "Характеристика", "Specifications": "Характеристики", "At a glance": "Коротко", "Model": "Модель", "demo": "демо",
  "Processor": "Процесор", "Graphics": "Графіка", "Memory": "Пам’ять", "Storage": "Накопичувач",
  "Refresh rate": "Частота оновлення", "Battery": "Акумулятор", "Operating system": "Операційна система",
  "Architecture": "Архітектура", "Video memory": "Відеопам’ять", "Memory type": "Тип пам’яті", "Memory bus": "Шина пам’яті",
  "Interface": "Інтерфейс", "Power": "Живлення", "Recommended PSU": "Рекомендований блок живлення", "Display outputs": "Відеовиходи",
  "Cores": "Ядра", "Threads": "Потоки", "Base frequency": "Базова частота", "Boost frequency": "Максимальна частота",
  "Socket": "Сокет", "TDP": "TDP", "Cache": "Кеш", "Memory support": "Підтримка пам’яті", "Cameras": "Камери",
  "Type": "Тип", "Noise cancellation": "Шумозаглушення", "Battery life": "Час роботи", "Audio features": "Аудіоможливості",
  "Microphone": "Мікрофон", "Weight": "Вага", "Water resistance": "Захист від води", "Display size": "Розмір дисплея",
  "Resolution": "Роздільна здатність", "Panel type": "Тип панелі", "Response time": "Час відгуку", "Optical drive": "Оптичний дисковод",
  "Sensor": "Сенсор", "Sensitivity": "Чутливість", "Buttons": "Кнопки", "Layout": "Розкладка", "Compatibility": "Сумісність",
  "Controls": "Елементи керування", "Software": "Програмне забезпечення", "Dimensions": "Розміри", "Materials": "Матеріали",
  "Performance & display": "Продуктивність і дисплей", "Graphics & power": "Графіка й живлення", "Core specifications": "Основні характеристики",
  "Display & camera": "Дисплей і камера", "Listening experience": "Звучання", "Panel & connectivity": "Панель і підключення",
  "Hardware & features": "Обладнання й можливості", "Features & compatibility": "Можливості й сумісність",
  "Demo price": "Ціна для прикладу", "Performance": "Продуктивність",
  "Memory & storage": "Пам’ять і накопичувач", "Display": "Дисплей", "Power & battery": "Живлення й акумулятор",
  "Connectivity": "Підключення", "Platform & compatibility": "Платформа й сумісність", "Features": "Можливості",
  "Comparison is full. Remove a device to add another.": "У порівнянні вже 4 пристрої. Видали один, щоб додати інший.",
  "No matching devices found.": "Відповідних пристроїв не знайдено.", "No devices found. Try a different name, brand or category.": "Пристроїв не знайдено. Спробуй іншу назву, бренд або категорію.",
  "Yours, all in one place": "Твоє, в одному місці", "Your collection.": "Твоя колекція.",
  "A personal library for your devices, ideas and maybe-next purchases.": "Особиста бібліотека пристроїв, ідей і майбутніх покупок.",
  "devices saved": "збережено пристроїв", "My collection": "Моя колекція", "Favorites": "Обране", "Wishlist": "Список бажань",
  "Collection views": "Розділи колекції", "Search saved devices": "Пошук збережених пристроїв",
  "Search your library…": "Пошук у бібліотеці…", "Filter saved devices by category": "Фільтр збережених пристроїв за категорією",
  "Try a different search or category.": "Спробуй інший запит або категорію.",
  "No favorites yet": "Обраного поки немає", "Tap the heart on a device to keep it close.": "Натисни сердечко на пристрої, щоб зберегти його тут.",
  "Your wishlist is clear": "Список бажань поки порожній", "Save the devices you’re still thinking about.": "Додавай пристрої, які ще обмірковуєш.",
  "Your library starts here": "Твоя бібліотека починається тут", "Save devices you own, use or simply want to remember.": "Зберігай пристрої, якими користуєшся або хочеш запам’ятати.",
  "Your personal note": "Твоя нотатка", "A thought about {name}": "Нотатка про {name}",
  "Keep a reminder, setup detail or something you want to remember.": "Збережи нагадування, деталь налаштування або будь-яку важливу думку.",
  "Write a note…": "Напиши нотатку…", "Cancel": "Скасувати", "Save note": "Зберегти нотатку", "Edit note": "Редагувати нотатку", "Add a note": "Додати нотатку", "Note": "Нотатка",
  "The details": "Докладніше", "Technical specifications": "Технічні характеристики", "Keep exploring": "Досліджуй далі",
  "Related devices": "Схожі пристрої", "More {category}": "Більше: {category}", "Breadcrumb": "Навігаційний ланцюжок",
  "Scrollable device comparison table": "Таблиця порівняння пристроїв із горизонтальним прокручуванням",
  "{name} removed from comparison.": "{name} прибрано з порівняння.", "All devices": "Усі пристрої",
  "Released {year}": "Рік випуску: {year}", "illustrative demo price": "орієнтовна ціна для прикладу",
  "Price unavailable": "Ціну не вказано", "demo price": "ціна для прикладу", "Details": "Деталі", "Nothing here yet": "Тут поки порожньо",
  "Try another search or explore the catalog.": "Спробуй інший запит або переглянь каталог.",
  "Saved · Remove": "Збережено · Видалити", "＋ Collection": "＋ До колекції", "Add to collection": "Додати до колекції",
  "Add to compare": "Додати до порівняння", "Favorite": "В обране", "Favorited": "В обраному", "Wishlisted": "У списку бажань",
  "Add favorite": "Додати в обране", "Remove favorite": "Прибрати з обраного", "Add to wishlist": "До списку бажань", "Remove from wishlist": "Прибрати зі списку бажань",
  "Remove {name} from favorites": "Прибрати {name} з обраного", "Add {name} to favorites": "Додати {name} в обране",
  "Remove {name} from wishlist": "Прибрати {name} зі списку бажань", "Add {name} to wishlist": "Додати {name} до списку бажань",
  "Compare {name}": "Порівняти {name}", "Remove {name} from comparison": "Прибрати {name} з порівняння",
  "{name} product illustration": "Зображення пристрою: {name}",
  "{name} added to your collection.": "{name} додано до колекції.", "{name} is already in your collection.": "{name} вже є в колекції.",
  "{name} removed from your collection.": "{name} видалено з колекції.", "{name} added to favorites.": "{name} додано в обране.",
  "{name} removed from favorites.": "{name} прибрано з обраного.", "{name} added to your wishlist.": "{name} додано до списку бажань.",
  "{name} removed from your wishlist.": "{name} прибрано зі списку бажань.", "{name} added to comparison.": "{name} додано до порівняння.",
  "{name} is already in comparison.": "{name} вже є в порівнянні.", "A comparison can include up to four devices.": "У порівнянні може бути до чотирьох пристроїв.",
  "Your note was saved.": "Нотатку збережено.", "Comparison cleared.": "Порівняння очищено.", "That device is already in this comparison.": "Цей пристрій уже є в порівнянні.",
  "Start with a clean slate?": "Почати з чистого аркуша?", "Remove all devices from this comparison?": "Прибрати всі пристрої з цього порівняння?",
  "Keep devices": "Залишити пристрої", "Your browser couldn’t save that change.": "Не вдалося зберегти цю зміну у браузері.",
  "We couldn’t find that device": "Не вдалося знайти цей пристрій", "The link may be out of date, or the device may have moved. Explore the catalog to find something else.": "Посилання застаріло або пристрій більше недоступний. Переглянь каталог, щоб знайти щось інше.",
  "Device not found — TECHSPACE": "Пристрій не знайдено — TECHSPACE", "Device Details — TECHSPACE": "Деталі пристрою — TECHSPACE",
  "Explore Devices — TECHSPACE": "Каталог пристроїв — TECHSPACE", "Compare Devices — TECHSPACE": "Порівняння пристроїв — TECHSPACE",
  "My Collection — TECHSPACE": "Моя колекція — TECHSPACE", "TECHSPACE — Your Personal Tech Universe": "TECHSPACE — Твій особистий технологічний всесвіт",
  "Discover, compare and organize the technology you love. Your personal tech universe starts here.": "Відкривай, порівнюй і впорядковуй улюблені технології. Твій особистий технологічний всесвіт починається тут.",
  "Explore laptops, phones, graphics cards, audio and more in the TECHSPACE catalog.": "Ноутбуки, смартфони, відеокарти, аудіо та інші пристрої в каталозі TECHSPACE.",
  "Compare the specifications that matter and find the right technology for you.": "Порівнюй важливі характеристики та знаходь техніку для себе.",
  "Your personal technology library. Save devices, favorites, wish-list picks and notes in one place.": "Твоя особиста бібліотека техніки. Зберігай пристрої, обране, список бажань і нотатки в одному місці.",
  "Explore detailed specifications and related devices in TECHSPACE.": "Переглядай докладні характеристики та схожі пристрої у TECHSPACE."
};

let language = getSavedLanguage();
const originalText = new WeakMap();
const originalAttributes = new WeakMap();

export const getLanguage = () => language;

export function t(key, values = {}) {
  let message = language === "uk" ? (ukrainian[key] || key) : key;
  return message.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? `{${name}}`));
}

export function categoryName(category) {
  return category ? (language === "uk" ? (category.nameUk || t(category.name)) : category.name) : t("Device");
}

export function categoryDescription(category) {
  return category ? (language === "uk" ? (category.descriptionUk || t(category.description)) : category.description) : "";
}

export function deviceDescription(device) {
  return language === "uk" ? (device.descriptionUk || device.description) : device.description;
}

function localizedText(source) {
  const trimmed = source.trim();
  if (!trimmed) return source;
  const start = source.indexOf(trimmed);
  const end = start + trimmed.length;
  return `${source.slice(0, start)}${t(trimmed)}${source.slice(end)}`;
}

export function translateDocument() {
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim() || node.parentElement?.closest("script, style, noscript, [data-no-translate]")) continue;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    const translated = language === "uk" ? localizedText(source) : source;
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }

  const attributes = ["placeholder", "aria-label", "aria-description", "title", "alt", "content"];
  document.querySelectorAll("*").forEach((element) => {
    let originals = originalAttributes.get(element);
    if (!originals) { originals = new Map(); originalAttributes.set(element, originals); }
    attributes.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      if (!originals.has(attribute)) originals.set(attribute, element.getAttribute(attribute));
      const source = originals.get(attribute);
      const translated = language === "uk" ? t(source) : source;
      if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
    });
  });
}

function updateLanguageButton() {
  const button = document.querySelector("[data-language-toggle]");
  if (!button) return;
  const nextLanguage = language === "en" ? "uk" : "en";
  button.textContent = nextLanguage === "uk" ? "УКР" : "EN";
  const label = nextLanguage === "uk" ? t("Switch language to Ukrainian") : t("Switch language to English");
  button.setAttribute("aria-label", label);
  button.title = label;
}

export function setupLanguage() {
  translateDocument();
  updateLanguageButton();
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-language-toggle]")) return;
    language = language === "en" ? "uk" : "en";
    const saved = saveLanguage(language);
    translateDocument();
    updateLanguageButton();
    window.dispatchEvent(new CustomEvent("techspace:language", { detail: { language } }));
    if (!saved) window.dispatchEvent(new Event("techspace:storage"));
  });
  window.addEventListener("techspace:storage", () => {
    if (language === "uk") queueMicrotask(translateDocument);
  });
}

export function deviceCount(count) {
  if (language !== "uk") return `${count} ${count === 1 ? "device" : "devices"}`;
  const lastTwo = count % 100;
  const last = count % 10;
  const noun = last === 1 && lastTwo !== 11 ? "пристрій" : (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? "пристрої" : "пристроїв");
  return `${count} ${noun}`;
}

export function comparisonCount(count) {
  return language === "uk" ? `${count} з 4 пристроїв вибрано` : `${count} of 4 devices selected`;
}
