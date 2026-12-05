// Trip data and translations. Edit text here; app.js only renders it.
window.TRIP = {
  levels: [
    { id: 1, key: "starter", emoji: "", name: { en: "Pink Latte", ru: "Розовый латте", uz: "Pushti latte" },
      sub: { en: "Starter · 12 places a day, the must-sees", ru: "Старт · 12 мест в день, самое главное", uz: "Boshlangʻich · kuniga 12 joy, eng muhimlari" } },
    { id: 2, key: "medium", name: { en: "Rosé Explorer", ru: "Розе-путешественница", uz: "Rosé sayohatchi" },
      sub: { en: "Medium · 16 places a day with breaks", ru: "Средний · 16 мест в день с перерывами", uz: "Oʻrta · kuniga 16 joy, tanaffuslar bilan" } },
    { id: 3, key: "pro", name: { en: "Diamond Diva", ru: "Бриллиантовая дива", uz: "Olmos malika" },
      sub: { en: "Professional · 22 places a day, morning to night", ru: "Профи · 22 места в день, с утра до ночи", uz: "Professional · kuniga 22 joy, ertalabdan kechgacha" } }
  ],

  days: [
    { d: 6, short: { en: "Sun 6", ru: "Вс 6", uz: "Yak 6" },
      title: { en: "Sunday · The centre", ru: "Воскресенье · Центр", uz: "Yakshanba · Markaz" },
      sub: { en: "Walk in from the hotel through quiet gardens to the Duomo, then Brera and the canals at night. The canal area is easy to get back from.",
             ru: "От отеля через тихие сады к Дуомо, потом Брера и каналы вечером. От каналов легко вернуться в отель.",
             uz: "Mehmonxonadan tinch bogʻlar orqali Duomoga, keyin Brera va kechqurun kanallar. Kanallardan mehmonxonaga qaytish oson." } },
    { d: 7, short: { en: "Mon 7", ru: "Пн 7", uz: "Du 7" },
      title: { en: "Monday · Sant'Ambrogio", ru: "Понедельник · Сант-Амброджо", uz: "Dushanba · Sant-Ambrojo" },
      sub: { en: "Milan's own holiday. Breakfast at Bar Luce near the hotel, then the Oh Bej! Oh Bej! fair. Back home by S-train from Garibaldi to Porta Vittoria.",
             ru: "Праздник Милана. Завтрак в Bar Luce рядом с отелем, потом ярмарка Oh Bej! Oh Bej!. Обратно электричкой S от Garibaldi до Porta Vittoria.",
             uz: "Milan bayrami. Mehmonxona yonidagi Bar Luce'da nonushta, keyin Oh Bej! Oh Bej! yarmarkasi. Qaytishda Garibaldi'dan Porta Vittoria'gacha S-poyezd." } },
    { d: 8, short: { en: "Tue 8", ru: "Вт 8", uz: "Se 8" },
      title: { en: "Tuesday · Departure", ru: "Вторник · Отъезд", uz: "Seshanba · Ketish" },
      sub: { en: "National holiday. The day ends near the hotel. Linate is the closest airport; Diamond Diva fits only an evening flight.",
             ru: "Национальный праздник. День заканчивается у отеля. Ближе всего аэропорт Линате; «Бриллиантовая дива» только для вечернего рейса.",
             uz: "Milliy bayram. Kun mehmonxona yonida tugaydi. Eng yaqin aeroport Linate; «Olmos malika» faqat kechki parvozga mos." } }
  ],

  airports: [
    { id: "MXP", q: "Milano Malpensa Airport", how: { en: "From the hotel: S-train from Porta Vittoria to Garibaldi, then Malpensa Express. About 1 h 15 min in total.", ru: "От отеля: электричка S от Porta Vittoria до Garibaldi, потом Malpensa Express. Всего около 1 ч 15 мин.", uz: "Mehmonxonadan: Porta Vittoria'dan Garibaldi'gacha S-poyezd, keyin Malpensa Express. Jami taxminan 1 soat 15 daqiqa." } },
    { id: "LIN", q: "Milano Linate Airport", how: { en: "Closest to your hotel: metro M4 from Dateo or Tricolore straight to Linate, about 15 min on the train.", ru: "Ближе всего к отелю: метро M4 от Dateo или Tricolore прямо до Линате, около 15 мин в пути.", uz: "Mehmonxonaga eng yaqin: Dateo yoki Tricolore'dan M4 metro toʻgʻri Linate'gacha, yoʻlda taxminan 15 daqiqa." } },
    { id: "BGY", q: "Aeroporto di Bergamo Orio al Serio", how: { en: "Get to Milano Centrale (S-train to Porta Venezia, then metro), then the airport bus, about 1 hour.", ru: "Доберитесь до Milano Centrale (электричка S до Porta Venezia, потом метро), затем автобус в аэропорт, около 1 часа.", uz: "Milano Centrale'ga boring (Porta Venezia'gacha S-poyezd, keyin metro), soʻng aeroport avtobusi, taxminan 1 soat." } }
  ],

  checklist: {
    en: ["Book Duomo rooftop tickets", "Check Last Supper tickets", "Save the hotel address", "Passports and visa papers in one bag", "Bank card works contactless for the metro", "Warm coat, scarf, waterproof shoes", "Power bank and EU plug adapter", "Flight time and airport for the 8th", "Offline Google Map of Milan"],
    ru: ["Забронировать крышу Дуомо", "Проверить билеты на «Тайную вечерю»", "Сохранить адрес отеля", "Паспорта и визы в одной сумке", "Карта работает бесконтактно в метро", "Тёплое пальто, шарф, непромокаемая обувь", "Пауэрбанк и европейский переходник", "Время вылета и аэропорт 8-го", "Офлайн-карта Милана в Google Maps"],
    uz: ["Duomo tomiga chipta band qilish", "«Soʻnggi kechlik» chiptalarini tekshirish", "Mehmonxona manzilini saqlash", "Pasport va viza hujjatlari bitta sumkada", "Bank kartasi metroda kontaktsiz ishlaydi", "Issiq palto, sharf, suv oʻtkazmaydigan poyabzal", "Powerbank va Yevropa vilkasi adapteri", "8-sanadagi parvoz vaqti va aeroport", "Milanning oflayn Google xaritasi"]
  }
};

window.I18N = {
  en: {
    photoBy: "Photo", baseT: "Your base", baseL: ["Porta Vittoria station is about 10 minutes' walk. S-trains from there go straight to Porta Venezia, Repubblica and Garibaldi.", "Metro M4 at Dateo or Tricolore is about 20 minutes' walk. It goes to San Babila, Sant'Ambrogio and Linate airport.", "Every stop's first direction starts from the hotel, and each day ends with a route back."], backHotel: "Back to the hotel", hotelNeeded: "Type your hotel address above to see directions.", times: "Times are a guide, with about 10 minutes to move between stops.", brand: "Milano Girls", hero: "Milan, 6–8 December", heroSub: "Two full days and a departure morning for three girls. Pick your level, your language and go.",
    level: "Trip level", hotel: "Your hotel or address", hotelPh: "e.g. Via Torino 10 (empty = your location)", airport: "Flying from",
    photos: "Photos · Google Maps", apple: "Apple Maps", getHere: "Get here", fromPrev: "from", fromHotel: "from your hotel", fromMe: "from where you are",
    walk: "Walk", transit: "Metro / tram", walkA: "Walk · Apple", transitA: "Transit · Apple", visited: "Been here", stopsDone: "stops done",
    checkTitle: "Before you go", splitTitle: "Split the costs", what: "What", paid: "paid", add: "Add", none: "No costs yet. Add the first one above.",
    total: "Total", each: "each", even: "All even.", girl: "Girl",
    infoTitle: "Good to know",
    move: "Getting around", moveL: ["Metro, trams and buses take a contactless bank card or phone. Each of you taps your own card.", "The centre is small. The Duomo to the Castello is about a 15-minute walk."],
    safe: "Weather and safety", safeL: ["Early December is usually around 8°C in the day and near 2°C at night, often grey. Warm coat and good shoes.", "Keep bags zipped and in front near the Duomo, the Galleria and on the metro.", "Emergency number in Italy: 112."],
    note: "A suggested plan for these dates. Holiday hours on the 7th and 8th can change, so tap a stop to check before you go.",
    tags: { book: "Book ahead", h2: "1.5–2 h", h1: "1–1.5 h", m30: "30 min", m45: "45 min", free: "Free", budget: "Budget", check: "Check hours", photo: "Photos", evening: "Evening", feast: "Feast day", lunch: "Lunch", food: "Street food", quick: "Quick", gifts: "Gifts", plan: "Leave early", shop: "Shopping" },
    leave: "3 h before flight"
  },
  ru: {
    photoBy: "Фото", baseT: "Ваша база", baseL: ["Станция Porta Vittoria примерно в 10 минутах пешком. Электрички S идут прямо до Porta Venezia, Repubblica и Garibaldi.", "Метро M4 на Dateo или Tricolore примерно в 20 минутах пешком. Идёт до San Babila, Sant'Ambrogio и аэропорта Линате.", "Маршрут к первому месту дня начинается от отеля, а в конце дня есть путь обратно."], backHotel: "Обратно в отель", hotelNeeded: "Введите адрес отеля выше, чтобы увидеть маршрут.", times: "Время примерное, около 10 минут на переход между местами.", brand: "Milano Girls", hero: "Милан, 6–8 декабря", heroSub: "Два полных дня и утро отъезда для трёх девушек. Выберите уровень, язык и вперёд.",
    level: "Уровень поездки", hotel: "Ваш отель или адрес", hotelPh: "напр. Via Torino 10 (пусто = ваше местоположение)", airport: "Вылет из",
    photos: "Фото · Google Maps", apple: "Apple Maps", getHere: "Как добраться", fromPrev: "от", fromHotel: "от отеля", fromMe: "от вашего места",
    walk: "Пешком", transit: "Метро / трамвай", walkA: "Пешком · Apple", transitA: "Транспорт · Apple", visited: "Была здесь", stopsDone: "мест пройдено",
    checkTitle: "Перед поездкой", splitTitle: "Делим расходы", what: "Что", paid: "платила", add: "Добавить", none: "Расходов пока нет. Добавьте первый выше.",
    total: "Итого", each: "с каждой", even: "Всё ровно.", girl: "Девушка",
    infoTitle: "Полезно знать",
    move: "Транспорт", moveL: ["В метро, трамваях и автобусах можно платить бесконтактной картой или телефоном. Каждая прикладывает свою карту.", "Центр небольшой. От Дуомо до замка Сфорца около 15 минут пешком."],
    safe: "Погода и безопасность", safeL: ["В начале декабря днём обычно около 8°C, ночью около 2°C, часто пасмурно. Тёплое пальто и удобная обувь.", "Держите сумки закрытыми и перед собой у Дуомо, в Галерее и в метро.", "Экстренный номер в Италии: 112."],
    note: "Это предлагаемый план на эти даты. В праздники 7 и 8 декабря часы работы могут меняться, проверяйте перед выходом.",
    tags: { book: "Бронь заранее", h2: "1,5–2 ч", h1: "1–1,5 ч", m30: "30 мин", m45: "45 мин", free: "Бесплатно", budget: "Недорого", check: "Проверить часы", photo: "Фото", evening: "Вечер", feast: "Праздник", lunch: "Обед", food: "Стритфуд", quick: "Быстро", gifts: "Подарки", plan: "Выехать заранее", shop: "Шопинг" },
    leave: "за 3 ч до вылета"
  },
  uz: {
    photoBy: "Surat", baseT: "Sizning bazangiz", baseL: ["Porta Vittoria bekati piyoda taxminan 10 daqiqa. U yerdan S-poyezdlar toʻgʻri Porta Venezia, Repubblica va Garibaldi'ga boradi.", "Dateo yoki Tricolore'dagi M4 metro piyoda taxminan 20 daqiqa. San Babila, Sant'Ambrogio va Linate aeroportiga boradi.", "Kunning birinchi joyiga yoʻl mehmonxonadan boshlanadi, kun oxirida qaytish yoʻli bor."], backHotel: "Mehmonxonaga qaytish", hotelNeeded: "Yoʻnalishni koʻrish uchun mehmonxona manzilini yuqorida kiriting.", times: "Vaqtlar taxminiy, joylar orasida yurishga 10 daqiqacha.", brand: "Milano Girls", hero: "Milan, 6–8 dekabr", heroSub: "Uch qiz uchun ikki toʻliq kun va ketish tongi. Darajani, tilni tanlang va yoʻlga.",
    level: "Sayohat darajasi", hotel: "Mehmonxona yoki manzilingiz", hotelPh: "masalan, Via Torino 10 (boʻsh = joylashuvingiz)", airport: "Uchish joyi",
    photos: "Suratlar · Google Maps", apple: "Apple Maps", getHere: "Bu yerga borish", fromPrev: "dan:", fromHotel: "mehmonxonadan", fromMe: "turgan joyingizdan",
    walk: "Piyoda", transit: "Metro / tramvay", walkA: "Piyoda · Apple", transitA: "Transport · Apple", visited: "Borildi", stopsDone: "joy koʻrildi",
    checkTitle: "Yoʻlga chiqishdan oldin", splitTitle: "Xarajatlarni boʻlish", what: "Nima", paid: "toʻladi", add: "Qoʻshish", none: "Hali xarajat yoʻq. Birinchisini yuqorida qoʻshing.",
    total: "Jami", each: "har biriga", even: "Hammasi teng.", girl: "Qiz",
    infoTitle: "Bilish foydali",
    move: "Transport", moveL: ["Metro, tramvay va avtobusda kontaktsiz bank kartasi yoki telefon bilan toʻlash mumkin. Har biringiz oʻz kartangizni tuting.", "Markaz kichik. Duomodan Sforza qalʼasigacha piyoda taxminan 15 daqiqa."],
    safe: "Ob-havo va xavfsizlik", safeL: ["Dekabr boshida kunduzi odatda 8°C atrofida, kechasi 2°C ga yaqin, koʻpincha bulutli. Issiq palto va qulay poyabzal.", "Duomo, Galereya va metroda sumkani yopiq va oldingizda tuting.", "Italiyada favqulodda raqam: 112."],
    note: "Bu sanalar uchun taklif qilingan reja. 7 va 8 dekabr bayram kunlari ish vaqti oʻzgarishi mumkin, chiqishdan oldin tekshiring.",
    tags: { book: "Oldindan band qiling", h2: "1,5–2 soat", h1: "1–1,5 soat", m30: "30 daqiqa", m45: "45 daqiqa", free: "Bepul", budget: "Arzon", check: "Vaqtni tekshiring", photo: "Suratlar", evening: "Kechqurun", feast: "Bayram", lunch: "Tushlik", food: "Koʻcha taomlari", quick: "Tez", gifts: "Sovgʻalar", plan: "Erta chiqing", shop: "Xarid" },
    leave: "parvozdan 3 soat oldin"
  }
};
