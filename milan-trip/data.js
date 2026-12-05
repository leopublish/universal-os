// Trip data and translations. Edit text here; app.js only renders it.
window.TRIP = {
  levels: [
    { id: 1, key: "starter", emoji: "", name: { en: "Pink Latte", ru: "Розовый латте", uz: "Pushti latte" },
      sub: { en: "Starter · slow and cosy, the must-sees only", ru: "Старт · спокойно, только самое главное", uz: "Boshlangʻich · shoshmasdan, faqat eng muhimlari" } },
    { id: 2, key: "medium", name: { en: "Rosé Explorer", ru: "Розе-путешественница", uz: "Rosé sayohatchi" },
      sub: { en: "Medium · a full day with breaks", ru: "Средний · насыщенный день с перерывами", uz: "Oʻrta · tanaffuslar bilan toʻliq kun" } },
    { id: 3, key: "pro", name: { en: "Diamond Diva", ru: "Бриллиантовая дива", uz: "Olmos malika" },
      sub: { en: "Professional · everything, morning to night", ru: "Профи · всё, с утра до ночи", uz: "Professional · hammasi, ertalabdan kechgacha" } }
  ],

  days: [
    { d: 6, short: { en: "Sun 6", ru: "Вс 6", uz: "Yak 6" },
      title: { en: "Sunday · The centre", ru: "Воскресенье · Центр", uz: "Yakshanba · Markaz" },
      sub: { en: "Duomo, the Galleria, Brera and the canals at night. Book the Duomo rooftop ahead.",
             ru: "Дуомо, Галерея, Брера и каналы вечером. Крышу Дуомо лучше забронировать заранее.",
             uz: "Duomo, Galereya, Brera va kechqurun kanallar. Duomo tomiga chiptani oldindan oling." } },
    { d: 7, short: { en: "Mon 7", ru: "Пн 7", uz: "Du 7" },
      title: { en: "Monday · Sant'Ambrogio", ru: "Понедельник · Сант-Амброджо", uz: "Dushanba · Sant-Ambrojo" },
      sub: { en: "Milan's own holiday. The Oh Bej! Oh Bej! fair is on, and the Last Supper museum is closed on Mondays.",
             ru: "Городской праздник Милана. Идёт ярмарка Oh Bej! Oh Bej!, музей «Тайной вечери» по понедельникам закрыт.",
             uz: "Milanning oʻz bayrami. Oh Bej! Oh Bej! yarmarkasi ochiq, «Soʻnggi kechlik» muzeyi dushanba kuni yopiq." } },
    { d: 8, short: { en: "Tue 8", ru: "Вт 8", uz: "Se 8" },
      title: { en: "Tuesday · Departure", ru: "Вторник · Отъезд", uz: "Seshanba · Ketish" },
      sub: { en: "National holiday. Keep the morning light and leave early for the airport.",
             ru: "Национальный праздник. Утро без спешки, в аэропорт выезжайте заранее.",
             uz: "Milliy bayram. Ertalabni yengil oʻtkazing, aeroportga erta chiqing." } }
  ],

  // lv = lowest level that shows this stop (1 starter, 2 medium, 3 pro)
  stops: [
    { d: 6, lv: 1, t: "09:30", q: "Duomo di Milano", tags: ["book", "h2"],
      n: { en: "Duomo di Milano", ru: "Миланский собор (Дуомо)", uz: "Milan sobori (Duomo)" },
      x: { en: "Come early, before the crowds. Go up to the rooftop terraces for the city view.",
           ru: "Приходите пораньше, пока мало людей. Поднимитесь на террасы крыши, оттуда виден весь город.",
           uz: "Odam koʻpaymasdan erta keling. Tomdagi terrasalarga chiqing, butun shahar koʻrinadi." } },
    { d: 6, lv: 1, t: "11:30", q: "Galleria Vittorio Emanuele II", tags: ["free", "m30"],
      n: { en: "Galleria Vittorio Emanuele II", ru: "Галерея Виктора Эммануила II", uz: "Vittorio Emanuele II galereyasi" },
      x: { en: "The glass-roofed arcade next to the Duomo. Spin on the bull mosaic for luck.",
           ru: "Пассаж со стеклянным куполом рядом с Дуомо. Покрутитесь на мозаике с быком на удачу.",
           uz: "Duomo yonidagi shisha gumbazli passaj. Omad uchun buqa mozaikasida aylaning." } },
    { d: 6, lv: 2, t: "12:15", q: "Piazza del Duomo Milano", tags: ["free"],
      n: { en: "Christmas market on the square", ru: "Рождественский рынок на площади", uz: "Maydondagi Rojdestvo bozori" },
      x: { en: "Wooden stalls for small gifts and something warm to drink.",
           ru: "Деревянные домики с подарками и горячими напитками.",
           uz: "Kichik sovgʻalar va issiq ichimliklar sotiladigan yogʻoch doʻkonchalar." } },
    { d: 6, lv: 1, t: "13:00", q: "Spontini Via Santa Radegonda Milano", tags: ["budget"],
      n: { en: "Lunch at Spontini", ru: "Обед в Spontini", uz: "Spontini'da tushlik" },
      x: { en: "Thick Milanese pizza slices, quick and cheap, two minutes from the Duomo.",
           ru: "Толстая миланская пицца кусочками, быстро и недорого, в двух минутах от Дуомо.",
           uz: "Qalin Milan pitssasi boʻlaklab, tez va arzon, Duomodan ikki daqiqa." } },
    { d: 6, lv: 3, t: "14:00", q: "Museo del Novecento Milano", tags: ["check", "h1"],
      n: { en: "Museo del Novecento", ru: "Музей Новеченто", uz: "Novecento muzeyi" },
      x: { en: "20th-century Italian art, and a big window with the best view of the Duomo square.",
           ru: "Итальянское искусство XX века и огромное окно с лучшим видом на площадь Дуомо.",
           uz: "XX asr Italiya sanʼati va Duomo maydoniga eng chiroyli koʻrinadigan katta deraza." } },
    { d: 6, lv: 2, t: "15:00", q: "Pinacoteca di Brera", tags: ["check", "h1"],
      n: { en: "Pinacoteca di Brera", ru: "Пинакотека Брера", uz: "Brera pinakotekasi" },
      x: { en: "One of Italy's best galleries. First Sunday of the month, so entry may be free and busy.",
           ru: "Одна из лучших галерей Италии. Первое воскресенье месяца, вход может быть бесплатным и людным.",
           uz: "Italiyaning eng yaxshi galereyalaridan biri. Oyning birinchi yakshanbasi, kirish bepul va gavjum boʻlishi mumkin." } },
    { d: 6, lv: 1, t: "16:30", q: "Via Fiori Chiari Milano", tags: ["photo"],
      n: { en: "Brera streets and coffee", ru: "Улочки Бреры и кофе", uz: "Brera koʻchalari va qahva" },
      x: { en: "Walk down Via Fiori Chiari and Via Madonnina, the prettiest corner for photos at dusk.",
           ru: "Прогулка по Via Fiori Chiari и Via Madonnina, самое красивое место для фото в сумерках.",
           uz: "Via Fiori Chiari va Via Madonnina boʻylab sayr, shom paytida surat uchun eng goʻzal joy." } },
    { d: 6, lv: 1, t: "19:00", q: "Naviglio Grande Milano", tags: ["evening"],
      n: { en: "Navigli aperitivo and dinner", ru: "Навильи: аперитив и ужин", uz: "Navilyi: aperitiv va kechki ovqat" },
      x: { en: "Canal-side bars with lights on the water. Aperitivo comes with snacks, then stay for dinner.",
           ru: "Бары у канала с огнями на воде. К аперитиву дают закуски, потом можно остаться на ужин.",
           uz: "Kanal boʻyidagi barlar, suvda chiroqlar. Aperitivga gazak beriladi, keyin kechki ovqatga qoling." } },
    { d: 6, lv: 3, t: "21:30", q: "Piazza del Duomo Milano", tags: ["photo", "free"],
      n: { en: "Night photos at the Duomo", ru: "Ночные фото у Дуомо", uz: "Duomo oldida tungi suratlar" },
      x: { en: "The square with the Christmas tree and the lit-up cathedral is calmer late at night.",
           ru: "Площадь с ёлкой и подсвеченным собором поздно вечером намного спокойнее.",
           uz: "Archa va yoritilgan sobor bilan maydon kechqurun ancha tinch boʻladi." } },

    { d: 7, lv: 2, t: "09:30", q: "Basilica di Sant'Ambrogio", tags: ["feast", "m45"],
      n: { en: "Basilica di Sant'Ambrogio", ru: "Базилика Сант-Амброджо", uz: "Sant-Ambrojo bazilikasi" },
      x: { en: "The church of Milan's patron saint, on his feast day. There will be a mass, so be quiet inside.",
           ru: "Церковь покровителя Милана в день его праздника. Будет месса, внутри ведите себя тихо.",
           uz: "Milan homiysi cherkovi, uning bayram kunida. Ibodat boʻladi, ichkarida jim turing." } },
    { d: 7, lv: 1, t: "11:00", q: "Castello Sforzesco", tags: ["free", "h2"],
      n: { en: "Oh Bej! Oh Bej! fair", ru: "Ярмарка Oh Bej! Oh Bej!", uz: "Oh Bej! Oh Bej! yarmarkasi" },
      x: { en: "Milan's oldest Christmas fair around the Castello: crafts, old books, chestnuts and sweets. Roughly 8:30–21:00.",
           ru: "Старейшая рождественская ярмарка Милана у замка Сфорца: ремёсла, книги, каштаны и сладости. Примерно 8:30–21:00.",
           uz: "Sforza qalʼasi atrofidagi Milanning eng qadimgi yarmarkasi: hunarmandchilik, kitoblar, kashtan va shirinliklar. Taxminan 8:30–21:00." } },
    { d: 7, lv: 1, t: "13:00", q: "Via Dante Milano", tags: ["lunch"],
      n: { en: "Lunch on Via Dante", ru: "Обед на Via Dante", uz: "Via Dante'da tushlik" },
      x: { en: "Lots of trattorias between the Castello and Cairoli. Try risotto alla milanese or a cotoletta.",
           ru: "Много траторий между замком и Cairoli. Попробуйте ризотто по-милански или котлету.",
           uz: "Qalʼa va Cairoli oraligʻida koʻp trattoriyalar. Milancha rizotto yoki kotletani tatib koʻring." } },
    { d: 7, lv: 2, t: "14:30", q: "Arco della Pace Milano", tags: ["free", "h1"],
      n: { en: "Parco Sempione and Arco della Pace", ru: "Парк Семпионе и Арка Мира", uz: "Sempione bogʻi va Tinchlik arkasi" },
      x: { en: "Walk through the park behind the castle to the big arch. Calm after the busy fair.",
           ru: "Прогулка через парк за замком до большой арки. Тихо после шумной ярмарки.",
           uz: "Qalʼa ortidagi bogʻ orqali katta arkagacha sayr. Gavjum yarmarkadan keyin tinch joy." } },
    { d: 7, lv: 3, t: "15:30", q: "Via Paolo Sarpi Milano", tags: ["food"],
      n: { en: "Chinatown, Via Paolo Sarpi", ru: "Чайнатаун, Via Paolo Sarpi", uz: "Chinatown, Via Paolo Sarpi" },
      x: { en: "A pedestrian street of dumpling and bubble tea spots. Good snack stop on the way north.",
           ru: "Пешеходная улица с пельменными и бабл-ти. Хороший перекус по дороге на север.",
           uz: "Chuchvara va bubble tea joylari bor piyoda koʻcha. Shimolga ketayotganda yengil tamaddi." } },
    { d: 7, lv: 1, t: "16:30", q: "Bosco Verticale", tags: ["free", "photo"],
      n: { en: "Bosco Verticale and Gae Aulenti", ru: "Вертикальный лес и Гэ Ауленти", uz: "Vertikal oʻrmon va Gae Aulenti" },
      x: { en: "Modern Milan: the towers covered in trees and Piazza Gae Aulenti, lit up after dark.",
           ru: "Современный Милан: башни, покрытые деревьями, и площадь Гэ Ауленти в огнях.",
           uz: "Zamonaviy Milan: daraxtlar bilan qoplangan minoralar va kechqurun yoritilgan Gae Aulenti maydoni." } },
    { d: 7, lv: 3, t: "18:00", q: "Biblioteca degli Alberi Milano", tags: ["free"],
      n: { en: "Biblioteca degli Alberi park", ru: "Парк «Библиотека деревьев»", uz: "«Daraxtlar kutubxonasi» bogʻi" },
      x: { en: "The park beside the towers, with the skyline lit up. Short and pretty evening walk.",
           ru: "Парк рядом с башнями, вид на огни небоскрёбов. Короткая красивая вечерняя прогулка.",
           uz: "Minoralar yonidagi bogʻ, osmonoʻparlar chiroqlari koʻrinadi. Qisqa va goʻzal kechki sayr." } },
    { d: 7, lv: 1, t: "19:30", q: "Corso Como Milano", tags: ["evening"],
      n: { en: "Dinner on Corso Como", ru: "Ужин на Корсо Комо", uz: "Corso Como'da kechki ovqat" },
      x: { en: "Shops and restaurants next to Porta Nuova. Many places open on the holiday, some close.",
           ru: "Магазины и рестораны рядом с Порта Нуова. В праздник многое открыто, но не всё.",
           uz: "Porta Nuova yonidagi doʻkon va restoranlar. Bayramda koʻpi ochiq, baʼzilari yopiq." } },

    { d: 8, lv: 1, t: "08:30", q: "Pasticceria Marchesi Via Santa Maria alla Porta Milano", tags: ["quick"],
      n: { en: "Breakfast at Marchesi", ru: "Завтрак в Marchesi", uz: "Marchesi'da nonushta" },
      x: { en: "Cappuccino and a brioche at a classic Milanese pastry shop.",
           ru: "Капучино и бриошь в классической миланской кондитерской.",
           uz: "Klassik Milan qandolatxonasida kapuchino va brioshe." } },
    { d: 8, lv: 2, t: "09:30", q: "Santa Maria delle Grazie Milano", tags: ["check", "book"],
      n: { en: "Santa Maria delle Grazie", ru: "Санта-Мария-делле-Грацие", uz: "Santa Mariya delle Gratsiye" },
      x: { en: "Home of the Last Supper. Tickets sell out early, so check for last-minute slots. The church is worth a look anyway.",
           ru: "Здесь «Тайная вечеря». Билеты раскупают заранее, проверьте свободные слоты. Сама церковь тоже стоит визита.",
           uz: "«Soʻnggi kechlik» shu yerda. Chiptalar erta tugaydi, boʻsh vaqt bormi tekshiring. Cherkovning oʻzi ham koʻrishga arziydi." } },
    { d: 8, lv: 3, t: "10:30", q: "Chiesa di San Maurizio al Monastero Maggiore", tags: ["check", "m45"],
      n: { en: "San Maurizio church", ru: "Церковь Сан-Маурицио", uz: "San Mauritsio cherkovi" },
      x: { en: "Walls covered in frescoes from floor to ceiling, often called Milan's Sistine Chapel. Check it is open on the holiday.",
           ru: "Фрески от пола до потолка, её называют миланской Сикстинской капеллой. Проверьте, открыта ли в праздник.",
           uz: "Poldan shiftgacha freskalar, uni Milanning Sikstin kapellasi deyishadi. Bayramda ochiqligini tekshiring." } },
    { d: 8, lv: 1, t: "11:30", q: "Via Torino Milano", tags: ["gifts"],
      n: { en: "Last shopping", ru: "Последние покупки", uz: "Soʻnggi xaridlar" },
      x: { en: "Pick up panettone or gifts near the Duomo. Leave your bags at the hotel or a locker.",
           ru: "Купите панеттоне или подарки возле Дуомо. Багаж оставьте в отеле или камере хранения.",
           uz: "Duomo yaqinida panettone yoki sovgʻalar oling. Yuklarni mehmonxona yoki saqlash xonasida qoldiring." } },
    { d: 8, lv: 1, t: "AIRPORT", q: "@airport", tags: ["plan"],
      n: { en: "Head to the airport", ru: "Выезд в аэропорт", uz: "Aeroportga yoʻl" },
      x: { en: "Leave about 3 hours before your flight. Pick your airport above and the directions update.",
           ru: "Выезжайте примерно за 3 часа до вылета. Выберите аэропорт выше, маршрут обновится.",
           uz: "Parvozdan taxminan 3 soat oldin chiqing. Yuqorida aeroportni tanlang, yoʻnalish yangilanadi." } }
  ],

  airports: [
    { id: "MXP", q: "Milano Malpensa Airport", how: { en: "Malpensa Express train from Cadorna or Centrale, about 50 min.", ru: "Поезд Malpensa Express от Cadorna или Centrale, около 50 мин.", uz: "Cadorna yoki Centrale'dan Malpensa Express poyezdi, taxminan 50 daqiqa." } },
    { id: "LIN", q: "Milano Linate Airport", how: { en: "Metro M4 from San Babila, about 15 min.", ru: "Метро M4 от San Babila, около 15 мин.", uz: "San Babila'dan M4 metro, taxminan 15 daqiqa." } },
    { id: "BGY", q: "Aeroporto di Bergamo Orio al Serio", how: { en: "Airport bus from Milano Centrale, about 1 hour.", ru: "Автобус от Milano Centrale, около 1 часа.", uz: "Milano Centrale'dan avtobus, taxminan 1 soat." } }
  ],

  checklist: {
    en: ["Book Duomo rooftop tickets", "Check Last Supper tickets", "Save the hotel address", "Passports and visa papers in one bag", "Bank card works contactless for the metro", "Warm coat, scarf, waterproof shoes", "Power bank and EU plug adapter", "Flight time and airport for the 8th", "Offline Google Map of Milan"],
    ru: ["Забронировать крышу Дуомо", "Проверить билеты на «Тайную вечерю»", "Сохранить адрес отеля", "Паспорта и визы в одной сумке", "Карта работает бесконтактно в метро", "Тёплое пальто, шарф, непромокаемая обувь", "Пауэрбанк и европейский переходник", "Время вылета и аэропорт 8-го", "Офлайн-карта Милана в Google Maps"],
    uz: ["Duomo tomiga chipta band qilish", "«Soʻnggi kechlik» chiptalarini tekshirish", "Mehmonxona manzilini saqlash", "Pasport va viza hujjatlari bitta sumkada", "Bank kartasi metroda kontaktsiz ishlaydi", "Issiq palto, sharf, suv oʻtkazmaydigan poyabzal", "Powerbank va Yevropa vilkasi adapteri", "8-sanadagi parvoz vaqti va aeroport", "Milanning oflayn Google xaritasi"]
  }
};

window.I18N = {
  en: {
    brand: "Milano Girls", hero: "Milan, 6–8 December", heroSub: "Two full days and a departure morning for three girls. Pick your level, your language and go.",
    level: "Trip level", hotel: "Your hotel or address", hotelPh: "e.g. Via Torino 10 (empty = your location)", airport: "Flying from",
    photos: "Photos · Google Maps", apple: "Apple Maps", getHere: "Get here", fromPrev: "from", fromHotel: "from your hotel", fromMe: "from where you are",
    walk: "Walk", transit: "Metro / tram", walkA: "Walk · Apple", transitA: "Transit · Apple", visited: "Been here", stopsDone: "stops done",
    checkTitle: "Before you go", splitTitle: "Split the costs", what: "What", paid: "paid", add: "Add", none: "No costs yet. Add the first one above.",
    total: "Total", each: "each", even: "All even.", girl: "Girl",
    infoTitle: "Good to know",
    move: "Getting around", moveL: ["Metro, trams and buses take a contactless bank card or phone. Each of you taps your own card.", "The centre is small. The Duomo to the Castello is about a 15-minute walk."],
    safe: "Weather and safety", safeL: ["Early December is usually around 8°C in the day and near 2°C at night, often grey. Warm coat and good shoes.", "Keep bags zipped and in front near the Duomo, the Galleria and on the metro.", "Emergency number in Italy: 112."],
    promptTitle: "Plan your next trip with AI", promptSub: "Copy this prompt into any AI chat and fill in the brackets.", copy: "Copy prompt", copied: "Copied.", copyFail: "Copy didn't work. Press and hold the text to copy it.",
    note: "A suggested plan for these dates. Holiday hours on the 7th and 8th can change, so tap a stop to check before you go.",
    tags: { book: "Book ahead", h2: "1.5–2 h", h1: "1–1.5 h", m30: "30 min", m45: "45 min", free: "Free", budget: "Budget", check: "Check hours", photo: "Photos", evening: "Evening", feast: "Feast day", lunch: "Lunch", food: "Street food", quick: "Quick", gifts: "Gifts", plan: "Leave early" },
    leave: "3 h before flight"
  },
  ru: {
    brand: "Milano Girls", hero: "Милан, 6–8 декабря", heroSub: "Два полных дня и утро отъезда для трёх девушек. Выберите уровень, язык и вперёд.",
    level: "Уровень поездки", hotel: "Ваш отель или адрес", hotelPh: "напр. Via Torino 10 (пусто = ваше местоположение)", airport: "Вылет из",
    photos: "Фото · Google Maps", apple: "Apple Maps", getHere: "Как добраться", fromPrev: "от", fromHotel: "от отеля", fromMe: "от вашего места",
    walk: "Пешком", transit: "Метро / трамвай", walkA: "Пешком · Apple", transitA: "Транспорт · Apple", visited: "Была здесь", stopsDone: "мест пройдено",
    checkTitle: "Перед поездкой", splitTitle: "Делим расходы", what: "Что", paid: "платила", add: "Добавить", none: "Расходов пока нет. Добавьте первый выше.",
    total: "Итого", each: "с каждой", even: "Всё ровно.", girl: "Девушка",
    infoTitle: "Полезно знать",
    move: "Транспорт", moveL: ["В метро, трамваях и автобусах можно платить бесконтактной картой или телефоном. Каждая прикладывает свою карту.", "Центр небольшой. От Дуомо до замка Сфорца около 15 минут пешком."],
    safe: "Погода и безопасность", safeL: ["В начале декабря днём обычно около 8°C, ночью около 2°C, часто пасмурно. Тёплое пальто и удобная обувь.", "Держите сумки закрытыми и перед собой у Дуомо, в Галерее и в метро.", "Экстренный номер в Италии: 112."],
    promptTitle: "Спланируйте следующую поездку с ИИ", promptSub: "Скопируйте промпт в любой ИИ-чат и заполните скобки.", copy: "Скопировать промпт", copied: "Скопировано.", copyFail: "Не получилось. Зажмите текст, чтобы скопировать.",
    note: "Это предлагаемый план на эти даты. В праздники 7 и 8 декабря часы работы могут меняться, проверяйте перед выходом.",
    tags: { book: "Бронь заранее", h2: "1,5–2 ч", h1: "1–1,5 ч", m30: "30 мин", m45: "45 мин", free: "Бесплатно", budget: "Недорого", check: "Проверить часы", photo: "Фото", evening: "Вечер", feast: "Праздник", lunch: "Обед", food: "Стритфуд", quick: "Быстро", gifts: "Подарки", plan: "Выехать заранее" },
    leave: "за 3 ч до вылета"
  },
  uz: {
    brand: "Milano Girls", hero: "Milan, 6–8 dekabr", heroSub: "Uch qiz uchun ikki toʻliq kun va ketish tongi. Darajani, tilni tanlang va yoʻlga.",
    level: "Sayohat darajasi", hotel: "Mehmonxona yoki manzilingiz", hotelPh: "masalan, Via Torino 10 (boʻsh = joylashuvingiz)", airport: "Uchish joyi",
    photos: "Suratlar · Google Maps", apple: "Apple Maps", getHere: "Bu yerga borish", fromPrev: "dan:", fromHotel: "mehmonxonadan", fromMe: "turgan joyingizdan",
    walk: "Piyoda", transit: "Metro / tramvay", walkA: "Piyoda · Apple", transitA: "Transport · Apple", visited: "Borildi", stopsDone: "joy koʻrildi",
    checkTitle: "Yoʻlga chiqishdan oldin", splitTitle: "Xarajatlarni boʻlish", what: "Nima", paid: "toʻladi", add: "Qoʻshish", none: "Hali xarajat yoʻq. Birinchisini yuqorida qoʻshing.",
    total: "Jami", each: "har biriga", even: "Hammasi teng.", girl: "Qiz",
    infoTitle: "Bilish foydali",
    move: "Transport", moveL: ["Metro, tramvay va avtobusda kontaktsiz bank kartasi yoki telefon bilan toʻlash mumkin. Har biringiz oʻz kartangizni tuting.", "Markaz kichik. Duomodan Sforza qalʼasigacha piyoda taxminan 15 daqiqa."],
    safe: "Ob-havo va xavfsizlik", safeL: ["Dekabr boshida kunduzi odatda 8°C atrofida, kechasi 2°C ga yaqin, koʻpincha bulutli. Issiq palto va qulay poyabzal.", "Duomo, Galereya va metroda sumkani yopiq va oldingizda tuting.", "Italiyada favqulodda raqam: 112."],
    promptTitle: "Keyingi sayohatni AI bilan rejalang", promptSub: "Bu promptni istalgan AI chatga nusxalang va qavslarni toʻldiring.", copy: "Promptni nusxalash", copied: "Nusxalandi.", copyFail: "Nusxalanmadi. Matnni bosib turib nusxalang.",
    note: "Bu sanalar uchun taklif qilingan reja. 7 va 8 dekabr bayram kunlari ish vaqti oʻzgarishi mumkin, chiqishdan oldin tekshiring.",
    tags: { book: "Oldindan band qiling", h2: "1,5–2 soat", h1: "1–1,5 soat", m30: "30 daqiqa", m45: "45 daqiqa", free: "Bepul", budget: "Arzon", check: "Vaqtni tekshiring", photo: "Suratlar", evening: "Kechqurun", feast: "Bayram", lunch: "Tushlik", food: "Koʻcha taomlari", quick: "Tez", gifts: "Sovgʻalar", plan: "Erta chiqing" },
    leave: "parvozdan 3 soat oldin"
  }
};

window.PROMPT = `You are my trip planner. Plan a trip that I can actually follow on my phone.

Trip details:
- City: [city]
- Dates: arrive [date + time], leave [date + time], from [airport/station]
- Travellers: [how many, who]
- Where we stay: [hotel name or area, or "not booked yet"]
- Budget: [per person per day, in euros]
- Level: [starter = slow, few stops / medium = full day with breaks / professional = everything]
- We like: [food, shopping, museums, nightlife, photos, etc.]
- We don't like: [long queues, early mornings, etc.]
- How we move: [walking + public transport / taxi]
- Language of the answer: [Uzbek / Russian / English]

What I need:
1. Check the dates first: public holidays, festivals, markets, strikes and closures on those exact days, and what is closed on that weekday.
2. A day-by-day plan with times. Group stops by area so we don't cross the city twice. Put a lunch and a coffee break in each day.
3. For every stop: one line on why it is worth it, how long to spend, price, whether booking is needed, and the nearest metro/tram stop.
4. Between stops: walking time or which metro/tram line to take.
5. A Google Maps link for every stop (https://www.google.com/maps/search/?api=1&query=NAME+CITY) and a directions link from the previous stop with travelmode=walking or transit.
6. A plan B for rain.
7. Last day: what we can do before leaving and when to head to the airport, with the transport option and travel time.
8. A short list of what to book now, what to pack, and a simple way to split costs between us.

Rules: use current info and say when you are not sure about hours or prices. Keep it short and practical.`;
