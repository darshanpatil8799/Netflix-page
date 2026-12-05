(function () {
  "use strict";
  // Original, fictional titles: [title, genre, hue]
  var titles = [
    ["Midnight Circuit", "Sci-Fi Thriller", 265], ["The Last Monsoon", "Drama", 200],
    ["Neon Harbor", "Crime", 330], ["Desert Kings", "Action", 28],
    ["Paper Moons", "Romance", 350], ["Code Red Pune", "Thriller", 5],
    ["Echoes of Rann", "Mystery", 150], ["Skybound", "Adventure", 215],
    ["Velvet Static", "Music Drama", 290], ["Iron Orchard", "Western", 40],
    ["Glass Tide", "Documentary", 180], ["Ghost Protocol Z", "Sci-Fi", 245],
    ["Saffron Skies", "Family", 18], ["Hollow Crown", "Fantasy", 310],
    ["Zero Latency", "Tech Thriller", 190], ["Monsoon Wedding Crash", "Comedy", 55],
    ["Kaleidoscope", "Animation", 120], ["Blue Hour", "Drama", 225],
    ["Tandav Nights", "Series", 10], ["Orbit 9", "Space Epic", 255],
    ["Salt & Ember", "Cooking", 35], ["The Quiet Wire", "Spy", 170],
    ["Rooftop Rebels", "Teen", 320], ["Mirage", "Heist", 48]
  ];
  function bg(h) {
    return "linear-gradient(160deg,hsl(" + h + ",75%,48%),hsl(" + ((h + 50) % 360) + ",70%,16%))";
  }

  // Hero poster mosaic
  var mosaic = document.getElementById("mosaic");
  for (var i = 0; i < 54; i++) {
    var t = titles[(i * 7) % titles.length];
    var d = document.createElement("div");
    d.className = "tile";
    d.style.background = bg(t[2]);
    d.textContent = t[0];
    mosaic.appendChild(d);
  }

  // Trending Top 10 row
  var row = document.getElementById("trending");
  titles.slice(0, 10).forEach(function (t, i) {
    var el = document.createElement("div");
    el.className = "rank reveal";
    el.style.transitionDelay = i * 60 + "ms";
    el.innerHTML = '<span class="num">' + (i + 1) + '</span>' +
      '<div class="poster" style="background:' + bg(t[2]) + '">' +
      (i < 3 ? '<span class="tag">NEW</span>' : "") +
      "<b>" + t[0] + "</b><small>" + t[1] + "</small></div>";
    row.appendChild(el);
  });
  document.querySelectorAll(".arrow").forEach(function (b) {
    b.addEventListener("click", function () {
      row.scrollBy({ left: Number(b.dataset.dir) * row.clientWidth * 0.8, behavior: "smooth" });
    });
  });

  // Scroll reveal
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io) io.observe(el); else el.classList.add("in");
  });

  // Sticky nav background
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Signup forms (demo only: nothing is sent anywhere)
  function wire(formId, msgId) {
    var f = document.getElementById(formId), m = document.getElementById(msgId);
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = f.querySelector("input").value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      m.className = "form-msg " + (ok ? "ok" : "err");
      m.textContent = ok ? "Welcome aboard! This is a demo page, so no email was sent." : "Please enter a valid email address.";
    });
  }
  wire("signup", "msg"); wire("signup2", "msg2");
})();
