(() => {
  const TOUR_DATA = {
    "Paris City Tour.html": {
      title: "Paris City Tour",
      includes: [
        "Private transfers",
        "Premium hotel stays",
        "Guided cultural visits",
        "Daily breakfast",
      ],
      faqs: [
        [
          "Is this tour family friendly?",
          "Yes. The itinerary works for couples, families, and small groups. Child-friendly options are available after booking.",
        ],
        [
          "Can I customize activities?",
          "Yes. You can request itinerary adjustments through support after your booking confirmation.",
        ],
        [
          "Are flights included?",
          "A base flight option is included. You can upgrade airline preference from the booking sidebar.",
        ],
      ],
      hotels: [
        { name: "Le Marais Boutique Hotel", stars: 3, addon: 0 },
        { name: "Hôtel Plaza Athénée", stars: 4, addon: 120 },
        { name: "The Ritz Paris", stars: 5, addon: 280 },
      ],
      reviews: {
        score: 9.2, label: "Wonderful", count: 312,
        categories: { Location: 9.6, Value: 8.8, Activities: 9.3, "Guide Quality": 9.5, Comfort: 9.0 },
        quotes: [
          { name: "Sarah M.", text: "A dreamlike 3 days — the Louvre private tour was worth every penny.", avatar: "S" },
          { name: "James P.", text: "Incredible itinerary, felt completely looked after from arrival to departure.", avatar: "J" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 14, booked24h: 6 },
    },
    "Maldives Tour.html": {
      title: "Maldives Luxury Escape",
      includes: [
        "Seaplane transfer",
        "Resort villa",
        "Ocean activities",
        "Spa access",
      ],
      faqs: [
        [
          "Do I need diving experience?",
          "No. Activities include both beginner-friendly and advanced options.",
        ],
        [
          "What meals are covered?",
          "Daily breakfast is included, plus selected curated dining experiences.",
        ],
        [
          "Is travel insurance required?",
          "It is recommended for international travel and can be added during checkout.",
        ],
      ],
      hotels: [
        { name: "Coral Beach Resort", stars: 3, addon: 0 },
        { name: "Soneva Fushi Villa", stars: 4, addon: 180 },
        { name: "St. Regis Overwater Suite", stars: 5, addon: 420 },
      ],
      reviews: {
        score: 9.6, label: "Exceptional", count: 187,
        categories: { Location: 9.8, Value: 9.2, Activities: 9.5, "Guide Quality": 9.7, Comfort: 9.8 },
        quotes: [
          { name: "Emma L.", text: "The overwater villa was pure magic — waking up to turquoise water every morning.", avatar: "E" },
          { name: "David R.", text: "Best honeymoon experience. The sunset dolphin cruise was unforgettable.", avatar: "D" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1590523278191-995cbcda646b?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 22, booked24h: 9 },
    },
    "Switzerland Tour.html": {
      title: "Swiss Alps Adventure",
      includes: [
        "Scenic rail passes",
        "Guided mountain routes",
        "Thermal relaxation",
        "4-star+ lodging",
      ],
      faqs: [
        [
          "What fitness level is needed?",
          "A moderate fitness level is enough. Optional high-intensity activities are available.",
        ],
        [
          "Is equipment included?",
          "Core gear for listed alpine activities is included in your package.",
        ],
        [
          "Can this run in winter and summer?",
          "Yes. The program runs year-round with seasonal route adjustments.",
        ],
      ],
      hotels: [
        { name: "Alpine Lodge Interlaken", stars: 3, addon: 0 },
        { name: "Beau-Rivage Palace", stars: 4, addon: 150 },
        { name: "The Chedi Andermatt", stars: 5, addon: 340 },
      ],
      reviews: {
        score: 9.4, label: "Superb", count: 204,
        categories: { Location: 9.7, Value: 9.0, Activities: 9.5, "Guide Quality": 9.3, Comfort: 9.2 },
        quotes: [
          { name: "Marcus W.", text: "The Glacier Express ride alone was worth the trip. Absolutely breathtaking.", avatar: "M" },
          { name: "Linda K.", text: "Every detail was perfect — from the alpine meals to the thermal baths.", avatar: "L" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1520531158340-44015069e78e?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 18, booked24h: 7 },
    },
    "Tokyo Tour.html": {
      title: "Tokyo City Escape",
      includes: [
        "Airport pickup",
        "Local host support",
        "Curated dining",
        "Fast rail experiences",
      ],
      faqs: [
        [
          "Do I need to speak Japanese?",
          "No. Local hosts and guides support you throughout your itinerary.",
        ],
        [
          "Is this tour mostly walking?",
          "It combines walking routes with convenient rail and private transfers.",
        ],
        [
          "Can dietary needs be accommodated?",
          "Yes. We can support vegetarian, halal, and allergy-based requirements.",
        ],
      ],
      hotels: [
        { name: "Shinjuku City Hotel", stars: 3, addon: 0 },
        { name: "Park Hyatt Tokyo", stars: 4, addon: 140 },
        { name: "Aman Tokyo", stars: 5, addon: 350 },
      ],
      reviews: {
        score: 9.3, label: "Wonderful", count: 276,
        categories: { Location: 9.4, Value: 9.1, Activities: 9.5, "Guide Quality": 9.2, Comfort: 9.0 },
        quotes: [
          { name: "Yuki A.", text: "The mix of modern Tokyo and traditional temples was perfectly balanced.", avatar: "Y" },
          { name: "Tom B.", text: "Street food tour in Shibuya was the highlight — our guide knew every hidden gem.", avatar: "T" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 11, booked24h: 5 },
    },
    "Dubai Tour.html": {
      title: "Dubai Desert Luxury",
      includes: [
        "Private transfers",
        "City landmark entries",
        "Desert premium camp",
        "Luxury stays",
      ],
      faqs: [
        [
          "Is desert safari private?",
          "You get a premium small-group experience, with private upgrades available.",
        ],
        [
          "What should I wear?",
          "Light comfortable clothing is recommended, plus one evening-smart outfit.",
        ],
        [
          "Does this include Burj Khalifa access?",
          "Yes, selected level entry is included in the itinerary.",
        ],
      ],
      hotels: [
        { name: "Rove Downtown Hotel", stars: 3, addon: 0 },
        { name: "Atlantis The Royal", stars: 4, addon: 200 },
        { name: "Burj Al Arab Suites", stars: 5, addon: 480 },
      ],
      reviews: {
        score: 9.1, label: "Wonderful", count: 341,
        categories: { Location: 9.3, Value: 8.7, Activities: 9.2, "Guide Quality": 9.0, Comfort: 9.4 },
        quotes: [
          { name: "Ahmed K.", text: "The desert camp under the stars was otherworldly. Truly a once-in-a-lifetime experience.", avatar: "A" },
          { name: "Victoria S.", text: "From the souks to the skyline — Dubai exceeded every expectation.", avatar: "V" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1597659840241-37e2b9c2f55f?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 26, booked24h: 11 },
    },
    "Bali Tour.html": {
      title: "Bali Island Retreat",
      includes: [
        "Villa accommodation",
        "Temple tours",
        "Wellness sessions",
        "Beach experiences",
      ],
      faqs: [
        [
          "Is this suitable for honeymoon trips?",
          "Yes. This package is a popular choice for couples and honeymoon travelers.",
        ],
        [
          "Can I add surfing lessons?",
          "Yes. Optional add-ons can be arranged through concierge support.",
        ],
        [
          "Do I need a visa?",
          "Visa requirements depend on nationality; we share guidance after reservation.",
        ],
      ],
      hotels: [
        { name: "Ubud Garden Inn", stars: 3, addon: 0 },
        { name: "Four Seasons Jimbaran", stars: 4, addon: 160 },
        { name: "COMO Shambhala Estate", stars: 5, addon: 380 },
      ],
      reviews: {
        score: 9.5, label: "Exceptional", count: 258,
        categories: { Location: 9.6, Value: 9.3, Activities: 9.4, "Guide Quality": 9.5, Comfort: 9.6 },
        quotes: [
          { name: "Rachel T.", text: "The rice terrace sunrise trek was magical. Our guide made it truly special.", avatar: "R" },
          { name: "Chris N.", text: "Best wellness retreat I've ever experienced. The spa treatments were world-class.", avatar: "C" },
        ],
      },
      gallery: [
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1558005530-a7958896ec60?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&q=80&w=600",
      ],
      urgency: { viewers: 19, booked24h: 8 },
    },
  };

  function getCurrentFileName() {
    const path = window.location.pathname.replace(/\\/g, "/");
    let name = decodeURIComponent(path.substring(path.lastIndexOf("/") + 1));
    // Some servers (e.g. `npx serve`) strip .html — ensure extension is present for TOUR_DATA lookup
    if (name && !name.endsWith(".html")) name += ".html";
    return name;
  }

  function createAccordionItem(question, answer) {
    const item = document.createElement("div");
    item.className =
      "faq-item bg-white border border-gray-100 rounded-2xl overflow-hidden";

    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "faq-trigger w-full flex items-center justify-between text-left px-5 py-4 font-bold text-navy-900 hover:bg-amber-50 transition-colors";
    button.innerHTML = `<span>${question}</span><i class="fas fa-plus text-amber-600 text-sm transition-transform duration-300"></i>`;

    const panel = document.createElement("div");
    panel.className = "faq-panel px-5";
    panel.innerHTML = `<p class="text-slate-500 pb-4">${answer}</p>`;

    button.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      const icon = button.querySelector("i");
      if (icon) {
        icon.classList.toggle("rotate-45", open);
      }
      panel.style.maxHeight = open ? `${panel.scrollHeight + 12}px` : "0px";
    });

    item.appendChild(button);
    item.appendChild(panel);
    return item;
  }

  /* ---------- Hotel Select Injection ---------- */
  function generateStars(count) {
    return (
      '<span class="hotel-stars">' +
      Array(count).fill('<i class="fas fa-star"></i>').join("") +
      "</span>"
    );
  }

  function formatHotelLabel(hotel, rate, symbol) {
    const stars = "★".repeat(hotel.stars);
    if (hotel.addon === 0) return `${hotel.name}  ${stars} (Included)`;
    const amt = (hotel.addon * rate).toLocaleString(undefined, {
      maximumFractionDigits: 0,
    });
    return `${hotel.name}  ${stars} (+${symbol}${amt}/person)`;
  }

  function injectHotelSelect() {
    const currentFile = getCurrentFileName();
    const data = TOUR_DATA[currentFile];
    const slot = document.getElementById("hotelSelectSlot");

    if (
      !data ||
      !data.hotels ||
      !slot ||
      document.getElementById("hotelSelect")
    )
      return;

    const currData = window.getCurrencyData
      ? window.getCurrencyData()
      : { rate: 1, symbol: "$" };

    const wrapper = document.createElement("div");
    wrapper.className = "space-y-2";
    wrapper.innerHTML = `
      <label class="block text-sm font-bold text-navy-900">
        <i class="fas fa-hotel text-amber-500 mr-1"></i> Accommodation
      </label>
    `;

    const select = document.createElement("select");
    select.id = "hotelSelect";
    select.className =
      "w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-navy-800 outline-none transition-all font-medium appearance-none cursor-pointer";

    data.hotels.forEach((hotel, i) => {
      const opt = document.createElement("option");
      opt.value = hotel.addon;
      opt.setAttribute("data-base-addon", hotel.addon);
      opt.setAttribute("data-hotel-name", hotel.name);
      opt.setAttribute("data-hotel-stars", hotel.stars);
      opt.textContent = formatHotelLabel(hotel, currData.rate, currData.symbol);
      if (i === 0) opt.selected = true;
      select.appendChild(opt);
    });

    wrapper.appendChild(select);
    slot.appendChild(wrapper);

    // Fire an event so the page's inline script can bind listeners
    window.dispatchEvent(new CustomEvent("hotelSelectReady"));
  }

  /* ---------- Currency update for hotel labels ---------- */
  window.addEventListener("currencyChanged", (e) => {
    const hotelSelect = document.getElementById("hotelSelect");
    if (!hotelSelect) return;

    const rate = e.detail.data.rate;
    const symbol = e.detail.data.symbol;

    Array.from(hotelSelect.options).forEach((opt) => {
      const addon = parseInt(opt.getAttribute("data-base-addon") || 0);
      const name = opt.getAttribute("data-hotel-name") || "";
      const stars = parseInt(opt.getAttribute("data-hotel-stars") || 3);
      opt.textContent = formatHotelLabel({ name, stars, addon }, rate, symbol);
    });
  });

  function injectUpgradeSection() {
    const currentFile = getCurrentFileName();
    const data = TOUR_DATA[currentFile];
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");

    if (
      !data ||
      !main ||
      !footer ||
      document.getElementById("tourUpgradeSection")
    ) {
      return;
    }

    const section = document.createElement("section");
    section.id = "tourUpgradeSection";
    section.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20";

    const includeItems = data.includes
      .map(
        (item) =>
          `<div class="bg-white rounded-2xl border border-gray-100 px-4 py-4 flex items-center space-x-3 shadow-sm hover-lift" data-aos="fade-up"><i class="fas fa-circle-check text-amber-500"></i><span class="font-semibold text-navy-900">${item}</span></div>`,
      )
      .join("");

    section.innerHTML = `
      <div class="space-y-10">
          <div>
            <span class="text-amber-600 font-bold uppercase tracking-[0.25em] text-xs mb-3 block">Package Perks</span>
            <h3 class="text-3xl font-black text-navy-900 mb-5">What's Included In ${data.title}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${includeItems}</div>
          </div>

          <div>
            <span class="text-amber-600 font-bold uppercase tracking-[0.25em] text-xs mb-3 block">Need To Know</span>
            <h3 class="text-3xl font-black text-navy-900 mb-5">Frequently Asked Questions</h3>
            <div id="tourFaqList" class="space-y-3"></div>
          </div>
      </div>
    `;

    footer.parentNode.insertBefore(section, footer);

    const faqList = section.querySelector("#tourFaqList");
    if (faqList) {
      data.faqs.forEach(([q, a]) =>
        faqList.appendChild(createAccordionItem(q, a)),
      );
    }

    // Re-run shared currency paint so newly injected [data-base-price] nodes are converted too.
    if (window.setCurrency) {
      const code = localStorage.getItem("marvelCurrency") || "USD";
      window.setCurrency(code);
    }
  }

  function upgradeModalAndDateInput() {
    const modal = document.getElementById("paymentModal");
    const closeBtn = document.getElementById("closeModal");
    const dateInput = document.querySelector("input[type='date']");

    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          modal.classList.add("hidden");
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.classList.contains("hidden")) {
          modal.classList.add("hidden");
        }
      });
    }

    closeBtn?.setAttribute("aria-label", "Close payment modal");
  }

  /* ---------- 1. Urgency / Social Proof Banner ---------- */
  function injectUrgencyBanner() {
    const data = TOUR_DATA[getCurrentFileName()];
    const hero = document.querySelector("section.relative.pt-32");
    if (!data || !data.urgency || !hero || document.getElementById("urgencyBanner")) return;

    const u = data.urgency;
    const banner = document.createElement("div");
    banner.id = "urgencyBanner";
    banner.className = "urgency-banner";
    banner.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3">
        <span class="flex items-center gap-2 text-sm font-bold">
          <span class="urgency-pulse"></span>
          <i class="fas fa-eye text-amber-400"></i>
          <span>${u.viewers} people are viewing this tour right now</span>
        </span>
        <span class="hidden sm:inline text-white/30">|</span>
        <span class="flex items-center gap-2 text-sm font-bold">
          <i class="fas fa-fire-flame-curved text-orange-400"></i>
          <span>Booked ${u.booked24h} times in the last 24 hours</span>
        </span>
      </div>
    `;
    hero.insertAdjacentElement("afterend", banner);
  }

  /* ---------- 2. Guest Review Section ---------- */
  function injectReviewSection() {
    const data = TOUR_DATA[getCurrentFileName()];
    const footer = document.querySelector("footer");
    if (!data || !data.reviews || !footer || document.getElementById("reviewSection")) return;

    const r = data.reviews;
    const catBars = Object.entries(r.categories).map(([cat, score]) => {
      const pct = (score / 10) * 100;
      return `
        <div class="flex items-center gap-3">
          <span class="text-sm font-semibold text-slate-600 w-28 shrink-0">${cat}</span>
          <div class="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
            <div class="review-bar h-full rounded-full" style="width:${pct}%"></div>
          </div>
          <span class="text-sm font-black text-navy-900 w-8 text-right">${score}</span>
        </div>`;
    }).join("");

    const quoteCards = r.quotes.map(q => `
      <div class="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover-lift">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-navy-800 to-amber-500 flex items-center justify-center text-white font-black text-sm">${q.avatar}</div>
          <span class="font-bold text-navy-900">${q.name}</span>
        </div>
        <p class="text-slate-600 text-sm leading-relaxed italic">"${q.text}"</p>
      </div>
    `).join("");

    const section = document.createElement("section");
    section.id = "reviewSection";
    section.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20";
    section.innerHTML = `
      <span class="text-amber-600 font-bold uppercase tracking-[0.25em] text-xs mb-3 block">Guest Reviews</span>
      <h3 class="text-3xl font-black text-navy-900 mb-8">What Travelers Say</h3>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <div class="review-score-card bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center">
            <div class="score-badge mx-auto mb-3">${r.score}</div>
            <div class="text-lg font-black text-navy-900 mb-1">${r.label}</div>
            <div class="text-sm text-slate-400">${r.count} verified reviews</div>
          </div>
        </div>
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            ${catBars}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${quoteCards}
          </div>
        </div>
      </div>
    `;

    footer.parentNode.insertBefore(section, footer);
  }

  /* ---------- 3. Enhanced Trust Badges ---------- */
  function enhanceTrustBadges() {
    const data = TOUR_DATA[getCurrentFileName()];
    if (!data) return;

    // Find existing trust badge container (the mt-8 space-y-4 div after the form)
    const bookingForm = document.getElementById("bookingForm");
    if (!bookingForm) return;
    const trustDiv = bookingForm.parentElement.querySelector(".mt-8.space-y-4");
    if (!trustDiv || trustDiv.dataset.enhanced) return;

    trustDiv.dataset.enhanced = "true";

    // Add new trust items
    const extraBadges = [
      { icon: "fas fa-bolt", color: "text-blue-500", text: "Instant confirmation" },
      { icon: "fas fa-lock", color: "text-navy-800", text: "256-bit SSL encryption" },
      { icon: "fas fa-wallet", color: "text-purple-500", text: "No payment required today" },
    ];

    extraBadges.forEach(b => {
      const div = document.createElement("div");
      div.className = "flex items-center text-sm text-slate-500";
      div.innerHTML = `<i class="${b.icon} ${b.color} mr-2"></i><span>${b.text}</span>`;
      trustDiv.appendChild(div);
    });
  }

  /* ---------- 4. Sticky Mobile Booking Bar ---------- */
  function injectStickyMobileBar() {
    const data = TOUR_DATA[getCurrentFileName()];
    if (!data || document.getElementById("stickyMobileBar")) return;

    const priceEl = document.querySelector("[data-base-price]");
    if (!priceEl) return;

    const basePrice = priceEl.getAttribute("data-base-price");
    const currData = window.getCurrencyData ? window.getCurrencyData() : { rate: 1, symbol: "$" };
    const formatted = `${currData.symbol}${Math.round(basePrice * currData.rate).toLocaleString()}`;

    const bar = document.createElement("div");
    bar.id = "stickyMobileBar";
    bar.className = "sticky-mobile-bar";
    bar.innerHTML = `
      <div class="flex items-center justify-between px-4 py-3">
        <div>
          <span class="text-xs text-slate-400 font-bold uppercase block">From</span>
          <span class="sticky-bar-price text-xl font-black text-navy-900">${formatted}</span>
          <span class="text-xs text-slate-400">/person</span>
        </div>
        <button onclick="document.getElementById('bookingForm').scrollIntoView({behavior:'smooth'})" 
                class="bg-amber-500 hover:bg-amber-600 text-white font-black px-6 py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95">
          <i class="fas fa-bolt mr-1"></i> Book Now
        </button>
      </div>
    `;
    document.body.appendChild(bar);

    // Show/hide based on sidebar visibility
    const sidebar = document.querySelector(".lg\\:sticky.lg\\:top-28");
    if (sidebar) {
      const observer = new IntersectionObserver(([entry]) => {
        bar.classList.toggle("sticky-bar-hidden", entry.isIntersecting);
      }, { threshold: 0.1 });
      observer.observe(sidebar);
    }

    // Update price when currency changes
    window.addEventListener("currencyChanged", (e) => {
      const { rate, symbol } = e.detail.data;
      const f = `${symbol}${Math.round(basePrice * rate).toLocaleString()}`;
      bar.querySelector(".sticky-bar-price").textContent = f;
    });
  }

  /* ---------- 5. Photo Gallery Showcase + Lightbox ---------- */
  function injectPhotoGallery() {
    const data = TOUR_DATA[getCurrentFileName()];
    const hero = document.querySelector("section.relative.pt-32");
    if (!data || !data.gallery || !hero || document.getElementById("galleryGrid")) return;

    const imgs = data.gallery;
    const main = document.querySelector("main");
    if (!main) return;

    // We'll map nice titles for the gallery images based on tour type
    const galleryTitles = [
      "Signature Landmark",
      "Hidden Gem",
      "Local Culture",
      "Luxury Stay",
      "Breathtaking View"
    ];

    const gallerySection = document.createElement("div");
    gallerySection.id = "galleryGrid";
    gallerySection.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 mb-16 relative z-30";
    
    let gridHTML = `<div class="gallery-grid">`;
    
    // First 5 images follow the asymmetrical grid
    imgs.slice(0, 5).forEach((img, idx) => {
      let gridClass = "gallery-item";
      if (idx === 0) gridClass += " main";
      if (idx === 3) gridClass += " wide";
      
      const title = galleryTitles[idx] || "Gallery View";
      
      gridHTML += `
        <div class="${gridClass}" data-idx="${idx}" data-aos="fade-up" data-aos-delay="${idx * 100}">
          <img src="${img}" alt="${data.title} - ${title}" class="w-full h-full object-cover">
          <div class="gallery-overlay">
            <div class="overlay-content">
              <span class="text-amber-400 text-xs font-black uppercase tracking-widest mb-1 block">Explorer Discovery</span>
              <h4 class="text-white font-bold text-lg">${title}</h4>
            </div>
          </div>
          ${idx === 4 && imgs.length > 5 ? `
            <div class="gallery-more-count">
              <i class="fas fa-images text-2xl mb-2"></i>
              <span class="font-black text-xl">+${imgs.length - 5}</span>
            </div>
          ` : ""}
        </div>
      `;
    });
    
    gridHTML += `</div>`;
    gallerySection.innerHTML = gridHTML;

    main.parentNode.insertBefore(gallerySection, main);

    // Lightbox
    const lightbox = document.createElement("div");
    lightbox.id = "galleryLightbox";
    lightbox.className = "gallery-lightbox";
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close gallery"><i class="fas fa-times"></i></button>
      <button class="lightbox-nav lightbox-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="Gallery photo">
        <div class="lightbox-caption">
          <h5 class="lightbox-title text-white font-bold text-xl mb-1"></h5>
          <p class="lightbox-count text-white/50 text-sm font-medium"></p>
        </div>
      </div>
      <button class="lightbox-nav lightbox-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
    `;
    document.body.appendChild(lightbox);

    let currentIdx = 0;
    const lbImg = lightbox.querySelector(".lightbox-img");
    const lbTitle = lightbox.querySelector(".lightbox-title");
    const lbCount = lightbox.querySelector(".lightbox-count");

    function showSlide(idx) {
      currentIdx = ((idx % imgs.length) + imgs.length) % imgs.length;
      lbImg.style.opacity = "0";
      lbImg.style.transform = "scale(0.95)";
      
      setTimeout(() => {
        lbImg.src = imgs[currentIdx];
        lbTitle.textContent = galleryTitles[currentIdx] || "Gallery View";
        lbCount.textContent = `Moment ${currentIdx + 1} of ${imgs.length}`;
        lbImg.style.opacity = "1";
        lbImg.style.transform = "scale(1)";
      }, 200);
    }

    function openLightbox(idx) {
      showSlide(idx);
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("active");
      document.body.style.overflow = "";
    }

    gallerySection.querySelectorAll("[data-idx]").forEach(el => {
      el.addEventListener("click", () => openLightbox(parseInt(el.dataset.idx)));
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showSlide(currentIdx - 1));
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => showSlide(currentIdx + 1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIdx - 1);
      if (e.key === "ArrowRight") showSlide(currentIdx + 1);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectHotelSelect();
    injectUpgradeSection();
    upgradeModalAndDateInput();
    injectUrgencyBanner();
    injectReviewSection();
    enhanceTrustBadges();
    injectStickyMobileBar();
    injectPhotoGallery();
  });
})();
