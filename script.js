// MovePack — practice moving service website (sample data only)

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// ---- Services with filter ----
const services = [
  { icon: "🏠", name: "Home Moving", category: "home", desc: "Complete house shifting with careful furniture handling and room-wise placement.", price: 18000 },
  { icon: "🏢", name: "Office Relocation", category: "office", desc: "Desks, computers and files moved after hours so your team loses no working time.", price: 45000 },
  { icon: "📦", name: "Packing Service", category: "extra", desc: "Boxes, bubble wrap and labels for every room, packed by trained staff.", price: 8000 },
  { icon: "🛋️", name: "Furniture Moving", category: "home", desc: "Sofas, beds and wardrobes dismantled, moved and reassembled at the new place.", price: 12000 },
  { icon: "🖥️", name: "IT Equipment Moving", category: "office", desc: "Anti-static packing and labelled cables for computers and servers.", price: 25000 },
  { icon: "🏬", name: "Storage Space", category: "extra", desc: "Clean, secure sample storage space by the month, with easy access.", price: 15000 },
  { icon: "🚚", name: "City to City Move", category: "home", desc: "Long-distance moving between cities with a dedicated truck.", price: 65000 },
  { icon: "🧹", name: "Move-out Cleaning", category: "extra", desc: "Deep cleaning of your old home so the handover stays stress-free.", price: 10000 }
];

const grid = document.getElementById("serviceGrid");
const emptyMsg = document.getElementById("serviceEmpty");
const fmt = (n) => "PKR " + n.toLocaleString("en-PK");

function renderServices(filter) {
  const list = services.filter((s) => filter === "all" || s.category === filter);
  grid.innerHTML = list.map((s) => `
    <article class="card">
      <div class="icon">${s.icon}</div>
      <span class="tag">${s.category}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <p class="from">From ${fmt(s.price)} <small>(sample)</small></p>
    </article>`).join("");
  emptyMsg.hidden = list.length > 0;
}
renderServices("all");

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderServices(chip.dataset.filter);
  });
});

// ---- Quote calculator ----
const basePrices = { studio: 12000, "2bed": 22000, "3bed": 32000, "4bed": 45000, office: 55000 };
const sizeLabels = { studio: "Studio / 1 room", "2bed": "2 bedroom home", "3bed": "3 bedroom home", "4bed": "4+ bedroom home", office: "Small office" };

function updateQuote() {
  const size = document.getElementById("homeSize").value;
  const distance = Math.max(0, Number(document.getElementById("distance").value) || 0);
  const floor = Math.max(0, Number(document.getElementById("floor").value) || 0);
  const lines = [];
  let total = basePrices[size];
  lines.push([`Base (${sizeLabels[size]})`, basePrices[size]]);

  const distanceCost = distance * 120;
  if (distanceCost > 0) { lines.push([`Distance (${distance} km)`, distanceCost]); total += distanceCost; }

  const floorCost = floor * 1500;
  if (floorCost > 0) { lines.push([`Floor carry (floor ${floor})`, floorCost]); total += floorCost; }

  if (document.getElementById("packing").checked) {
    const packing = Math.round(basePrices[size] * 0.35);
    lines.push(["Full packing service", packing]); total += packing;
  }
  if (document.getElementById("storage").checked) {
    lines.push(["Storage (1 month)", 15000]); total += 15000;
  }
  if (document.getElementById("insurance").checked) {
    const insurance = Math.round(total * 0.05);
    lines.push(["Moving insurance (5%)", insurance]); total += insurance;
  }

  document.getElementById("quotePrice").textContent = fmt(total);
  document.getElementById("quoteBreakdown").innerHTML =
    lines.map(([label, value]) => `<li><span>${label}</span><strong>${fmt(value)}</strong></li>`).join("");
}
document.getElementById("calcForm").addEventListener("input", updateQuote);
updateQuote();

// ---- Booking form validation ----
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.getElementById("bookingMsg");
  const name = document.getElementById("bkName").value.trim();
  const phone = document.getElementById("bkPhone").value.replace(/[\s-]/g, "");
  const from = document.getElementById("bkFrom").value.trim();
  const to = document.getElementById("bkTo").value.trim();
  const date = document.getElementById("bkDate").value;

  const fail = (text) => { msg.textContent = text; msg.className = "form-msg error"; };
  if (name.length < 3) return fail("Please enter your full name.");
  if (!/^(\+92|0)3\d{9}$/.test(phone)) return fail("Please enter a valid mobile number, e.g. 0300 1234567.");
  if (!from || !to) return fail("Please tell us where you are moving from and to.");
  if (from.toLowerCase() === to.toLowerCase()) return fail("Moving from and moving to cannot be the same place.");
  if (!date) return fail("Please choose your move date.");
  if (new Date(date) < new Date(new Date().toDateString())) return fail("Move date cannot be in the past.");

  msg.textContent = `Thanks ${name}! Your sample booking request for ${date} is noted. (Practice form — nothing was sent.)`;
  msg.className = "form-msg success";
  e.target.reset();
});

// ---- FAQ accordion ----
const faqs = [
  ["How early should I book?", "For sample planning, booking 5–7 days ahead gives you the best choice of dates. Same-day city moves may also be possible."],
  ["Do you bring packing material?", "Yes — boxes, tape, bubble wrap and labels are included in the packing service."],
  ["What if something breaks?", "The optional insurance add-on in the calculator shows how cover is priced. This is sample data for practice only."],
  ["Can you move on weekends?", "Yes, weekend moves are available in this sample schedule at no extra charge."]
];
document.getElementById("faqList").innerHTML = faqs.map(([q, a]) => `
  <div class="faq-item">
    <button class="faq-q" type="button">${q}<span class="chev">▾</span></button>
    <div class="faq-a"><p>${a}</p></div>
  </div>`).join("");

document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});
