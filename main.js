(() => {
  "use strict";
  const config = window.SITE_CONFIG || {};
  const profile = config.profile || {};
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = byId(id); if (el && value) el.textContent = value; };

  setText("hero-greeting", profile.greeting);
  setText("hero-name", profile.name);
  setText("hero-tagline", profile.tagline);
  setText("hero-bio", profile.bio);
  setText("about-fullname", profile.fullName);
  setText("about-birth", profile.birth);
  setText("about-hobby", profile.hobby);
  setText("about-dream", profile.dream);
  setText("about-nim", profile.nim);
  setText("about-skill", profile.skill);
  setText("about-quote", profile.quote);
  setText("footer-name", profile.name);
  const heroPhoto = byId("hero-photo");
  const aboutPhoto = byId("about-photo");
  if (heroPhoto && profile.mainPhoto) heroPhoto.src = profile.mainPhoto;
  if (aboutPhoto && profile.aboutPhoto) aboutPhoto.src = profile.aboutPhoto;

  const music = config.music || {};
  setText("track-title", music.title || "My Favorite Music");
  setText("track-artist", music.artist || "");
  const audio = byId("audio-player");
  if (audio && music.file) {
    const source = audio.querySelector("source");
    if (source) source.src = music.file;
    audio.load();
    audio.addEventListener("play", () => document.querySelector(".music-card")?.classList.add("playing"));
    audio.addEventListener("pause", () => document.querySelector(".music-card")?.classList.remove("playing"));
    audio.addEventListener("ended", () => document.querySelector(".music-card")?.classList.remove("playing"));
    audio.addEventListener("error", () => {
      const note = byId("audio-note");
      if (note) note.textContent = "File audio tidak ditemukan. Periksa nama dan lokasi file MP3 di assets/audio.";
    });
  }

  const gallery = Array.isArray(config.gallery) ? config.gallery : [];
  const galleryGrid = byId("gallery-grid");
  let currentIndex = 0;
  if (galleryGrid) {
    gallery.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "gallery-item";
      button.type = "button";
      button.setAttribute("aria-label", `Lihat foto ${item.title || index + 1}`);
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title || `Galeri ${index + 1}`;
      img.loading = "lazy";
      img.onerror = () => { img.src = "./assets/images/gallery-1.svg"; };
      const caption = document.createElement("span");
      caption.className = "gallery-caption";
      caption.textContent = item.title || `Memori ${index + 1}`;
      button.append(img, caption);
      button.addEventListener("click", () => openLightbox(index));
      galleryGrid.appendChild(button);
    });
  }

  const lightbox = byId("lightbox");
  const lightboxImage = byId("lightbox-image");
  const lightboxCaption = byId("lightbox-caption");
  function openLightbox(index) {
    if (!gallery.length || !lightbox) return;
    currentIndex = (index + gallery.length) % gallery.length;
    const item = gallery[currentIndex];
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title || "Foto galeri";
    lightboxCaption.textContent = item.title || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    byId("lightbox-close")?.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function moveLightbox(step) { openLightbox(currentIndex + step); }
  byId("lightbox-close")?.addEventListener("click", closeLightbox);
  byId("lightbox-prev")?.addEventListener("click", () => moveLightbox(-1));
  byId("lightbox-next")?.addEventListener("click", () => moveLightbox(1));
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });

  const menuToggle = byId("menu-toggle");
  const navMenu = byId("nav-menu");
  menuToggle?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();
