// ---- Your contact details: fill these in and they appear on the site automatically ----
const PROFILE = {
  email: "marfathzabi@gmail.com",
  phone: "+91 90194 88224",
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  github: "https://github.com/ARFATHZABI00",
};

// Contact cards
const cards = document.getElementById("contactCards");
const items = [
  PROFILE.email && { label: "Email", value: PROFILE.email, href: "mailto:" + PROFILE.email },
  PROFILE.phone && { label: "Phone", value: PROFILE.phone, href: "tel:" + PROFILE.phone.replace(/\s/g, "") },
  PROFILE.linkedin && { label: "LinkedIn", value: PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: PROFILE.linkedin },
  PROFILE.github && { label: "GitHub", value: PROFILE.github.replace(/^https?:\/\//, ""), href: PROFILE.github },
].filter(Boolean);
for (const item of items) {
  const a = document.createElement("a");
  a.className = "contact-card";
  a.href = item.href;
  if (item.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  a.innerHTML = "<strong></strong><span></span>";
  a.querySelector("strong").textContent = item.label;
  a.querySelector("span").textContent = item.value;
  cards.appendChild(a);
}

// Contact form: opens the visitor's email app if an email is set
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const from = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  if (PROFILE.email) {
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + from + ")");
    window.location.href = "mailto:" + PROFILE.email + "?subject=" + encodeURIComponent("Portfolio message from " + name) + "&body=" + body;
  }
  document.getElementById("formStatus").textContent = `Thanks, ${name}! Your message has been received.`;
  this.reset();
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));
