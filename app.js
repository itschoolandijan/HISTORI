
const civilizations = [
  {
    name: "Qadimgi Misr",
    year: "MIL. AVV. 3100",
    era: "ancient",
    category: "QADIMGI DAVR",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGeVnnk1ZwozsQCH1rKmpr-5iOOmwxgT29GpOhFHM3wQ&s=10",
    description: "Qadimgi Misr Nil daryosi bo‘yida rivojlangan buyuk sivilizatsiya edi. Fir’avnlar, piramidalar, ieroglif yozuvi va rivojlangan me’morchilik bilan mashhur."
  },
  {
    name: "Rim imperiyasi",
    year: "MIL. AVV. 27",
    era: "ancient",
    category: "QADIMGI DAVR",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80",
    description: "Rim imperiyasi Yevropa, Shimoliy Afrika va Osiyoning ayrim hududlariga ta’sir ko‘rsatgan. Uning huquqiy tizimi, yo‘llari va me’morchiligi tarixda muhim o‘rin tutadi."
  },
  {
    name: "Qadimgi Yunoniston",
    year: "MIL. AVV. 800",
    era: "ancient",
    category: "QADIMGI DAVR",
    image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=900&q=80",
    description: "Yunoniston falsafa, demokratiya, teatr, matematika va Olimpiya o‘yinlarining rivojlanishida katta rol o‘ynagan."
  },
  {
    name: "Usmonli imperiyasi",
    year: "1299",
    era: "medieval",
    category: "O‘RTA ASRLAR",
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=80",
    description: "Usmonli imperiyasi bir necha asr davomida Yevropa, Osiyo va Afrikaning katta hududlarida hukmronlik qilgan. Istanbul uning muhim markazi bo‘lgan."
  },
  {
    name: "Temuriylar davlati",
    year: "1370",
    era: "medieval",
    category: "O‘RTA ASRLAR",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80",
    description: "Amir Temur asos solgan davlat Movarounnahrdan boshlab keng hududlarga ta’sir ko‘rsatgan. Samarqand ilm-fan va me’morchilik markaziga aylangan."
  },
  {
    name: "Britaniya imperiyasi",
    year: "1707",
    era: "modern",
    category: "YANGI DAVR",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
    description: "Britaniya imperiyasi jahon tarixida katta siyosiy, iqtisodiy va madaniy ta’sirga ega bo‘lgan. Uning tarixi dengiz savdosi va sanoat rivoji bilan chambarchas bog‘liq."
  }
];

const translations = {
  uz: {
    nav1: "Sivilizatsiyalar", nav2: "Shaharlar", nav3: "Urushlar", nav4: "Shaxslar",
    heroTag: "⏳ O‘TMISH SIRLARINI KASHF ETING",
    heroText: "Ming yillik tarix, buyuk sivilizatsiyalar va insoniyatning unutilmas hikoyalari bir joyda.",
    explore: "Sayohatni boshlash ↗",
    stat1: "Yillik tarix", stat2: "Buyuk sivilizatsiya", stat3: "Tarixiy shahar", stat4: "Tarixiy voqea",
    civilTitle: "Buyuk sivilizatsiyalar", civilDesc: "Insoniyat tarixini o‘zgartirgan buyuk davlatlar bilan tanishing.",
    allEras: "Barcha davrlar", ancient: "Qadimgi davr", medieval: "O‘rta asrlar", modern: "Yangi davr",
    cityTitle: "Tarix nafas olgan shaharlar",
    cityDesc: "Qadimiy ko‘chalar, ulug‘vor me’morchilik va asrlar davomida saqlanib qolgan madaniyatlar.",
    warsTitle: "Tarixiy urushlar va voqealar", warsDesc: "Tarix yo‘nalishini o‘zgartirgan muhim voqealar haqida o‘rganing.",
    timelineTitle: "Vaqt bo‘ylab sayohat",
    figuresTitle: "Tarixni yaratgan insonlar", figuresDesc: "Ilm-fan, davlat boshqaruvi va madaniyat rivojiga hissa qo‘shgan buyuk shaxslar.",
    quote: "Tarixni bilmagan xalq kelajagini qura olmaydi.",
    footer: "Tarixni o‘rganing, kelajakni anglang.",
    search: "🔎 Sivilizatsiyani qidirish...", more: "Batafsil ma’lumot ↗"
  },
  ru: {
    nav1: "Цивилизации", nav2: "Города", nav3: "Войны", nav4: "Личности",
    heroTag: "⏳ ОТКРОЙТЕ ТАЙНЫ ПРОШЛОГО",
    heroText: "Тысячелетняя история, великие цивилизации и незабываемые истории человечества в одном месте.",
    explore: "Начать путешествие ↗",
    stat1: "Лет истории", stat2: "Великих цивилизаций", stat3: "Исторических городов", stat4: "Исторических событий",
    civilTitle: "Великие цивилизации", civilDesc: "Познакомьтесь с великими государствами, изменившими историю человечества.",
    allEras: "Все эпохи", ancient: "Древний мир", medieval: "Средние века", modern: "Новое время",
    cityTitle: "Города, хранящие историю",
    cityDesc: "Древние улицы, величественная архитектура и культуры, сохранившиеся на протяжении веков.",
    warsTitle: "Исторические войны и события", warsDesc: "Изучайте важные события, изменившие ход истории.",
    timelineTitle: "Путешествие во времени",
    figuresTitle: "Люди, творившие историю", figuresDesc: "Великие личности, внесшие вклад в науку, управление и культуру.",
    quote: "Народ, не знающий своей истории, не может построить будущее.",
    footer: "Изучайте историю, понимайте будущее.",
    search: "🔎 Поиск цивилизации...", more: "Подробнее ↗"
  },
  en: {
    nav1: "Civilizations", nav2: "Cities", nav3: "Wars", nav4: "Figures",
    heroTag: "⏳ DISCOVER THE SECRETS OF THE PAST",
    heroText: "Thousands of years of history, great civilizations and unforgettable stories of humanity in one place.",
    explore: "Start exploring ↗",
    stat1: "Years of history", stat2: "Great civilizations", stat3: "Historic cities", stat4: "Historic events",
    civilTitle: "Great Civilizations", civilDesc: "Discover the great states that changed human history.",
    allEras: "All eras", ancient: "Ancient world", medieval: "Middle Ages", modern: "Modern era",
    cityTitle: "Cities Where History Lives",
    cityDesc: "Ancient streets, magnificent architecture and cultures preserved through centuries.",
    warsTitle: "Historic Wars & Events", warsDesc: "Learn about important events that changed the course of history.",
    timelineTitle: "Journey Through Time",
    figuresTitle: "People Who Made History", figuresDesc: "Great figures who contributed to science, leadership and culture.",
    quote: "A nation that does not know its history cannot build its future.",
    footer: "Study history, understand the future.",
    search: "🔎 Search civilizations...", more: "Discover more ↗"
  }
};

const cities = [
  ["Samarqand", "O‘zbekiston · 2750+ yil"],
  ["Rim", "Italiya · 2800+ yil"],
  ["Afina", "Gretsiya · 3400+ yil"],
  ["Istanbul", "Turkiya · 2500+ yil"],
  ["Qohira", "Misr · 1000+ yil"],
  ["Buxoro", "O‘zbekiston · 2500+ yil"]
];

const wars = [
  ["1914–1918", "Birinchi jahon urushi", "Dunyoning ko‘plab davlatlarini qamrab olgan va xalqaro siyosatni tubdan o‘zgartirgan urush."],
  ["1939–1945", "Ikkinchi jahon urushi", "Dunyo tarixidagi eng yirik global mojaro. Uning oqibatlari xalqaro hamkorlik va siyosiy xaritaga katta ta’sir ko‘rsatdi."],
  ["1812", "Napoleon yurishi", "Napoleon davridagi harbiy yurishlar Yevropa siyosiy tarixida muhim o‘zgarishlarga sabab bo‘lgan."]
];

const people = [
  ["Amir Temur", "Davlat arbobi va sarkarda", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtfDkwHEyeCki68yN-MVRnXDK1GWSDLYZfZIjCOrB06w&s=10"],
  ["Leonardo da Vinchi", "Rassom va ixtirochi", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr7ieK5PU4zD65q94I493AddXuQg78viide-Z5_xP5uhQUoHxJxr1fktPihGU2yJCR4a7PQ6-4SDcr5m81Za-E74CfyVEEmUSY8MbnbO-ugw&s=10"],
  ["Aristotel", "Faylasuf va olim", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6s7soUUUmYiAKbKemWLdctbH2zAGLNwbqzBWtz-0iYg&s=10"],
  ["Ibn Sino", "Tabib va faylasuf", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXdFjyuuWUYBotxdXhRXOiFFVMXkqTCFOb3xDpOTasQ&s=10"]
];

const timelineData = [
  ["MIL. AVV. 3100", "Misrda ilk sulolaviy davlat shakllandi."],
  ["MIL. AVV. 776", "Qadimgi Olimpiya o‘yinlari an’anasi boshlandi."],
  ["476", "G‘arbiy Rim imperiyasi quladi."],
  ["1370", "Amir Temur Movarounnahrda hokimiyatni egalladi."],
  ["1969", "Insoniyat Oy yuzasiga ilk bor qadam qo‘ydi."]
];

const grid = document.getElementById("civilizationGrid");
const modal = document.getElementById("detailModal");

function renderCivilizations(items = civilizations) {
  grid.innerHTML = items.map((item, index) => `
    <article class="history-card" data-index="${civilizations.indexOf(item)}">
      <div class="card-image"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>
      <div class="card-info">
        <small>${item.category} · ${item.year}</small>
        <h3>${item.name}</h3>
        <p>${item.description.slice(0, 105)}...</p>
        <span class="card-more">${translations[language].more}</span>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".history-card").forEach(card => {
    card.addEventListener("click", () => showDetails(civilizations[Number(card.dataset.index)]));
  });
}

function showDetails(item) {
  document.getElementById("modalImage").src = item.image;
  document.getElementById("modalImage").alt = item.name;
  document.getElementById("modalEra").textContent = `${item.category} · ${item.year}`;
  document.getElementById("modalTitle").textContent = item.name;
  document.getElementById("modalDescription").textContent = item.description;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("searchInput").addEventListener("input", event => {
  const term = event.target.value.toLowerCase();
  const filtered = civilizations.filter(item =>
    item.name.toLowerCase().includes(term) ||
    item.description.toLowerCase().includes(term)
  );
  renderCivilizations(filtered);
});

document.getElementById("eraFilter").addEventListener("change", event => {
  const era = event.target.value;
  const filtered = era === "all" ? civilizations : civilizations.filter(item => item.era === era);
  renderCivilizations(filtered);
});

document.getElementById("cityList").innerHTML = cities.map(city => `
  <div class="city-item"><strong>${city[0]}</strong><span>${city[1]}</span></div>
`).join("");

document.getElementById("warGrid").innerHTML = wars.map(war => `
  <article class="event-card">
    <span>${war[0]}</span><h3>${war[1]}</h3><p>${war[2]}</p>
  </article>
`).join("");

document.getElementById("timeline").innerHTML = timelineData.map(item => `
  <div class="timeline-item"><strong>${item[0]}</strong><p>${item[1]}</p></div>
`).join("");

document.getElementById("peopleGrid").innerHTML = people.map(person => `
  <article class="person-card">
    <img src="${person[2]}" alt="${person[0]}" loading="lazy">
    <div><h3>${person[0]}</h3><p>${person[1]}</p></div>
  </article>
`).join("");

let language = "uz";

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) element.textContent = translations[lang][key];
  });
  document.getElementById("searchInput").placeholder = translations[lang].search;
  renderCivilizations();
}

document.getElementById("language").addEventListener("change", event => {
  setLanguage(event.target.value);
});

const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "🌙" : "☀️";
  localStorage.setItem("historyTheme", isDark ? "dark" : "light");
});

if (localStorage.getItem("historyTheme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "🌙";
}

document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => document.querySelector("nav").classList.remove("open"));
});

renderCivilizations();
