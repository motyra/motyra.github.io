export const categories = [
  { id: "laptops", name: "Laptops", nameUk: "Ноутбуки", description: "Power for work and play.", descriptionUk: "Потужність для роботи й розваг.", image: "assets/images/categories/laptops.svg", icon: "laptop" },
  { id: "graphics-cards", name: "Graphics Cards", nameUk: "Відеокарти", description: "The heart of a great build.", descriptionUk: "Основа чудової збірки.", image: "assets/images/categories/graphics-cards.svg", icon: "gpu" },
  { id: "smartphones", name: "Smartphones", nameUk: "Смартфони", description: "A little more of everything.", descriptionUk: "Трохи більше можливостей.", image: "assets/images/categories/smartphones.svg", icon: "phone" },
  { id: "processors", name: "Processors", nameUk: "Процесори", description: "More room to think ahead.", descriptionUk: "Запас потужності на майбутнє.", image: "assets/images/categories/processors.svg", icon: "cpu" },
  { id: "headphones", name: "Headphones", nameUk: "Навушники", description: "Find your own frequency.", descriptionUk: "Знайди своє звучання.", image: "assets/images/categories/headphones.svg", icon: "headphones" },
  { id: "monitors", name: "Monitors", nameUk: "Монітори", description: "A better view of your world.", descriptionUk: "Кращий погляд на світ.", image: "assets/images/categories/monitors.svg", icon: "monitor" },
  { id: "gaming-consoles", name: "Gaming Consoles", nameUk: "Ігрові консолі", description: "A seat in another world.", descriptionUk: "Квиток в інший світ.", image: "assets/images/categories/gaming-consoles.svg", icon: "console" },
  { id: "accessories", name: "Accessories", nameUk: "Аксесуари", description: "The little things, just right.", descriptionUk: "Дрібниці, що мають значення.", image: "assets/images/categories/accessories.svg", icon: "accessories" }
];

const deviceImages = Object.freeze({
  "lenovo-legion-pro-7i-gen-10": "https://p3-ofp.static.pub/fes/cms/2025/09/25/b128l0aps0l6vf2punaj102u7q5oqx247916.png?height=584&width=584",
  "apple-macbook-pro-14-m4-pro": "https://cdn.mafrservices.com/pim-content/UAE/media/product/2217143/1730909403/2217143_main.jpg",
  "apple-macbook-air-13-m4": "https://media.studio7thailand.com/180709/MacBook_Air_13-inch_M4_Non-AI_Mar25_Silver_PDP_Image_Position_1__TH-TH.png",
  "lenovo-legion-7i-gen-10": "https://i.allo.ua/media/catalog/product/cache/3/image/710x600/602f0fa2c1f0d1ba5e241f914e856ff9/import/8095668427028939.webp",
  "apple-macbook-pro-16-m4-max": "https://shop.mbsdirect.com/image/cache/catalog/20241106/mbp16-spaceblack-gallery1-2000x2000.jpg",
  "nvidia-geforce-rtx-5090": "https://www.phucanh.vn/media/news/0701_nvidia-ra-mat-dong-geforce-rtx-50-blackwell-rtx-5090-co-gia-1999-do-la-2.jpg",
  "nvidia-geforce-rtx-5080": "https://cdn.idealo.com/folder/Product/208373/3/208373364/s1_produktbild_max/nvidia-geforce-rtx-5080-founders-edition.jpg",
  "nvidia-geforce-rtx-5070-ti": "https://static.trackalacker.com/cdn-cgi/image/fit%3Dpad%2Cwidth%3D600%2Cheight%3D600%2Cquality%3D85%2Cformat%3Dauto/uploads/products/photo_item/photo/283890/nvidia-rtx-5070-ti.png",
  "amd-radeon-rx-9070-xt": "https://d16m81o8qlq4re.cloudfront.net/products/e/62/14620/gigabyte-amd-radeon-rx-9070-xt-gaming-oc-16gb-gv-r9070xtgaming-oc-16gd-rev-10-1.png",
  "amd-radeon-rx-7800-xt": "https://www.pcgameshardware.de/screenshots/1000x562/2023/09/AMD-Radeon-RX-7800-XT-RX-7700-XT-Test-Review-Benchmarks_Navi-32-6-pcgh1.jpg",
  "intel-core-ultra-9-285k": "https://www.bluechip.hu/Bluechip_Intel_Premium_Gaming_PC-i1579079.webp",
  "intel-core-i7-14700k": "https://ecommerce.datablitz.com.ph/cdn/shop/files/g5sa4g5sda4g_800x.jpg?v=1774252541",
  "amd-ryzen-9-9950x": "https://techwalker.co.in/uploads/product-imgs/pic/18128906451724160227.png",
  "amd-ryzen-7-9800x3d": "https://cdn.atacadoconnect.com/produtos/1147810/processador-amd-ryzen-7-9800x3d-socket-am5-8-core-16-threads-4-7ghz-e-5-2ghz-turbo-cache-104mb-1147810-77567.webp",
  "apple-iphone-17-pro": "https://media.ldlc.com/r1600/ld/products/00/06/27/52/LD0006275203.jpg",
  "apple-iphone-16": "https://cdn.mediamart.vn/images/product/apple-iphone-16-128gb-xanh-luu-ly_46213438.jpg",
  "samsung-galaxy-s25-ultra": "https://files.tecnoblog.net/wp-content/uploads/2025/01/galaxy-s25-ultra-titanio-prata-700x700.png",
  "samsung-galaxy-s25": "https://www.centar-tehnike.hr/upload/catalog/product/44022/download-5-_679224a7e5e8e.png",
  "sony-wh-1000xm6": "https://store.sony.com.tw/resource/file/product_files/WH-1000XM6/02_502da2219.jpg",
  "sony-wh-1000xm5": "https://cdn.uniquephoto.com/resources/uniquephoto/images/products/processed/SYCD3506.detail.a.png",
  "apple-airpods-pro-2": "https://maccenter.vn/Accessories/Airpods-Pro2-USBC.jpg",
  "bose-quietcomfort-ultra": "https://image.makewebeasy.net/makeweb/m_1920x0/6McyOwQuJ/DefaultData/Bose_QC_Ultra_Headphones2.png?v=202405291424",
  "lg-ultragear-32gs95ue": "https://www.lg.com/content/dam/channel/wcms/id/monitor/gaming-ultragear/32gs95ue/gallery/gallery/ultragear-32gs95ue-gallery-03-2010.jpg/jcr%3Acontent/renditions/thum-1600x1062.jpeg",
  "samsung-odyssey-oled-g8-34": "https://media.karousell.com/media/photos/products/2026/3/23/samsung_34_odyssey_oled_g8_g85_1774270195_63a57b3a_progressive.jpg",
  "asus-rog-swift-pg27aqdp": "https://www.atcmarket.cz/katalog/20886009928/photos/asus1.jpg",
  "dell-ultrasharp-u2723qe": "https://cdn1.technopark.ru/technopark/photos_resized/product/1000_1000/750313/1_750313.jpg?timestamp=2024-07-25_19-54-29",
  "sony-playstation-5-pro": "https://www.maxgaming.dk/bilder/artiklar/zoom/32225_1.jpg?m=1726735961",
  "sony-playstation-5-slim": "https://mallcdn.gjirafamall.tech/images/e0dcbc22-4e01-4930-a200-2869025f1411/e0dcbc22-4e01-4930-a200-2869025f1411.jpeg",
  "microsoft-xbox-series-x-2tb": "https://www.gamers-stop.com/cdn/shop/files/PhotoGrid-Plus_1733873490271_1024x.jpg?v=1733873764",
  "nintendo-switch-2": "https://www.8thavemobile.sg/cdn/shop/files/nintendo-switch-2.jpg?v=1770797658&width=1946",
  "apple-magic-keyboard-touch-id": "https://i.ebayimg.com/images/g/kFUAAOSworVnI0SU/s-l960.png",
  "logitech-g-pro-x-superlight-2": "https://www.maxgaming.fi/bilder/artiklar/28010.jpg?m=1692971556",
  "keychron-q1-pro": "https://m.media-amazon.com/images/S/aplus-media-library-service-media/6af5cf85-232e-4442-a824-5780619e5c65.__CR0%2C0%2C970%2C600_PT0_SX970_V1___.jpg",
  "elgato-stream-deck-plus": "https://geartechs.com/cdn/shop/files/elgato-stream-deck-plus-front-1.jpg?v=1765468777&width=4096"
});

// Demonstration catalog. Prices are illustrative and are not live market prices.
export const devices = [
  {
    id: "lenovo-legion-pro-7i-gen-10", brand: "Lenovo", name: "Legion Pro 7i Gen 10", model: "16IAX10H", category: "laptops",
    description: "A high-performance 16-inch gaming laptop designed for demanding games, creative work and long sessions at a desk.", descriptionUk: "Потужний 16-дюймовий ігровий ноутбук для вимогливих ігор, творчої роботи та тривалих сесій за столом.", image: deviceImages["lenovo-legion-pro-7i-gen-10"], price: 2799, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-18",
    keySpecs: ["Core Ultra 9", "GeForce RTX 5080", "32 GB RAM"], specifications: { processor: "Intel Core Ultra 9 275HX", graphics: "NVIDIA GeForce RTX 5080 Laptop GPU", ram: "32 GB DDR5", storage: "1 TB SSD", display: "16-inch OLED, 2560 × 1600", refreshRate: "240 Hz", battery: "99.9 Wh", connectivity: "Wi-Fi 7, Bluetooth 5.4, Thunderbolt 4", operatingSystem: "Windows 11" }
  },
  {
    id: "apple-macbook-pro-14-m4-pro", brand: "Apple", name: "MacBook Pro 14-inch", model: "M4 Pro · 2024", category: "laptops",
    description: "A compact pro notebook with a bright Liquid Retina XDR display and Apple silicon for demanding creative workflows.", descriptionUk: "Компактний професійний ноутбук із яскравим дисплеєм Liquid Retina XDR та Apple silicon для складних творчих завдань.", image: deviceImages["apple-macbook-pro-14-m4-pro"], price: 1999, releaseYear: 2024, featured: true, trending: true, addedAt: "2025-11-12",
    keySpecs: ["Apple M4 Pro", "24 GB unified memory", "14.2-inch XDR"], specifications: { processor: "Apple M4 Pro", graphics: "20-core GPU", ram: "24 GB unified memory", storage: "512 GB SSD", display: "14.2-inch Liquid Retina XDR, 3024 × 1964", refreshRate: "ProMotion up to 120 Hz", battery: "Up to 22 hours video playback", connectivity: "Wi-Fi 6E, Bluetooth 5.3, Thunderbolt 5", operatingSystem: "macOS" }
  },
  {
    id: "apple-macbook-air-13-m4", brand: "Apple", name: "MacBook Air 13-inch", model: "M4 · 2025", category: "laptops",
    description: "A thin, fanless everyday laptop with a Liquid Retina display, long battery life and a light aluminum design.", descriptionUk: "Тонкий повсякденний ноутбук без вентилятора з дисплеєм Liquid Retina, тривалою автономністю та легким алюмінієвим корпусом.", image: deviceImages["apple-macbook-air-13-m4"], price: 1099, releaseYear: 2025, featured: false, trending: true, addedAt: "2025-10-28",
    keySpecs: ["Apple M4", "16 GB unified memory", "13.6-inch Retina"], specifications: { processor: "Apple M4", graphics: "10-core GPU", ram: "16 GB unified memory", storage: "512 GB SSD", display: "13.6-inch Liquid Retina, 2560 × 1664", refreshRate: "60 Hz", battery: "Up to 18 hours video playback", connectivity: "Wi-Fi 6E, Bluetooth 5.3, Thunderbolt 4", operatingSystem: "macOS" }
  },
  {
    id: "lenovo-legion-7i-gen-10", brand: "Lenovo", name: "Legion 7i Gen 10", model: "16IAX10", category: "laptops",
    description: "A versatile gaming notebook balancing a high-refresh display and dedicated graphics in a clean, portable chassis.", descriptionUk: "Універсальний ігровий ноутбук, що поєднує дисплей із високою частотою оновлення та дискретну графіку в компактному корпусі.", image: deviceImages["lenovo-legion-7i-gen-10"], price: 1899, releaseYear: 2025, featured: false, trending: false, addedAt: "2025-09-22",
    keySpecs: ["Core Ultra 7", "GeForce RTX 5070", "16 GB RAM"], specifications: { processor: "Intel Core Ultra 7 255HX", graphics: "NVIDIA GeForce RTX 5070 Laptop GPU", ram: "16 GB DDR5", storage: "1 TB SSD", display: "16-inch OLED, 2560 × 1600", refreshRate: "240 Hz", battery: "84 Wh", connectivity: "Wi-Fi 7, Bluetooth 5.4, Thunderbolt 4", operatingSystem: "Windows 11" }
  },
  {
    id: "apple-macbook-pro-16-m4-max", brand: "Apple", name: "MacBook Pro 16-inch", model: "M4 Max · 2024", category: "laptops",
    description: "A large-screen creative workstation with Apple M4 Max, a high-contrast XDR display and extensive connectivity.", descriptionUk: "Велика творча робоча станція з Apple M4 Max, контрастним дисплеєм XDR і широкими можливостями підключення.", image: deviceImages["apple-macbook-pro-16-m4-max"], price: 3499, releaseYear: 2024, featured: false, trending: false, addedAt: "2025-08-14",
    keySpecs: ["Apple M4 Max", "36 GB unified memory", "16.2-inch XDR"], specifications: { processor: "Apple M4 Max", graphics: "32-core GPU", ram: "36 GB unified memory", storage: "1 TB SSD", display: "16.2-inch Liquid Retina XDR, 3456 × 2234", refreshRate: "ProMotion up to 120 Hz", battery: "Up to 21 hours video playback", connectivity: "Wi-Fi 6E, Bluetooth 5.3, Thunderbolt 5", operatingSystem: "macOS" }
  },
  {
    id: "nvidia-geforce-rtx-5090", brand: "NVIDIA", name: "GeForce RTX 5090", model: "Founders Edition", category: "graphics-cards",
    description: "An enthusiast-class graphics card built on the Blackwell architecture, with a large memory pool for demanding games and creative work.", descriptionUk: "Відеокарта для ентузіастів на архітектурі Blackwell із великим обсягом пам’яті для вимогливих ігор і творчої роботи.", image: deviceImages["nvidia-geforce-rtx-5090"], price: 1999, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-30",
    keySpecs: ["Blackwell", "32 GB GDDR7", "575 W TGP"], specifications: { architecture: "Blackwell", vram: "32 GB", memoryType: "GDDR7", memoryBus: "512-bit", interface: "PCIe 5.0 x16", powerConsumption: "575 W total graphics power", recommendedPsu: "1000 W", outputs: "3 × DisplayPort 2.1b, 1 × HDMI 2.1b" }
  },
  {
    id: "nvidia-geforce-rtx-5080", brand: "NVIDIA", name: "GeForce RTX 5080", model: "Founders Edition", category: "graphics-cards",
    description: "A high-end Blackwell graphics card for high-resolution gaming, rendering and AI-accelerated creative applications.", descriptionUk: "Потужна відеокарта Blackwell для ігор у високій роздільній здатності, рендерингу та творчих завдань із прискоренням ШІ.", image: deviceImages["nvidia-geforce-rtx-5080"], price: 999, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-27",
    keySpecs: ["Blackwell", "16 GB GDDR7", "360 W TGP"], specifications: { architecture: "Blackwell", vram: "16 GB", memoryType: "GDDR7", memoryBus: "256-bit", interface: "PCIe 5.0 x16", powerConsumption: "360 W total graphics power", recommendedPsu: "850 W", outputs: "3 × DisplayPort 2.1b, 1 × HDMI 2.1b" }
  },
  {
    id: "nvidia-geforce-rtx-5070-ti", brand: "NVIDIA", name: "GeForce RTX 5070 Ti", model: "Founders Edition", category: "graphics-cards",
    description: "A Blackwell graphics card pairing 16 GB of GDDR7 memory with support for modern rendering and display features.", descriptionUk: "Відеокарта Blackwell із 16 ГБ пам’яті GDDR7 та підтримкою сучасних можливостей рендерингу й дисплеїв.", image: deviceImages["nvidia-geforce-rtx-5070-ti"], price: 749, releaseYear: 2025, featured: false, trending: true, addedAt: "2025-11-08",
    keySpecs: ["Blackwell", "16 GB GDDR7", "300 W TGP"], specifications: { architecture: "Blackwell", vram: "16 GB", memoryType: "GDDR7", memoryBus: "256-bit", interface: "PCIe 5.0 x16", powerConsumption: "300 W total graphics power", recommendedPsu: "750 W", outputs: "3 × DisplayPort 2.1b, 1 × HDMI 2.1b" }
  },
  {
    id: "amd-radeon-rx-9070-xt", brand: "AMD", name: "Radeon RX 9070 XT", model: "RDNA 4", category: "graphics-cards",
    description: "A performance-focused RDNA 4 graphics card with 16 GB of memory for modern high-resolution gaming.", descriptionUk: "Продуктивна відеокарта RDNA 4 із 16 ГБ пам’яті для сучасних ігор у високій роздільній здатності.", image: deviceImages["amd-radeon-rx-9070-xt"], price: 599, releaseYear: 2025, featured: false, trending: true, addedAt: "2025-10-19",
    keySpecs: ["RDNA 4", "16 GB GDDR6", "304 W TBP"], specifications: { architecture: "RDNA 4", vram: "16 GB", memoryType: "GDDR6", memoryBus: "256-bit", interface: "PCIe 5.0 x16", powerConsumption: "304 W typical board power", recommendedPsu: "750 W", outputs: "3 × DisplayPort 2.1a, 1 × HDMI 2.1b" }
  },
  {
    id: "amd-radeon-rx-7800-xt", brand: "AMD", name: "Radeon RX 7800 XT", model: "RDNA 3", category: "graphics-cards",
    description: "A 1440p gaming graphics card with 16 GB of GDDR6 memory and a 256-bit memory interface.", descriptionUk: "Відеокарта для ігор у 1440p із 16 ГБ пам’яті GDDR6 та 256-бітною шиною пам’яті.", image: deviceImages["amd-radeon-rx-7800-xt"], price: 499, releaseYear: 2023, featured: false, trending: false, addedAt: "2025-07-14",
    keySpecs: ["RDNA 3", "16 GB GDDR6", "263 W TBP"], specifications: { architecture: "RDNA 3", vram: "16 GB", memoryType: "GDDR6", memoryBus: "256-bit", interface: "PCIe 4.0 x16", powerConsumption: "263 W typical board power", recommendedPsu: "700 W", outputs: "2 × DisplayPort 2.1, 2 × HDMI 2.1" }
  },
  {
    id: "intel-core-ultra-9-285k", brand: "Intel", name: "Core Ultra 9 285K", model: "Arrow Lake-S", category: "processors",
    description: "An unlocked desktop processor built for high-end gaming and demanding productivity workloads on the LGA 1851 platform.", descriptionUk: "Розблокований настільний процесор для високопродуктивних ігор і складних робочих задач на платформі LGA 1851.", image: deviceImages["intel-core-ultra-9-285k"], price: 589, releaseYear: 2024, featured: true, trending: false, addedAt: "2025-10-12",
    keySpecs: ["24 cores", "Up to 5.7 GHz", "125 W base power"], specifications: { architecture: "Arrow Lake-S", cores: "24 (8 P-cores + 16 E-cores)", threads: "24", baseFrequency: "3.7 GHz P-core / 3.2 GHz E-core", boostFrequency: "Up to 5.7 GHz", socket: "LGA 1851", tdp: "125 W processor base power", cache: "36 MB Intel Smart Cache", memorySupport: "DDR5" }
  },
  {
    id: "intel-core-i7-14700k", brand: "Intel", name: "Core i7-14700K", model: "Raptor Lake Refresh", category: "processors",
    description: "An unlocked hybrid desktop processor suited to gaming, streaming and multi-threaded creative work.", descriptionUk: "Розблокований гібридний настільний процесор для ігор, трансляцій і творчих задач із багатопотоковою обробкою.", image: deviceImages["intel-core-i7-14700k"], price: 389, releaseYear: 2023, featured: false, trending: false, addedAt: "2025-09-06",
    keySpecs: ["20 cores", "Up to 5.6 GHz", "125 W base power"], specifications: { architecture: "Raptor Lake Refresh", cores: "20 (8 P-cores + 12 E-cores)", threads: "28", baseFrequency: "3.4 GHz P-core / 2.5 GHz E-core", boostFrequency: "Up to 5.6 GHz", socket: "LGA 1700", tdp: "125 W processor base power", cache: "33 MB Intel Smart Cache", memorySupport: "DDR4 and DDR5" }
  },
  {
    id: "amd-ryzen-9-9950x", brand: "AMD", name: "Ryzen 9 9950X", model: "Zen 5", category: "processors",
    description: "A 16-core desktop processor for heavy creation, software builds and other parallel workloads.", descriptionUk: "16-ядерний настільний процесор для складної творчої роботи, збирання програм та інших паралельних задач.", image: deviceImages["amd-ryzen-9-9950x"], price: 649, releaseYear: 2024, featured: false, trending: true, addedAt: "2025-08-30",
    keySpecs: ["16 cores / 32 threads", "Up to 5.7 GHz", "170 W TDP"], specifications: { architecture: "Zen 5", cores: "16", threads: "32", baseFrequency: "4.3 GHz", boostFrequency: "Up to 5.7 GHz", socket: "AM5", tdp: "170 W", cache: "80 MB total cache", memorySupport: "DDR5" }
  },
  {
    id: "amd-ryzen-7-9800x3d", brand: "AMD", name: "Ryzen 7 9800X3D", model: "Zen 5 · 3D V-Cache", category: "processors",
    description: "An eight-core desktop processor featuring second-generation 3D V-Cache, designed with gaming performance in mind.", descriptionUk: "8-ядерний настільний процесор із кешем 3D V-Cache другого покоління, створений з акцентом на ігрову продуктивність.", image: deviceImages["amd-ryzen-7-9800x3d"], price: 479, releaseYear: 2024, featured: true, trending: true, addedAt: "2025-11-02",
    keySpecs: ["8 cores / 16 threads", "Up to 5.2 GHz", "120 W TDP"], specifications: { architecture: "Zen 5 with 2nd Gen 3D V-Cache", cores: "8", threads: "16", baseFrequency: "4.7 GHz", boostFrequency: "Up to 5.2 GHz", socket: "AM5", tdp: "120 W", cache: "96 MB L3 cache", memorySupport: "DDR5" }
  },
  {
    id: "apple-iphone-17-pro", brand: "Apple", name: "iPhone 17 Pro", model: "256 GB", category: "smartphones",
    description: "A compact pro smartphone with an always-on 120 Hz display, a triple 48 MP camera system and Apple silicon.", descriptionUk: "Компактний професійний смартфон із постійно активним дисплеєм 120 Гц, потрійною камерою 48 Мп та Apple silicon.", image: deviceImages["apple-iphone-17-pro"], price: 1099, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-26",
    keySpecs: ["A19 Pro", "6.3-inch OLED · 120 Hz", "48 MP triple camera"], specifications: { display: "6.3-inch Super Retina XDR OLED", refreshRate: "ProMotion up to 120 Hz", processor: "Apple A19 Pro", ram: "12 GB", storage: "256 GB", cameras: "48 MP main, 48 MP ultra wide, 48 MP telephoto", battery: "All-day battery life", operatingSystem: "iOS 26", connectivity: "5G, Wi-Fi 7, Bluetooth 6" }
  },
  {
    id: "apple-iphone-16", brand: "Apple", name: "iPhone 16", model: "128 GB", category: "smartphones",
    description: "A capable everyday iPhone with a bright OLED screen, a two-camera system and a customizable Action button.", descriptionUk: "Універсальний iPhone для щоденного користування з яскравим OLED-дисплеєм, подвійною камерою та кнопкою дії з налаштуванням.", image: deviceImages["apple-iphone-16"], price: 799, releaseYear: 2024, featured: false, trending: false, addedAt: "2025-09-29",
    keySpecs: ["A18", "6.1-inch OLED", "48 MP dual camera"], specifications: { display: "6.1-inch Super Retina XDR OLED", refreshRate: "60 Hz", processor: "Apple A18", ram: "8 GB", storage: "128 GB", cameras: "48 MP main, 12 MP ultra wide", battery: "Up to 22 hours video playback", operatingSystem: "iOS 18", connectivity: "5G, Wi-Fi 7, Bluetooth 5.3" }
  },
  {
    id: "samsung-galaxy-s25-ultra", brand: "Samsung", name: "Galaxy S25 Ultra", model: "256 GB", category: "smartphones",
    description: "A large-screen Android flagship with an integrated S Pen, high-resolution main camera and versatile zoom system.", descriptionUk: "Флагманський смартфон Android із великим екраном, вбудованим S Pen, основною камерою високої роздільної здатності та універсальним зумом.", image: deviceImages["samsung-galaxy-s25-ultra"], price: 1299, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-21",
    keySpecs: ["Snapdragon 8 Elite", "6.9-inch AMOLED · 120 Hz", "200 MP main camera"], specifications: { display: "6.9-inch Dynamic AMOLED 2X, QHD+", refreshRate: "Adaptive up to 120 Hz", processor: "Snapdragon 8 Elite for Galaxy", ram: "12 GB", storage: "256 GB", cameras: "200 MP main, 50 MP ultra wide, 50 MP 5× telephoto, 10 MP 3× telephoto", battery: "5,000 mAh", operatingSystem: "Android 15 with One UI", connectivity: "5G, Wi-Fi 7, Bluetooth 5.4" }
  },
  {
    id: "samsung-galaxy-s25", brand: "Samsung", name: "Galaxy S25", model: "256 GB", category: "smartphones",
    description: "A pocketable Galaxy flagship with a 120 Hz AMOLED display and a flexible three-camera setup.", descriptionUk: "Компактний флагман Galaxy з AMOLED-дисплеєм 120 Гц і універсальною системою з трьох камер.", image: deviceImages["samsung-galaxy-s25"], price: 859, releaseYear: 2025, featured: false, trending: false, addedAt: "2025-08-08",
    keySpecs: ["Snapdragon 8 Elite", "6.2-inch AMOLED · 120 Hz", "50 MP triple camera"], specifications: { display: "6.2-inch Dynamic AMOLED 2X, FHD+", refreshRate: "Adaptive up to 120 Hz", processor: "Snapdragon 8 Elite for Galaxy", ram: "12 GB", storage: "256 GB", cameras: "50 MP main, 12 MP ultra wide, 10 MP 3× telephoto", battery: "4,000 mAh", operatingSystem: "Android 15 with One UI", connectivity: "5G, Wi-Fi 7, Bluetooth 5.4" }
  },
  {
    id: "sony-wh-1000xm6", brand: "Sony", name: "WH-1000XM6", model: "Wireless Noise Cancelling", category: "headphones",
    description: "Over-ear wireless headphones with adaptive noise cancellation, comfortable folding design and detailed sound.", descriptionUk: "Бездротові накладні навушники з адаптивним шумозаглушенням, зручною складаною конструкцією та детальним звучанням.", image: deviceImages["sony-wh-1000xm6"], price: 449, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-24",
    keySpecs: ["Over-ear wireless", "Adaptive noise cancelling", "Up to 30 hours"], specifications: { type: "Over-ear, closed-back", connectivity: "Bluetooth 5.3, 3.5 mm audio", noiseCancellation: "Adaptive active noise cancelling", batteryLife: "Up to 30 hours with noise cancelling", audioFeatures: "360 Reality Audio, LDAC, multipoint", microphone: "Six-microphone call system", weight: "Approx. 254 g" }
  },
  {
    id: "sony-wh-1000xm5", brand: "Sony", name: "WH-1000XM5", model: "Wireless Noise Cancelling", category: "headphones",
    description: "Lightweight over-ear headphones with active noise cancellation and high-resolution wireless audio support.", descriptionUk: "Легкі накладні навушники з активним шумозаглушенням і підтримкою бездротового аудіо високої роздільної здатності.", image: deviceImages["sony-wh-1000xm5"], price: 349, releaseYear: 2022, featured: false, trending: false, addedAt: "2025-07-24",
    keySpecs: ["Over-ear wireless", "Active noise cancelling", "Up to 30 hours"], specifications: { type: "Over-ear, closed-back", connectivity: "Bluetooth 5.2, 3.5 mm audio", noiseCancellation: "Active noise cancelling", batteryLife: "Up to 30 hours with noise cancelling", audioFeatures: "LDAC, DSEE Extreme, multipoint", microphone: "Eight-microphone call system", weight: "Approx. 250 g" }
  },
  {
    id: "apple-airpods-pro-2", brand: "Apple", name: "AirPods Pro (2nd generation)", model: "USB-C", category: "headphones",
    description: "Compact in-ear headphones with active noise cancellation, adaptive listening modes and a pocket-sized charging case.", descriptionUk: "Компактні внутрішньоканальні навушники з активним шумозаглушенням, адаптивними режимами прослуховування та кишеньковим футляром.", image: deviceImages["apple-airpods-pro-2"], price: 249, releaseYear: 2023, featured: false, trending: true, addedAt: "2025-10-02",
    keySpecs: ["In-ear wireless", "Active noise cancellation", "Up to 6 hours"], specifications: { type: "In-ear, silicone tips", connectivity: "Bluetooth 5.3, USB-C charging case", noiseCancellation: "Active noise cancellation and Transparency mode", batteryLife: "Up to 6 hours per charge with noise control", audioFeatures: "Adaptive Audio, Personalized Spatial Audio", waterResistance: "IP54 earbuds and case", weight: "5.3 g per earbud" }
  },
  {
    id: "bose-quietcomfort-ultra", brand: "Bose", name: "QuietComfort Ultra Headphones", model: "2nd Gen", category: "headphones",
    description: "Comfort-focused over-ear headphones with adjustable noise cancellation and Bose Immersive Audio modes.", descriptionUk: "Комфортні накладні навушники з регульованим шумозаглушенням і режимами Bose Immersive Audio.", image: deviceImages["bose-quietcomfort-ultra"], price: 429, releaseYear: 2025, featured: false, trending: false, addedAt: "2025-10-30",
    keySpecs: ["Over-ear wireless", "CustomTune ANC", "Up to 30 hours"], specifications: { type: "Over-ear, closed-back", connectivity: "Bluetooth 5.4, USB-C audio, 2.5 mm audio", noiseCancellation: "Adjustable active noise cancelling", batteryLife: "Up to 30 hours (23 hours Immersive Audio)", audioFeatures: "Bose Immersive Audio, CustomTune", microphone: "Built-in microphone array", weight: "Approx. 264 g" }
  },
  {
    id: "lg-ultragear-32gs95ue", brand: "LG", name: "UltraGear OLED 32GS95UE", model: "Dual-Mode OLED", category: "monitors",
    description: "A 32-inch OLED gaming display with a dual-mode option for 4K high refresh or Full HD at an exceptionally high refresh rate.", descriptionUk: "32-дюймовий OLED-монітор для ігор із подвійним режимом: 4K із високою частотою оновлення або Full HD із надвисокою частотою.", image: deviceImages["lg-ultragear-32gs95ue"], price: 1299, releaseYear: 2024, featured: true, trending: true, addedAt: "2025-11-16",
    keySpecs: ["32-inch OLED", "4K · 240 Hz", "0.03 ms GtG"], specifications: { displaySize: "31.5 inches", resolution: "3840 × 2160 (UHD)", refreshRate: "240 Hz (4K) / 480 Hz (FHD dual mode)", panelType: "OLED", responseTime: "0.03 ms GtG", connectivity: "2 × HDMI 2.1, DisplayPort 1.4, USB 3.0" }
  },
  {
    id: "samsung-odyssey-oled-g8-34", brand: "Samsung", name: "Odyssey OLED G8 34-inch", model: "G85SB", category: "monitors",
    description: "An ultrawide curved QD-OLED monitor bringing deep contrast and a wide field of view to games and multitasking.", descriptionUk: "Надширокий вигнутий QD-OLED-монітор із глибоким контрастом і широким полем огляду для ігор та багатозадачності.", image: deviceImages["samsung-odyssey-oled-g8-34"], price: 999, releaseYear: 2023, featured: false, trending: true, addedAt: "2025-09-16",
    keySpecs: ["34-inch QD-OLED", "3440 × 1440", "175 Hz"], specifications: { displaySize: "34 inches", resolution: "3440 × 1440 (UWQHD)", refreshRate: "175 Hz", panelType: "QD-OLED, 1800R curve", responseTime: "0.03 ms GtG", connectivity: "Micro HDMI 2.1, Mini DisplayPort 1.4, USB-C" }
  },
  {
    id: "asus-rog-swift-pg27aqdp", brand: "ASUS", name: "ROG Swift OLED PG27AQDP", model: "WOLED", category: "monitors",
    description: "A 27-inch OLED gaming monitor pairing a QHD resolution with a very high native refresh rate.", descriptionUk: "27-дюймовий OLED-монітор для ігор із роздільною здатністю QHD та дуже високою власною частотою оновлення.", image: deviceImages["asus-rog-swift-pg27aqdp"], price: 999, releaseYear: 2024, featured: false, trending: false, addedAt: "2025-08-18",
    keySpecs: ["27-inch WOLED", "2560 × 1440", "480 Hz"], specifications: { displaySize: "26.5 inches", resolution: "2560 × 1440 (QHD)", refreshRate: "480 Hz", panelType: "WOLED", responseTime: "0.03 ms GtG", connectivity: "2 × HDMI 2.1, DisplayPort 1.4, USB 3.2" }
  },
  {
    id: "dell-ultrasharp-u2723qe", brand: "Dell", name: "UltraSharp 27 4K USB-C Hub Monitor", model: "U2723QE", category: "monitors",
    description: "A color-focused 4K IPS monitor with a USB-C hub for a neat, capable desk setup.", descriptionUk: "Монітор 4K IPS із точним передаванням кольорів і USB-C-хабом для зручного робочого місця.", image: deviceImages["dell-ultrasharp-u2723qe"], price: 579, releaseYear: 2022, featured: false, trending: false, addedAt: "2025-07-09",
    keySpecs: ["27-inch IPS Black", "4K UHD", "USB-C hub"], specifications: { displaySize: "27 inches", resolution: "3840 × 2160 (UHD)", refreshRate: "60 Hz", panelType: "IPS Black", responseTime: "5 ms (Fast mode)", connectivity: "USB-C 90 W, DisplayPort 1.4, HDMI 2.0, USB hub, Ethernet" }
  },
  {
    id: "sony-playstation-5-pro", brand: "Sony", name: "PlayStation 5 Pro", model: "2 TB", category: "gaming-consoles",
    description: "A more powerful PlayStation 5 with enhanced rendering features, a larger SSD and support for compatible game upgrades.", descriptionUk: "Потужніша PlayStation 5 із покращеним рендерингом, місткішим SSD і підтримкою оновлень сумісних ігор.", image: deviceImages["sony-playstation-5-pro"], price: 699, releaseYear: 2024, featured: true, trending: true, addedAt: "2025-11-28",
    keySpecs: ["2 TB SSD", "4K gaming", "PlayStation Network"], specifications: { processor: "AMD Zen 2, 8 cores", graphics: "AMD RDNA-based GPU with enhanced ray tracing", memory: "16 GB GDDR6 + 2 GB DDR5", storage: "2 TB custom NVMe SSD", resolution: "Up to 4K output", opticalDrive: "Disc drive sold separately", connectivity: "Wi-Fi 7, Bluetooth 5.1, Ethernet" }
  },
  {
    id: "sony-playstation-5-slim", brand: "Sony", name: "PlayStation 5 Slim", model: "Disc Edition", category: "gaming-consoles",
    description: "A slimmer PlayStation 5 console with a detachable disc drive and the same game library as the standard model.", descriptionUk: "Тонша консоль PlayStation 5 зі знімним дисководом і тією самою бібліотекою ігор, що й стандартна модель.", image: deviceImages["sony-playstation-5-slim"], price: 499, releaseYear: 2023, featured: false, trending: false, addedAt: "2025-08-01",
    keySpecs: ["1 TB SSD", "4K gaming", "Disc drive included"], specifications: { processor: "AMD Zen 2, 8 cores", graphics: "AMD RDNA 2-based GPU", memory: "16 GB GDDR6", storage: "1 TB custom NVMe SSD", resolution: "Up to 4K output", opticalDrive: "4K UHD Blu-ray disc drive", connectivity: "Wi-Fi 6, Bluetooth 5.1, Ethernet" }
  },
  {
    id: "microsoft-xbox-series-x-2tb", brand: "Microsoft", name: "Xbox Series X", model: "2 TB Galaxy Black", category: "gaming-consoles",
    description: "A high-performance Xbox console with a 2 TB SSD, disc drive and access to a broad backwards-compatible library.", descriptionUk: "Потужна консоль Xbox із SSD на 2 ТБ, дисководом і великою бібліотекою ігор зі зворотною сумісністю.", image: deviceImages["microsoft-xbox-series-x-2tb"], price: 599, releaseYear: 2024, featured: false, trending: false, addedAt: "2025-09-11",
    keySpecs: ["2 TB SSD", "4K gaming", "Disc drive included"], specifications: { processor: "AMD Zen 2, 8 cores", graphics: "AMD RDNA 2 GPU, 12 TFLOPS", memory: "16 GB GDDR6", storage: "2 TB custom NVMe SSD", resolution: "Up to 4K at 120 fps", opticalDrive: "4K UHD Blu-ray disc drive", connectivity: "Wi-Fi 5, Bluetooth, Ethernet" }
  },
  {
    id: "nintendo-switch-2", brand: "Nintendo", name: "Nintendo Switch 2", model: "256 GB", category: "gaming-consoles",
    description: "A next-generation hybrid console with a larger 1080p screen, magnetic controllers and a dock for TV play.", descriptionUk: "Гібридна консоль нового покоління зі збільшеним екраном 1080p, магнітними контролерами та док-станцією для телевізора.", image: deviceImages["nintendo-switch-2"], price: 449, releaseYear: 2025, featured: true, trending: true, addedAt: "2025-11-29",
    keySpecs: ["7.9-inch LCD · 120 Hz", "256 GB storage", "Handheld or TV"], specifications: { processor: "Custom NVIDIA processor", display: "7.9-inch LCD, 1920 × 1080", refreshRate: "Up to 120 Hz, VRR supported", memory: "12 GB LPDDR5X", storage: "256 GB UFS", battery: "2–6.5 hours (estimated)", connectivity: "Wi-Fi 6, Bluetooth, USB-C" }
  },
  {
    id: "apple-magic-keyboard-touch-id", brand: "Apple", name: "Magic Keyboard with Touch ID", model: "USB-C · US English", category: "accessories",
    description: "A wireless low-profile keyboard with Touch ID for compatible Apple silicon Macs and a rechargeable battery.", descriptionUk: "Бездротова низькопрофільна клавіатура з Touch ID для сумісних Mac на Apple silicon і вбудованим акумулятором.", image: deviceImages["apple-magic-keyboard-touch-id"], price: 149, releaseYear: 2024, featured: false, trending: false, addedAt: "2025-10-21",
    keySpecs: ["Wireless keyboard", "Touch ID", "USB-C charging"], specifications: { type: "Wireless keyboard", connectivity: "Bluetooth, USB-C charging", compatibility: "Mac with Apple silicon", batteryLife: "Rechargeable battery, up to about a month between charges", features: "Touch ID, low-profile scissor keys", layout: "US English" }
  },
  {
    id: "logitech-g-pro-x-superlight-2", brand: "Logitech G", name: "PRO X SUPERLIGHT 2", model: "Wireless Gaming Mouse", category: "accessories",
    description: "A lightweight wireless gaming mouse with an optical sensor and USB-C charging for a clean, responsive setup.", descriptionUk: "Легка бездротова ігрова миша з оптичним сенсором і заряджанням через USB-C для швидкого та зручного керування.", image: deviceImages["logitech-g-pro-x-superlight-2"], price: 159, releaseYear: 2023, featured: true, trending: false, addedAt: "2025-11-05",
    keySpecs: ["60 g", "HERO 2 sensor", "Up to 95 hours"], specifications: { type: "Wireless gaming mouse", connectivity: "LIGHTSPEED wireless, USB-C", sensor: "HERO 2 optical sensor", sensitivity: "Up to 32,000 DPI", batteryLife: "Up to 95 hours (manufacturer estimate)", weight: "60 g", buttons: "5 programmable buttons" }
  },
  {
    id: "keychron-q1-pro", brand: "Keychron", name: "Q1 Pro", model: "75% Wireless Mechanical Keyboard", category: "accessories",
    description: "A customizable aluminum mechanical keyboard with a compact 75% layout, hot-swappable switches and wireless support.", descriptionUk: "Механічна алюмінієва клавіатура з компактним форматом 75%, змінними перемикачами та бездротовим підключенням.", image: deviceImages["keychron-q1-pro"], price: 199, releaseYear: 2023, featured: false, trending: false, addedAt: "2025-07-31",
    keySpecs: ["75% layout", "Hot-swappable", "Bluetooth 5.1"], specifications: { type: "75% mechanical keyboard", connectivity: "Bluetooth 5.1, USB-C wired", compatibility: "macOS, Windows, Linux", batteryLife: "4,000 mAh rechargeable battery", features: "Hot-swappable, QMK/VIA support", materials: "CNC aluminum body", layout: "ANSI / ISO options" }
  },
  {
    id: "elgato-stream-deck-plus", brand: "Elgato", name: "Stream Deck +", model: "USB-C Control Surface", category: "accessories",
    description: "A desktop control surface combining customizable LCD keys, rotary dials and a touch strip for stream and workflow shortcuts.", descriptionUk: "Настільна панель керування з налаштовуваними LCD-клавішами, коліщатками та сенсорною смугою для швидкого керування трансляціями й робочими процесами.", image: deviceImages["elgato-stream-deck-plus"], price: 199, releaseYear: 2022, featured: false, trending: false, addedAt: "2025-09-02",
    keySpecs: ["8 LCD keys", "4 rotary dials", "Touch strip"], specifications: { type: "Desktop control surface", connectivity: "USB-C", compatibility: "Windows 10 or later, macOS 10.15 or later", controls: "8 customizable LCD keys, 4 rotary dials, touch strip", software: "Elgato Stream Deck app", dimensions: "Approx. 140 × 138 × 110 mm" }
  }
];

export const categoryById = (id) => categories.find((category) => category.id === id);
export const deviceById = (id) => devices.find((device) => device.id === id);
export const devicesInCategory = (id) => devices.filter((device) => device.category === id);
