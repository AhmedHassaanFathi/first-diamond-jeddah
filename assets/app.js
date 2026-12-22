(function () {
  const WA = "966500797575";

  /* ---------- translations ---------- */
  const EN = {
    brand: "First Diamond", brandSub: "Serviced Apartments",
    navAbout: "About", navUnits: "Rooms", navAmen: "Amenities", navGallery: "Gallery", navLoc: "Location", navBook: "Book Now",
    heroEyebrow: "As Salamah · Jeddah",
    heroTitle: "Your stay in Jeddah,<br><span>with a touch of luxury</span>",
    heroLead: "Fully furnished rooms and suites, an elegant lobby and attentive service, close to everything you need in Jeddah.",
    heroBook: "Book your stay", heroUnits: "Explore rooms",
    f1n: "3", f1t: "Unit types", f2n: "Daily", f2t: "& monthly", f3t: "Parking",
    chipT: "Elegant rooms", chipS: "Hotel-grade beds & furniture",
    aboutEyebrow: "Welcome", aboutTitle: "Your second home in Jeddah",
    aboutP1: "At <b>First Diamond Serviced Apartments</b> we combine the comfort of an apartment with the services of a hotel. From the red-carpet lobby to your quiet room, everything is designed to make you feel at home.",
    aboutP2: "Whether you are here for business, with family or for a long stay, we offer units of different sizes at daily and monthly rates.",
    c1: "Fully furnished units", c2: "Suites with living room & kitchen", c3: "Elegant lobby & lounges", c4: "Guest parking",
    unitsEyebrow: "Rooms & Suites", unitsTitle: "Choose your perfect stay", unitsLead: "Three unit types, all air-conditioned and fully equipped.",
    u1tag: "Most popular", u1t: "King Room", u1d: "A calm room with a comfortable king bed, ideal for couples and business travellers.",
    u2t: "Twin Room", u2d: "Two separate beds and a work desk, great for friends and colleagues.",
    u3tag: "Family", u3t: "Suite with Living Room & Kitchen", u3d: "Bedroom, sitting area and kitchenette, perfect for families and long stays.",
    uf_king: "King bed", uf_tv: "TV", uf_ac: "A/C", uf_bath: "Private bathroom", uf_twin: "2 beds", uf_desk: "Desk", uf_living: "Living room", uf_kitchen: "Kitchen", uf_fridge: "Fridge",
    bookThis: "Book this unit",
    amenEyebrow: "Amenities & Services", amenTitle: "Everything you need, in one place",
    a1: "Wi-Fi", a2: "Parking", a3: "Elegant lobby", a4: "Kitchen in suites", a5: "A/C in every unit", a6: "TVs", a7: "Housekeeping", a8: "Elevators",
    galEyebrow: "Gallery", galTitle: "A look inside First Diamond",
    fAll: "All", fLobby: "Lobby & Reception", fRooms: "Rooms", fSuites: "Suites", fBuilding: "Building",
    locEyebrow: "Location", locTitle: "As Salamah, Jeddah",
    locLead: "A quiet residential district in north Jeddah, close to main roads, malls and restaurants.",
    addrT: "Address", addr: "Muhammad Abd Reda St, As Salamah, Jeddah 23525", phoneT: "Phone", openMaps: "Open in Google Maps",
    bookEyebrow: "Direct booking", bookTitle: "Book direct — no commissions",
    bookLead: "Pick your dates and unit type, and receive your confirmation and best available rate on WhatsApp within minutes.",
    callUs: "Or call us: <bdi dir=\"ltr\">050 079 7575</bdi>",
    lIn: "Check-in", lOut: "Check-out", lUnit: "Unit type", lGuests: "Guests", lName: "Name", phName: "Your name",
    sendWa: "Send booking request on WhatsApp",
    rights: "First Diamond Serviced Apartments. All rights reserved.",
    altFacade: "First Diamond building facade", altReception: "Reception", altLobby: "Lobby lounge"
  };
  const AR = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { AR[el.dataset.i18n] ??= el.innerHTML; });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { AR[el.dataset.i18nPh] = el.placeholder; });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { AR[el.dataset.i18nAlt] = el.alt; });

  // storage can be blocked (privacy settings, sandboxed previews); the page must still work
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* preference just isn't saved */ } }
  };
  let lang = store.get("fd-lang") || "ar";
  const t = k => (lang === "en" ? EN : AR)[k] ?? AR[k] ?? k;

  function applyLang() {
    const html = document.documentElement;
    html.lang = lang; html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "ع";
    document.title = lang === "ar"
      ? "الماسة الأولى للشقق المخدومة | جدة"
      : "First Diamond Serviced Apartments | Jeddah";
    store.set("fd-lang", lang);
  }
  document.getElementById("langBtn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; applyLang(); });

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const burger = document.getElementById("burger"), links = document.getElementById("navLinks");
  burger.addEventListener("click", () => { burger.classList.toggle("is-open"); links.classList.toggle("is-open"); });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { burger.classList.remove("is-open"); links.classList.remove("is-open"); }));

  /* ---------- gallery ---------- */
  // [file, category, width, height]: the size reserves space before lazy loading, so links below the gallery land correctly
  const photos = [
    ["lobby-red-carpet", "lobby", 958, 1280], ["room-king", "rooms", 1800, 1350], ["suite-panorama", "suites", 1800, 916], ["facade-day", "building", 1350, 1800],
    ["reception", "lobby", 958, 1280], ["bed-detail", "rooms", 1350, 1800], ["suite-living", "suites", 768, 1024], ["lobby-hall", "lobby", 958, 1280],
    ["room-twin", "rooms", 768, 1024], ["lobby-chairs", "lobby", 1350, 1800], ["kitchenette", "suites", 768, 1024], ["room-king-4", "rooms", 1350, 1800],
    ["facade-night", "building", 1800, 810], ["lobby-seating", "lobby", 1350, 1800], ["room-king-2", "rooms", 768, 1024], ["suite-living-2", "suites", 768, 1024],
    ["lobby-lounge", "lobby", 958, 1280], ["bed-detail-2", "rooms", 1350, 1800], ["suite-entry", "suites", 1350, 1800], ["entrance-night", "building", 1350, 1800],
    ["lobby-corridor", "lobby", 1012, 1800], ["room-king-3", "rooms", 768, 1024], ["kitchenette-2", "suites", 1350, 1800], ["room-twin-2", "rooms", 768, 1024],
    ["lobby-sitting", "lobby", 1350, 1800], ["room-king-5", "rooms", 1012, 1800], ["suite-living-3", "suites", 1750, 1800], ["bathroom", "rooms", 1350, 1800],
    ["reception-2", "lobby", 480, 848], ["bed-detail-3", "rooms", 1350, 1800], ["corridor", "building", 1350, 1800], ["parking", "building", 1800, 1350]
  ];
  const masonry = document.getElementById("masonry");
  let visible = [];
  function renderGallery(f) {
    visible = photos.filter(p => f === "all" || p[1] === f);
    masonry.innerHTML = visible.map((p, i) =>
      `<figure data-i="${i}" style="animation-delay:${Math.min(i, 12) * 40}ms"><img src="assets/img/${p[0]}.jpg" width="${p[2]}" height="${p[3]}" alt="" loading="lazy"></figure>`).join("");
  }
  document.getElementById("filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("is-active", x === b));
    renderGallery(b.dataset.f);
  });
  renderGallery("all");

  /* ---------- lightbox ---------- */
  const lb = document.getElementById("lb"), lbImg = document.getElementById("lbImg");
  let cur = 0;
  const show = i => { cur = (i + visible.length) % visible.length; lbImg.src = `assets/img/${visible[cur][0]}.jpg`; };
  const open = i => { show(i); lb.classList.add("is-open"); document.body.style.overflow = "hidden"; };
  const close = () => { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
  masonry.addEventListener("click", e => { const f = e.target.closest("figure"); if (f) open(+f.dataset.i); });
  document.getElementById("lbClose").onclick = close;
  document.getElementById("lbPrev").onclick = () => show(cur - 1);
  document.getElementById("lbNext").onclick = () => show(cur + 1);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });

  /* ---------- booking ---------- */
  const dIn = document.getElementById("dIn"), dOut = document.getElementById("dOut"), unitSel = document.getElementById("unit");
  // local calendar date, not UTC: toISOString() gives yesterday between 00:00 and 03:00 in Saudi Arabia
  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const dayAfter = d => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const today = new Date(); const tmr = dayAfter(today);
  dIn.min = iso(today); dIn.value = iso(today); dOut.min = iso(tmr); dOut.value = iso(tmr);
  dIn.addEventListener("change", () => {
    if (!dIn.value) return;
    const next = dayAfter(new Date(`${dIn.value}T00:00`));
    dOut.min = iso(next); if (dOut.value <= dIn.value) dOut.value = iso(next);
  });
  document.querySelectorAll("[data-book]").forEach(b => b.addEventListener("click", () => {
    unitSel.value = b.dataset.book; document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  }));
  document.getElementById("bookForm").addEventListener("submit", e => {
    e.preventDefault();
    const nights = Math.round((new Date(dOut.value) - new Date(dIn.value)) / 864e5);
    const name = document.getElementById("name").value.trim();
    const g = document.getElementById("guests").value;
    const u = t(unitSel.value);
    const msg = lang === "ar"
      ? `السلام عليكم، أرغب في حجز لدى الماسة الأولى:\n• الوحدة: ${u}\n• الوصول: ${dIn.value}\n• المغادرة: ${dOut.value} (${nights} ليلة)\n• عدد الضيوف: ${g}${name ? `\n• الاسم: ${name}` : ""}`
      : `Hello, I'd like to book at First Diamond:\n• Unit: ${u}\n• Check-in: ${dIn.value}\n• Check-out: ${dOut.value} (${nights} night${nights > 1 ? "s" : ""})\n• Guests: ${g}${name ? `\n• Name: ${name}` : ""}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  document.getElementById("yr").textContent = new Date().getFullYear();
  applyLang();
})();
