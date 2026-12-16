// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
if (menuBtn && navList) {
  menuBtn.addEventListener("click", function () {
    const open = navList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

// Contact form validation
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;
    const fields = [
      { id: "name", msg: "Please enter your name." },
      { id: "email", msg: "Please enter a valid email address." },
      { id: "subject", msg: "Please enter a subject." },
      { id: "message", msg: "Please write your message." }
    ];
    fields.forEach(function (f) {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.id + "Error");
      let ok = input.value.trim() !== "";
      if (f.id === "email") {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      }
      err.textContent = ok ? "" : f.msg;
      if (!ok) valid = false;
    });
    if (valid) {
      document.getElementById("success").classList.remove("hidden");
      form.reset();
    }
  });
}

// Scroll animation + image gallery
(function () {
  document.documentElement.classList.add("js");

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("visible"); });
  }

  const thumbs = document.querySelectorAll(".gallery button");
  if (thumbs.length === 0) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image preview");
  box.innerHTML =
    '<button class="lightbox-close" aria-label="Close preview">&times;</button>' +
    '<img src="" alt="">';
  document.body.appendChild(box);

  const bigImg = box.querySelector("img");
  const closeBtn = box.querySelector(".lightbox-close");
  let lastFocused = null;

  function openBox(img) {
    lastFocused = document.activeElement;
    bigImg.src = img.src;
    bigImg.alt = img.alt;
    box.classList.add("open");
    closeBtn.focus();
  }
  function closeBox() {
    box.classList.remove("open");
    if (lastFocused) lastFocused.focus();
  }

  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () { openBox(btn.querySelector("img")); });
  });
  closeBtn.addEventListener("click", closeBox);
  box.addEventListener("click", function (e) { if (e.target === box) closeBox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("open")) closeBox();
  });
})();
