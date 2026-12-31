// Shortcut helper so we can write $("main") instead of document.getElementById("main")
const $ = id => document.getElementById(id);

// Navigation pages and their display names
const pages = { home: "Home", story: "My Story", recipes: "Recipe Directory", contact: "Contact Me" };

// Recipe categories used for filtering
const groups = { breakfast: "Breakfast", lunch: "Lunch & dinner", dessert: "Dessert" };

// Instagram profile link in the footer
const INSTAGRAM_URL = "https://www.instagram.com/lifedeservesliving/?__pwa=1#";

// Turns a multi-line string (ingredients or steps) into HTML <li> list items
const lines = t => t.trim().split("\n").map(x => `<li class="anim">${x}</li>`).join("");

// Generates the HTML for a single recipe article
const recipe = r => `<article>
  <h2 class="anim">${r.name}</h2>
  <img class="anim" src="images/${r.photo}" alt="${r.name}" loading="lazy">
  <p class="anim">Allergens: ${r.allergens}</p>
  <h3 class="anim">Ingredients</h3><ul>${lines(r.ingredients)}</ul>
  <h3 class="anim">How to make it</h3><ol>${lines(r.steps)}</ol>
</article>`;

// Wraps content inside a clickable link pointing to that specific recipe's hash URL
const link = (r, inner) => `<a href="#recipe-${RECIPES.indexOf(r)}">${inner}</a>`;

// Builds the horizontal scrolling photo strip on the homepage (tripled for infinite loop feel)
const strip = () => {
  const set = RECIPES.map(r => link(r, `<img src="images/${r.photo}" alt="${r.name}"><span>${r.name}</span>`)).join("");
  return `<div class="gallery"><button class="arrow prev" aria-label="Previous dish">‹</button><div class="strip">${set + set + set}</div><button class="arrow next" aria-label="Next dish">›</button></div>`;
};

// Handles the infinite scroll loop, center-image highlight, and arrow button clicks
function gallery() {
  const s = document.querySelector(".strip");
  if (!s) return;
  const a = [...s.children], n = RECIPES.length;
  const width = () => a[n].offsetLeft - a[0].offsetLeft;
  const step = () => a[1].offsetLeft - a[0].offsetLeft;

  const update = () => {
    // Jump seamlessly back to the middle copy when scrolling too far left or right
    if (s.scrollLeft < width() * .5) s.scrollLeft += width();
    else if (s.scrollLeft > width() * 1.5) s.scrollLeft -= width();

    // Highlight whichever dish is currently closest to the center
    const mid = s.getBoundingClientRect().left + s.clientWidth / 2;
    a.forEach(el => {
      const b = el.getBoundingClientRect();
      el.classList.toggle("mid", Math.abs(b.left + b.width / 2 - mid) < step() / 2);
    });
  };

  s.scrollLeft = a[n].offsetLeft - a[0].offsetLeft + a[0].offsetWidth / 2 - s.clientWidth / 2;
  s.addEventListener("scroll", update, { passive: true });
  update();

  document.querySelector(".prev").onclick = () => s.scrollBy({ left: -step(), behavior: "smooth" });
  document.querySelector(".next").onclick = () => s.scrollBy({ left: step(), behavior: "smooth" });
}

// Generates the category tiles (Breakfast, Lunch & dinner, Dessert) for the Recipe Directory
const tiles = () => Object.entries(groups).map(([k, v]) => {
  const list = RECIPES.filter(r => r.type === v);
  return `<a class="tile anim" href="#${k}" style="background-image:linear-gradient(#0007,#0007),url(images/${list[0]?.photo})"><b>${v}</b><small>${list.length} dishes</small></a>`;
}).join("");

// Watches elements with class "anim" and triggers their fade-in animation when scrolled into view
const watch = new IntersectionObserver(all => all.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); watch.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });

// Reconstructs your email from SITE in recipes.js (with fallback) only when needed
const getEmail = () => (typeof SITE !== "undefined" && SITE.emailUser && SITE.emailDomain)
  ? `${SITE.emailUser}@${SITE.emailDomain}`
  : "ahr67677@gmail.com";

// Main router: Reads the URL hash and renders the active page
function show() {
  const hash = location.hash.slice(1) || "home";
  const one = hash.startsWith("recipe-") && RECIPES[hash.slice(7)];
  const group = groups[hash];
  const page = group || one ? "recipes" : pages[hash] || hash === "recipes" ? hash : "home";

  // Close the menu and highlight the active page link
  $("menu").hidden = true;
  $("nav").innerHTML = Object.entries(pages).map(([k, v]) => `<a href="#${k}" ${k === page ? 'aria-current="page"' : ''}>${v}</a>`).join("");

  let h;
  if (one) {
    h = `${recipe(one)}<a class="btn" href="#recipes">Back to Recipe Directory</a>`;
  } else if (group) {
    h = `<h1>${group}</h1>${RECIPES.filter(r => r.type === group).map(recipe).join("")}<a class="btn" href="#recipes">Back to Recipe Directory</a>`;
  } else if (page === "home") {
    h = `<div class="hero" style="background-image:linear-gradient(#0008,#0008),url(images/${SITE.cover})"><h1>${SITE.name}</h1><a class="btn" href="#recipes">Start Cooking Now!</a></div>
    <div class="center"><h2>Welcome!</h2><p>${SITE.welcome}</p></div><h2 class="center anim">From my kitchen</h2><p class="center">Swipe and pick a plate</p>${strip()}<button class="surprise">What should I cook? Tap here →</button>`;
  } else if (page === "recipes") {
    h = `<h1>Recipe Directory</h1>${tiles()}
    <h2>Disclaimer</h2><p>My recipes use no pork and no alcohol. Check that meat, cheese, pastry, stock and sauces are halal. Allergens are a guide only. Always check the ingredients and labels for your own dietary needs. Use only flowers sold as edible.</p>`;
  } else if (page === "story") {
    h = `<h1>My Story</h1><img src="images/${SITE.me}" alt="Me in my kitchen"><p class="center">${SITE.story}</p>`;
  } else if (page === "contact") {
    // Contact form with invisible spam traps (honeypot + speed check) that opens Gmail compose
    h = `<h1>Contact Me</h1>
    <p>I’ll reply as soon as I can.</p>
    <form id="contact-form" class="contact-form">
      <div class="hp-field" aria-hidden="true">
        <label for="website">Website</label>
        <input id="website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>

      <label>Your name <input type="text" id="c-name" required></label>
      <label>Message <textarea id="c-msg" rows="4" required></textarea></label>

      <button type="submit" class="btn">Send via Gmail</button>
      <p id="form-status" class="center"></p>
    </form>`;
  } else {
    h = `<h1>${pages[page]}</h1><p>${page === "work" ? SITE.work : SITE.community || "Helpful links and food resources coming soon."}</p><a class="btn" href="#contact">Contact Me</a>`;
  }

  $("main").innerHTML = h;
  gallery();

  // Handle contact form submission with invisible anti-spam checks
  const form = $("contact-form");
  if (form) {
    const openedAt = Date.now();

    form.addEventListener("submit", e => {
      e.preventDefault();
      const status = $("form-status");
      const honeypot = $("website").value.trim();

      // Invisible bot trap: honeypot filled or submitted too fast
      if (honeypot !== "" || Date.now() - openedAt < 1500) {
        status.textContent = "Message sent!";
        form.reset();
        return;
      }

      const email = getEmail();
      const nameRaw = $("c-name").value.trim();
      const msg = encodeURIComponent($("c-msg").value.trim());
      const subject = encodeURIComponent(`Kitchen Message from ${nameRaw}`);

      // Opens Gmail compose window directly in a new tab
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${msg}`;
      window.open(gmailUrl, "_blank", "noopener");

      status.textContent = "Opening Gmail...";
    });
  }

  // "What should I cook?" random recipe picker button
  document.querySelector(".surprise")?.addEventListener("click", () => {
    if (page === "home") location.hash = "recipe-" + Math.floor(Math.random() * RECIPES.length);
  });

  // Start observing all animated elements on the new page
  document.querySelectorAll(".anim").forEach(el => watch.observe(el));
  scrollTo(0, 0);
}

// Lets users click an ingredient to cross it off as "done"
$("main").addEventListener("click", e => e.target.closest("article ul li")?.classList.toggle("done"));

// Open/close menu event listeners
$("open").onclick = () => $("menu").hidden = false;
$("close").onclick = () => $("menu").hidden = true;
$("nav").onclick = () => $("menu").hidden = true;

// Footer brand & Instagram link
$("brand").textContent = SITE.name;
$("insta").href = INSTAGRAM_URL;

// Adds the floating contact bubble button at the bottom right
document.body.insertAdjacentHTML("beforeend", '<a class="chat" href="#contact" aria-label="Contact me">💬</a>');

// Re-run show() whenever the URL hash changes, and run it once on initial page load
addEventListener("hashchange", show);
show();