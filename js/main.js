/* ===================================================================
   Charlie's Best Tours PV — Concept Site Logic
   NOTE FOR CARLOS/EDITOR: Tour data (prices, durations, descriptions,
   payment links) lives in the TOURS array below. Edit values there —
   the cards, filters, and booking modal all render from this one list.
=================================================================== */

const TOURS = [
  {
    id: "waterfall-snorkel",
    category: "water",
    badge: "Best Seller",
    badgeClass: "",
    title: "Snorkel, Beach & Waterfall Tour",
    tagline: "Los Arcos · Las Ánimas · Quimixto",
    desc: "A full-day boat adventure: snorkel the Los Arcos sea arches, relax on gorgeous Las Ánimas beach with lunch included, and hike to a jungle waterfall at Quimixto.",
    highlights: ["Round-trip boat from Puerto Vallarta", "Snorkel gear & kayaks included", "Beach lunch + open bar on board", "Optional waterfall hike"],
    duration: "≈ 8 hours",
    priceAdult: 89, priceChild: 65,
    img: "media/img/waterfall-tour-flyer.jpg",
    video: null,
    payLink: "https://buy.stripe.com/REPLACE_ME_waterfall",
    slots: ["9:15 AM Check-in", "10:00 AM Departure"]
  },
  {
    id: "canam-jungle",
    category: "land",
    badge: "Adrenaline",
    badgeClass: "alt",
    title: "CanAm / UTV Jungle Off-Road",
    tagline: "Wild Treks Adventures",
    desc: "Grab the wheel of a Can-Am off-road buggy and tear through jungle trails, river crossings and mountain backroads above the bay. Guided convoy, all skill levels welcome.",
    highlights: ["2 & 4-seater Can-Am UTVs available", "Guided jungle & river-crossing route", "Goggles, helmet & bandana included", "Hotel pickup available"],
    duration: "≈ 3 hours",
    priceAdult: 120, priceChild: null,
    img: "media/img/canam-2-poster.jpg",
    video: "media/video/canam-2.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_canam",
    slots: ["9:00 AM", "1:00 PM"]
  },
  {
    id: "zipline-canopy",
    category: "land",
    badge: "Family Fun",
    badgeClass: "alt2",
    title: "Zipline Canopy Adventure",
    tagline: "Nogalito Canopy Tour",
    desc: "Soar above the jungle canopy on a circuit of ziplines through the hills of Nogalito. A rush of adrenaline with jaw-dropping views of the Sierra Madre and the bay.",
    highlights: ["Multiple zipline cables & platforms", "Certified safety gear & guides", "Great for first-timers & families", "Bring water shoes / sneakers"],
    duration: "≈ 3 hours",
    priceAdult: 69, priceChild: 55,
    img: "media/img/zipline-poster.jpg",
    video: "media/video/zipline.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_zipline",
    slots: ["9:00 AM", "12:00 PM", "3:00 PM"]
  },
  {
    id: "marietas-islands",
    category: "water",
    badge: "Nature",
    badgeClass: "alt2",
    title: "Islas Marietas Snorkel Cruise",
    tagline: "Hidden Beach & Marine Park",
    desc: "Cruise out to the Marietas Islands National Park — snorkel with colorful reef fish, spot sea turtles and seabirds, and admire the famous Hidden Beach from the water.",
    highlights: ["Marine park entry & snorkel gear", "Wildlife & bird-watching stops", "Light snacks & drinks on board", "Small group catamaran"],
    duration: "≈ 6 hours",
    priceAdult: 99, priceChild: 75,
    img: "media/img/marietas-poster.jpg",
    video: "media/video/marietas-islands.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_marietas",
    slots: ["8:30 AM Departure"]
  },
  {
    id: "sunset-bay-cruise",
    category: "water",
    badge: "Romantic",
    badgeClass: "",
    title: "Sunset Bay Cruise",
    tagline: "Banderas Bay Catamaran",
    desc: "Sail along the Malecón and golden-sand coastline as the sun dips behind the Sierra Madre. Open bar, music and unbeatable photo ops over Banderas Bay.",
    highlights: ["Open bar & light appetizers", "Live or DJ music on board", "Prime sunset photo opportunities", "Great for couples & groups"],
    duration: "≈ 2.5 hours",
    priceAdult: 59, priceChild: 39,
    img: "media/img/bay-cruise-poster.jpg",
    video: "media/video/bay-cruise.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_sunset",
    slots: ["5:30 PM", "6:00 PM (seasonal)"]
  },
  {
    id: "pirate-ship",
    category: "water",
    badge: "Kids Love It",
    badgeClass: "alt",
    title: "Pirate Ship Dinner & Show Cruise",
    tagline: "Evening Show Aboard a Galleon",
    desc: "Set sail aboard an authentic-style pirate galleon for a swashbuckling evening of live shows, dinner, dancing and family entertainment across Banderas Bay.",
    highlights: ["Themed pirate crew & live show", "Dinner & drinks included", "Games and dancing for kids", "Photo-worthy ship decor"],
    duration: "≈ 4 hours",
    priceAdult: 85, priceChild: 55,
    img: "media/img/pirateship-poster.jpg",
    video: "media/video/pirate-ship.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_pirate",
    slots: ["6:00 PM Boarding"]
  },
  {
    id: "yacht-charter",
    category: "water",
    badge: "Private",
    badgeClass: "",
    title: "Private Yacht Charter & Sport Fishing",
    tagline: "\"Lobos del Mar\" — Hatteras 60ft",
    desc: "Charter a private sport-fishing yacht for the day — chase marlin, dorado and tuna offshore, or simply cruise the bay in comfort with your own crew.",
    highlights: ["Private charter, up to 8–10 guests", "Captain, crew & fishing tackle included", "Bring your catch back for dinner", "Custom itineraries available"],
    duration: "4–8 hours",
    priceAdult: 650, priceChild: null,
    priceUnit: "boat",
    img: "media/img/yacht-poster.jpg",
    video: "media/video/yacht-charter.mp4",
    payLink: "https://buy.stripe.com/REPLACE_ME_yacht",
    slots: ["Half-day (4 hr)", "Full-day (8 hr)"]
  },
  {
    id: "dolphin-family",
    category: "family",
    badge: "Family Fun",
    badgeClass: "alt2",
    title: "Dolphin & Family Beach Day",
    tagline: "Bay Wildlife Watching + Beach",
    desc: "A relaxed, family-friendly outing on the bay to look for wild dolphins in their natural habitat, followed by beach time with food and drinks for the whole crew.",
    highlights: ["Wild dolphin watching on the bay", "Beach club time included", "Kid-friendly pace & crew", "Great for grandparents & little ones"],
    duration: "≈ 5 hours",
    priceAdult: 75, priceChild: 55,
    img: null,
    video: null,
    payLink: "https://buy.stripe.com/REPLACE_ME_dolphin",
    slots: ["9:00 AM", "1:00 PM"]
  },
  {
    id: "parasailing-beach",
    category: "family",
    badge: "Beach Fun",
    badgeClass: "alt",
    title: "Parasailing & Beach Watersports",
    tagline: "Banderas Bay Beach Club",
    desc: "Get airborne over the bay with a tandem or solo parasail flight, then cool off with banana boat rides, jet skis and a full afternoon at the beach club.",
    highlights: ["Parasail flight (solo or tandem)", "Banana boat & watersports add-ons", "Beach loungers & shade included", "Flexible flight times all day"],
    duration: "15–30 min flight + beach time",
    priceAdult: 55, priceChild: null,
    img: null,
    video: null,
    payLink: "https://buy.stripe.com/REPLACE_ME_parasail",
    slots: ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"]
  }
];

const money = n => `$${n.toLocaleString('en-US')}`;

/* ---------------- Render tour cards ---------------- */
function renderTours(filter = "all"){
  const grid = document.getElementById("tourGrid");
  grid.innerHTML = "";
  TOURS.filter(t => filter === "all" || t.category === filter).forEach(t => {
    const card = document.createElement("div");
    card.className = "tour-card";
    const priceLabel = t.priceUnit === "boat" ? "per boat" : "per adult";
    const imgSrc = t.img || "media/img/waterfall-tour-flyer.jpg";
    card.innerHTML = `
      <div class="tour-media">
        <img src="${imgSrc}" alt="${t.title}" loading="lazy">
        <span class="tour-badge ${t.badgeClass}">${t.badge}</span>
        <span class="tour-duration">${t.duration}</span>
        ${t.video ? `<div class="play-hint"><span>▶</span></div>` : ""}
      </div>
      <div class="tour-body">
        <div class="tour-tagline">${t.tagline}</div>
        <h3>${t.title}</h3>
        <p class="tour-desc">${t.desc}</p>
        <div class="tour-meta">
          <div class="tour-price">
            <span class="from">From</span>
            <span class="amount">${money(t.priceAdult)} <small>${priceLabel}</small></span>
          </div>
          <div class="stars">★★★★★</div>
        </div>
        <div class="tour-actions">
          ${t.video ? `<button class="btn btn-outline-teal btn-sm preview-btn" style="border:2px solid var(--pv-teal);color:var(--pv-teal);background:none;flex:.6" data-video="${t.video}" data-title="${t.title}">Preview</button>` : ""}
          <button class="btn btn-primary btn-sm book-btn" data-id="${t.id}">Check Availability</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------------- Filter buttons ---------------- */
document.addEventListener("click", e => {
  if (e.target.matches(".filter-btn")){
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    renderTours(e.target.dataset.filter);
  }
});

/* ---------------- Booking modal / calendar ---------------- */
let currentTour = null;
let calDate = new Date();
let selectedDate = null;
let selectedSlot = null;
let guests = { adult: 2, child: 0 };

const modalOverlay = document.getElementById("bookingModal");
const modalHero = document.getElementById("modalHero");
const modalTitle = document.getElementById("modalTourTitle");
const modalTag = document.getElementById("modalTourTag");
const modalHighlights = document.getElementById("modalHighlights");
const slotRow = document.getElementById("slotRow");
const guestAdultSpan = document.getElementById("guestAdultCount");
const guestChildSpan = document.getElementById("guestChildCount");
const childRow = document.getElementById("childRow");
const summaryDate = document.getElementById("summaryDate");
const summarySlot = document.getElementById("summarySlot");
const summaryGuests = document.getElementById("summaryGuests");
const summaryTotal = document.getElementById("summaryTotal");
const payBtn = document.getElementById("payBtn");

function openBooking(id){
  const t = TOURS.find(x => x.id === id);
  if (!t) return;
  currentTour = t;
  selectedDate = null; selectedSlot = null;
  guests = { adult: t.priceUnit === "boat" ? 1 : 2, child: 0 };
  calDate = new Date();

  modalHero.style.backgroundImage = `url('${t.img || "media/img/waterfall-tour-flyer.jpg"}')`;
  modalTitle.textContent = t.title;
  modalTag.textContent = `${t.tagline} · ${t.duration}`;
  modalHighlights.innerHTML = t.highlights.map(h => `<li>${h}</li>`).join("");

  slotRow.innerHTML = t.slots.map(s => `<button class="slot-btn" data-slot="${s}">${s}</button>`).join("");

  childRow.style.display = t.priceUnit === "boat" ? "none" : "flex";
  guestAdultSpan.textContent = guests.adult;
  guestChildSpan.textContent = guests.child;

  buildCalendar();
  updateSummary();
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeBooking(){
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

function buildCalendar(){
  const grid = document.getElementById("calGrid");
  const monthLabel = document.getElementById("calMonthLabel");
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  monthLabel.textContent = calDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const first = new Date(year, month, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);

  let html = ["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => `<div class="dow">${d}</div>`).join("");
  for (let i = 0; i < startDow; i++) html += `<div class="cal-day blank"></div>`;

  for (let d = 1; d <= daysInMonth; d++){
    const thisDate = new Date(year, month, d);
    const isPast = thisDate < today;
    const iso = thisDate.toISOString().slice(0,10);
    const isSel = selectedDate === iso;
    html += `<div class="cal-day ${isPast ? "past" : ""} ${isSel ? "selected" : ""}" data-date="${isPast ? "" : iso}">${d}</div>`;
  }
  grid.innerHTML = html;
}

document.getElementById("calPrev").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() - 1); buildCalendar(); });
document.getElementById("calNext").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() + 1); buildCalendar(); });

document.getElementById("calGrid").addEventListener("click", e => {
  const day = e.target.closest(".cal-day");
  if (!day || !day.dataset.date) return;
  selectedDate = day.dataset.date;
  buildCalendar();
  updateSummary();
});

slotRow.addEventListener("click", e => {
  if (!e.target.matches(".slot-btn")) return;
  selectedSlot = e.target.dataset.slot;
  slotRow.querySelectorAll(".slot-btn").forEach(b => b.classList.remove("selected"));
  e.target.classList.add("selected");
  updateSummary();
});

document.querySelectorAll("[data-step]").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    const dir = parseInt(btn.dataset.step, 10);
    const min = type === "adult" ? 1 : 0;
    guests[type] = Math.max(min, Math.min(20, guests[type] + dir));
    guestAdultSpan.textContent = guests.adult;
    guestChildSpan.textContent = guests.child;
    updateSummary();
  });
});

function updateSummary(){
  if (!currentTour) return;
  const t = currentTour;
  summaryDate.textContent = selectedDate ? new Date(selectedDate + "T00:00:00").toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' }) : "Select a date";
  summarySlot.textContent = selectedSlot || "Select a time";

  let total, guestText;
  if (t.priceUnit === "boat"){
    total = t.priceAdult;
    guestText = `${guests.adult} charter (up to group size)`;
  } else {
    total = guests.adult * t.priceAdult + guests.child * (t.priceChild || 0);
    guestText = `${guests.adult} adult${guests.adult !== 1 ? "s" : ""}` + (guests.child ? `, ${guests.child} child${guests.child !== 1 ? "ren" : ""}` : "");
  }
  summaryGuests.textContent = guestText;
  summaryTotal.textContent = money(total);

  const params = new URLSearchParams({
    tour: t.title, date: selectedDate || "", time: selectedSlot || "",
    adults: guests.adult, children: guests.child, total
  });
  payBtn.href = `${t.payLink}?${params.toString()}`;
  payBtn.classList.toggle("disabled", !(selectedDate && selectedSlot));
}

document.addEventListener("click", e => {
  if (e.target.matches(".book-btn")) openBooking(e.target.dataset.id);
  if (e.target.matches("#modalCloseBtn") || e.target === modalOverlay) closeBooking();
});

payBtn.addEventListener("click", e => {
  if (!(selectedDate && selectedSlot)){
    e.preventDefault();
    alert("Please choose a date and a time slot before continuing to payment.");
  }
});

/* ---------------- Video preview / lightbox ---------------- */
const lightbox = document.getElementById("lightbox");
const lightboxBody = document.getElementById("lightboxBody");

function openLightboxVideo(src, title){
  lightboxBody.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
  lightbox.classList.add("open");
}
function openLightboxImage(src){
  lightboxBody.innerHTML = `<img src="${src}" alt="">`;
  lightbox.classList.add("open");
}
document.addEventListener("click", e => {
  if (e.target.matches(".preview-btn")){
    openLightboxVideo(e.target.dataset.video, e.target.dataset.title);
  }
  const gi = e.target.closest(".gallery-item");
  if (gi){
    if (gi.dataset.video) openLightboxVideo(gi.dataset.video);
    else if (gi.dataset.img) openLightboxImage(gi.dataset.img);
  }
  if (e.target.matches("#lightboxClose") || e.target === lightbox){
    lightbox.classList.remove("open");
    lightboxBody.innerHTML = "";
  }
});

/* ---------------- Gallery render ---------------- */
const GALLERY = [
  { video: "media/video/marietas-islands.mp4", img: "media/img/marietas-poster.jpg", label: "Islas Marietas", big: true },
  { video: "media/video/catamaran-open-water.mp4", img: "media/img/catamaran-poster.jpg", label: "Open-Water Cruising" },
  { video: "media/video/zipline.mp4", img: "media/img/zipline-poster.jpg", label: "Zipline Canopy" },
  { video: "media/video/canam-1.mp4", img: "media/img/canam-1-poster.jpg", label: "Jungle Off-Road" },
  { video: "media/video/pirate-ship.mp4", img: "media/img/pirateship-poster.jpg", label: "Pirate Ship Nights" },
  { video: "media/video/bay-cruise.mp4", img: "media/img/bay-cruise-poster.jpg", label: "Banderas Bay Cruise" },
  { img: "media/img/waterfall-tour-flyer.jpg", label: "Waterfall & Snorkel Tour" },
  { video: "media/video/yacht-charter.mp4", img: "media/img/yacht-poster.jpg", label: "Private Yacht Charter" },
];

function renderGallery(){
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = GALLERY.map(g => `
    <div class="gallery-item ${g.big ? "big" : ""}" ${g.video ? `data-video="${g.video}"` : `data-img="${g.img}"`}>
      <img src="${g.img}" alt="${g.label}" loading="lazy">
      <div class="g-icon">${g.video ? "▶" : "🔍"}</div>
      <div class="g-label">${g.label}</div>
    </div>
  `).join("");
}

/* ---------------- FAQ accordion ---------------- */
document.addEventListener("click", e => {
  const q = e.target.closest(".faq-q");
  if (!q) return;
  const item = q.closest(".faq-item");
  const wasOpen = item.classList.contains("open");
  document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
  if (!wasOpen) item.classList.add("open");
});

/* ---------------- Header / nav ---------------- */
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

/* ---------------- Concept ribbon dismiss ---------------- */
const ribbon = document.getElementById("conceptRibbon");
if (ribbon){
  document.getElementById("ribbonClose").addEventListener("click", () => ribbon.remove());
}

/* ---------------- Init ---------------- */
renderTours();
renderGallery();
