(function () {
  var D = {
    ru: {
      brand: "Пыльцевой календарь", badge: "Проект по биотехнологии",
      nav_calendar: "Календарь", nav_photo: "Фото", nav_map: "Карта",
      title_index: "Пыльцевой календарь Казахстана", h1_index: "Пыльцевой календарь Казахстана",
      title_photo: "Анализ фото растения", h1_photo: "Анализ фото растения",
      title_map: "Карта цветения", h1_map: "Карта цветения",
      my_allergies: "Мои аллергии", count_none: "(не выбрано)", count_sel: "(выбрано: {n})",
      select_all: "Выбрать все", clear_all: "Снять все",
      loading: "Загрузка...", load_error: "Не удалось загрузить данные.",
      high_risk: "Высокий риск: ", no_high: "Высокого риска нет",
      pick_allergies: "Выбери свои аллергии, чтобы увидеть риск",
      lg_none: "нет", lg_low: "низкий", lg_mid: "умеренный", lg_midhigh: "умеренно-высокий", lg_high: "высокий",
      hint_index: "Нажми на город, чтобы увидеть растения. * уточняется. Сроки общие для Казахстана.",
      nothing_blooms: "Ничего из списка не цветёт",
      month_label: "Месяц:",
      photo_mine: "Мои аллергии:", photo_change: "изменить в календаре", photo_h3: "Фото растения",
      analyze: "Анализировать", need_photo: "Сначала выбери фото.",
      ai_stub: "ИИ пока не подключён. Здесь появится название растения и сравнение с твоими аллергиями: ",
      not_selected: "не выбраны",
      photo_note: "Фото остаётся только в твоём браузере и никуда не отправляется. Аллергии хранятся только в этом браузере. Это не медицинская рекомендация.",
      map_note: "Сроки ориентировочные и общие для Казахстана. Не медицинская рекомендация.",
      map_blooms: "Цветёт:", map_none: "ничего из списка",
      map_mine: "Мои аллергены", map_more: "Ещё растения: {n}", map_no_mine: "Из выбранных ничего не цветёт",
      map_pick: "Выбери аллергии в календаре, чтобы увидеть риск",
      wx_toggle: "Показывать ветер на карте (стрелка: куда несёт пыльцу)", wx_now: "Погода сейчас", wx_wind: "Ветер", wx_kmh: "км/ч",
      wx_from: "откуда", wx_carry: "Перенос пыльцы", wx_calm: "штиль, перенос слабый", wx_precip: "осадки", wx_mm: "мм",
      footer: "Студенческий проект по биотехнологии. Данные ориентировочные, не медицинская рекомендация.",
      feedback: "Обратная связь"
    },
    en: {
      brand: "Pollen Calendar", badge: "Biotechnology project",
      nav_calendar: "Calendar", nav_photo: "Photo", nav_map: "Map",
      title_index: "Pollen Calendar of Kazakhstan", h1_index: "Pollen Calendar of Kazakhstan",
      title_photo: "Plant Photo Analysis", h1_photo: "Plant Photo Analysis",
      title_map: "Bloom Map", h1_map: "Bloom Map",
      my_allergies: "My allergies", count_none: "(none selected)", count_sel: "(selected: {n})",
      select_all: "Select all", clear_all: "Clear all",
      loading: "Loading...", load_error: "Could not load data.",
      high_risk: "High risk: ", no_high: "No high risk",
      pick_allergies: "Select your allergies to see the risk",
      lg_none: "none", lg_low: "low", lg_mid: "moderate", lg_midhigh: "moderate-high", lg_high: "high",
      hint_index: "Tap a city to see its plants. * needs verification. Dates are general for Kazakhstan.",
      nothing_blooms: "Nothing from the list is blooming",
      month_label: "Month:",
      photo_mine: "My allergies:", photo_change: "change in the calendar", photo_h3: "Plant photo",
      analyze: "Analyze", need_photo: "Please choose a photo first.",
      ai_stub: "AI is not connected yet. The plant name and a comparison with your allergies will appear here: ",
      not_selected: "none selected",
      photo_note: "The photo stays in your browser and is not sent anywhere. Allergies are stored only in this browser. This is not medical advice.",
      map_note: "Dates are approximate and general for Kazakhstan. Not medical advice.",
      map_blooms: "Blooming:", map_none: "nothing from the list",
      map_mine: "My allergens", map_more: "More plants: {n}", map_no_mine: "None of your selected allergens are blooming",
      map_pick: "Select your allergies in the calendar to see the risk",
      wx_toggle: "Show wind on the map (arrow: where pollen is carried)", wx_now: "Weather now", wx_wind: "Wind", wx_kmh: "km/h",
      wx_from: "from", wx_carry: "Pollen carried to", wx_calm: "calm, weak transport", wx_precip: "precipitation", wx_mm: "mm",
      footer: "Student biotechnology project. Data is approximate, not medical advice.",
      feedback: "Feedback"
    },
    kk: {
      brand: "Тозаң күнтізбесі", badge: "Биотехнология жобасы",
      nav_calendar: "Күнтізбе", nav_photo: "Фото", nav_map: "Карта",
      title_index: "Қазақстанның тозаң күнтізбесі", h1_index: "Қазақстанның тозаң күнтізбесі",
      title_photo: "Өсімдік фотосын талдау", h1_photo: "Өсімдік фотосын талдау",
      title_map: "Гүлдену картасы", h1_map: "Гүлдену картасы",
      my_allergies: "Менің аллергияларым", count_none: "(таңдалмаған)", count_sel: "(таңдалды: {n})",
      select_all: "Барлығын таңдау", clear_all: "Таңдауды алу",
      loading: "Жүктелуде...", load_error: "Деректерді жүктеу мүмкін болмады.",
      high_risk: "Жоғары қауіп: ", no_high: "Жоғары қауіп жоқ",
      pick_allergies: "Қауіпті көру үшін аллергияларыңды таңда",
      lg_none: "жоқ", lg_low: "төмен", lg_mid: "орташа", lg_midhigh: "орташа–жоғары", lg_high: "жоғары",
      hint_index: "Өсімдіктерді көру үшін қаланы бас. * нақтылануда. Мерзімдер бүкіл Қазақстан бойынша жалпы.",
      nothing_blooms: "Тізімнен ештеңе гүлдемейді",
      month_label: "Ай:",
      photo_mine: "Менің аллергияларым:", photo_change: "күнтізбеде өзгерту", photo_h3: "Өсімдік фотосы",
      analyze: "Талдау", need_photo: "Алдымен фото таңда.",
      ai_stub: "ЖИ әлі қосылған жоқ. Мұнда өсімдіктің атауы және аллергияларыңмен салыстыру пайда болады: ",
      not_selected: "таңдалмаған",
      photo_note: "Фото тек сенің браузеріңде қалады және ешқайда жіберілмейді. Аллергиялар тек осы браузерде сақталады. Бұл медициналық кеңес емес.",
      map_note: "Мерзімдер шамамен және бүкіл Қазақстан үшін жалпы. Медициналық кеңес емес.",
      map_blooms: "Гүлдейді:", map_none: "тізімнен ештеңе жоқ",
      map_mine: "Менің аллергендерім", map_more: "Басқа өсімдіктер: {n}", map_no_mine: "Таңдалған аллергендердің ешқайсысы гүлдемейді",
      map_pick: "Қауіпті көру үшін күнтізбеде аллергияларыңды таңда",
      wx_toggle: "Картада желді көрсету (көрсеткі: тозаң қайда ұшады)", wx_now: "Қазіргі ауа райы", wx_wind: "Жел", wx_kmh: "км/сағ",
      wx_from: "қайдан", wx_carry: "Тозаң тасымалы", wx_calm: "тыныш, тасымал әлсіз", wx_precip: "жауын-шашын", wx_mm: "мм",
      footer: "Биотехнология бойынша студенттік жоба. Деректер шамамен, медициналық кеңес емес.",
      feedback: "Кері байланыс"
    }
  };

  var MONTHS = {
    ru: ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],
    en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    kk: ["Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым","Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"]
  };

  // [English, Kazakh]
  var PLANTS = {
    "Вяз": ["Elm", "Қарағаш"],
    "Берёза": ["Birch", "Қайың"],
    "Тополь": ["Poplar", "Терек"],
    "Ива": ["Willow", "Тал"],
    "Клён": ["Maple", "Үйеңкі"],
    "Ясень": ["Ash", "Шаған"],
    "Типчак": ["Sheep's fescue", "Бетеге"],
    "Злаковые травы": ["Grasses", "Астық тұқымдас шөптер"],
    "Подорожник": ["Plantain", "Жолжелкен"],
    "Крапива": ["Nettle", "Қалақай"],
    "Лебеда / марь": ["Orache / goosefoot", "Алабота"],
    "Солянки": ["Saltworts", "Сораңдар"],
    "Полынь": ["Wormwood", "Жусан"],
    "Ольха": ["Alder", "Қандыағаш"],
    "Лещина": ["Hazel", "Орман жаңғағы"],
    "Сосна": ["Pine", "Қарағай"],
    "Конопля (дикорастущая)": ["Wild hemp", "Жабайы кендір"],
    "Циклахена": ["Cyclachaena", "Циклахена"],
    "Амброзия": ["Ragweed", "Амброзия"]
  };

  var CITIES = {
    "Астана": ["Astana", "Астана"], "Алматы": ["Almaty", "Алматы"], "Шымкент": ["Shymkent", "Шымкент"],
    "Кокшетау": ["Kokshetau", "Көкшетау"], "Костанай": ["Kostanay", "Қостанай"],
    "Петропавловск": ["Petropavlovsk", "Петропавл"], "Павлодар": ["Pavlodar", "Павлодар"],
    "Усть-Каменогорск": ["Oskemen", "Өскемен"], "Семей": ["Semey", "Семей"],
    "Караганда": ["Karaganda", "Қарағанды"], "Талдыкорган": ["Taldykorgan", "Талдықорған"],
    "Тараз": ["Taraz", "Тараз"], "Кызылорда": ["Kyzylorda", "Қызылорда"], "Туркестан": ["Turkistan", "Түркістан"],
    "Актобе": ["Aktobe", "Ақтөбе"], "Уральск": ["Oral", "Орал"], "Атырау": ["Atyrau", "Атырау"], "Актау": ["Aktau", "Ақтау"]
  };

  var ALLERG = {
    ru: ["", "низкая", "низкая–умеренная", "умеренная", "умеренная–высокая", "высокая"],
    en: ["", "low", "low–moderate", "moderate", "moderate–high", "high"],
    kk: ["", "төмен", "төмен–орташа", "орташа", "орташа–жоғары", "жоғары"]
  };

  var COMPASS = {
    ru: ["север","северо-восток","восток","юго-восток","юг","юго-запад","запад","северо-запад"],
    en: ["north","north-east","east","south-east","south","south-west","west","north-west"],
    kk: ["солтүстік","солтүстік-шығыс","шығыс","оңтүстік-шығыс","оңтүстік","оңтүстік-батыс","батыс","солтүстік-батыс"]
  };

  var L = "ru";
  try { var s0 = localStorage.getItem("lang"); if (s0 && D[s0]) L = s0; } catch (e) {}

  function t(key, vars) {
    var s = (D[L] && D[L][key]) || D.ru[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }
  function pick(map, name) {
    var p = map[name];
    if (!p || L === "ru") return name;
    return L === "en" ? p[0] : p[1];
  }
  function score(a) {
    var x = String(a).toLowerCase();
    var hi = x.indexOf("высок") >= 0, mid = x.indexOf("умерен") >= 0, lo = x.indexOf("низк") >= 0;
    if (hi && mid) return 4;
    if (hi) return 5;
    if (lo && mid) return 2;
    if (mid) return 3;
    if (lo) return 1;
    return 0;
  }

  // меню-переключатель
  var nav = document.querySelector("nav");
  var langBox = null;
  var footer = document.createElement("div");
  footer.className = "site-footer";
  var f1 = document.createElement("div");
  var f2 = document.createElement("div");
  var fb = document.createElement("span");
  var fa = document.createElement("a");
  fa.href = "https://t.me/Hollow_Taburet";
  fa.target = "_blank";
  fa.rel = "noopener";
  fa.textContent = "@Hollow_Taburet";
  f2.appendChild(fb);
  f2.appendChild(fa);
  footer.appendChild(f1);
  footer.appendChild(f2);
  document.body.appendChild(footer);

  if (nav) {
    langBox = document.createElement("span");
    langBox.className = "lang";
    [["ru", "RU"], ["en", "EN"], ["kk", "ҚАЗ"]].forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", x[0]);
      b.textContent = x[1];
      b.onclick = function () { setLang(x[0]); };
      langBox.appendChild(b);
    });
    nav.appendChild(langBox);
  }

  function apply() {
    document.documentElement.lang = L;
    var page = document.body.getAttribute("data-page");
    if (page) document.title = t("title_" + page);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    if (nav) nav.setAttribute("data-brand", "🌿 " + t("brand"));
    document.querySelectorAll("h1").forEach(function (h) {
      h.setAttribute("data-badge", "🧬 " + t("badge"));
    });
    f1.textContent = t("footer");
    fb.textContent = t("feedback") + ": TG ";
    if (langBox) {
      langBox.querySelectorAll("button").forEach(function (b) {
        b.className = b.getAttribute("data-lang") === L ? "on" : "";
      });
    }
  }

  function setLang(l) {
    if (!D[l]) return;
    L = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    apply();
    if (typeof window.onLangChange === "function") window.onLangChange();
  }

  window.I18N = {
    t: t,
    plant: function (n) { return pick(PLANTS, n); },
    city: function (n) { return pick(CITIES, n); },
    allerg: function (a) { return ALLERG[L][score(a)] || a; },
    months: function () { return MONTHS[L]; },
    compass: function (deg) { return COMPASS[L][Math.round(((deg % 360) + 360) % 360 / 45) % 8]; },
    score: score,
    setLang: setLang
  };

  apply();
})();
