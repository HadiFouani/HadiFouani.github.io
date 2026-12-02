"use strict";

const themeControls = document.getElementById("theme-controls");
const themeButtons = Array.from(document.querySelectorAll("[data-theme-choice]"));
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let currentTheme = "system";

function applyTheme(theme) {
  currentTheme = theme;
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme)));
  const isDark = theme === "dark" || (theme === "system" && systemTheme.matches);
  document.querySelectorAll("[data-logo-light][data-logo-dark]").forEach(logo => {
    logo.src = isDark ? logo.dataset.logoDark : logo.dataset.logoLight;
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#0a1020" : "#f2f5ff");
  const logoSource = `assets/logo-astra-${isDark ? "dark" : "light"}.svg`;
  document.getElementById("brand-logo")?.setAttribute("src", logoSource);
  document.querySelector('link[rel="icon"]')?.setAttribute("href", `${logoSource}?v=2`);
}
applyTheme(currentTheme);
if (themeControls) themeControls.hidden = false;
themeButtons.forEach(button => button.addEventListener("click", () => {
  applyTheme(button.dataset.themeChoice);
}));
systemTheme.addEventListener("change", () => {
  if (currentTheme === "system") applyTheme("system");
});

document.querySelectorAll(".cv-picker").forEach(picker => {
  picker.querySelector("summary").addEventListener("click", () => {
    if (!mobileNavigation.matches && sidebarCollapsed) {
      sidebarCollapsed = false;
      applySidebarState();
      updateNavOffset();
      queueNavigationUpdate();
    }
  });
  document.addEventListener("click", event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener("keydown", event => {
    if (event.key === "Escape" && picker.open) {
      picker.open = false;
      picker.querySelector("summary").focus();
    }
  });
});

const sidebarToggle = document.getElementById("sidebar-toggle");
const mobileNavigation = window.matchMedia("(max-width: 700px)");
let sidebarCollapsed = false;
let mobileNavigationCollapsed = false;
try {
  sidebarCollapsed = localStorage.getItem("portfolio-sidebar-collapsed") === "true";
} catch { /* The sidebar also works without persistent storage. */ }

function applySidebarState() {
  document.documentElement.classList.toggle("sidebar-collapsed", sidebarCollapsed);
  document.documentElement.classList.toggle("sidebar-mobile-collapsed", mobileNavigationCollapsed);
  const collapsed = mobileNavigation.matches ? mobileNavigationCollapsed : sidebarCollapsed;
  const label = `${collapsed ? "Expand" : "Collapse"} ${mobileNavigation.matches ? "navigation" : "sidebar"}`;
  if (sidebarToggle) {
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
    sidebarToggle.setAttribute("aria-label", label);
    sidebarToggle.title = label;
  }
}
if (sidebarToggle) {
  sidebarToggle.hidden = false;
  applySidebarState();
  sidebarToggle.addEventListener("click", () => {
    if (mobileNavigation.matches) mobileNavigationCollapsed = !mobileNavigationCollapsed;
    else {
      sidebarCollapsed = !sidebarCollapsed;
      try { localStorage.setItem("portfolio-sidebar-collapsed", String(sidebarCollapsed)); }
      catch { /* Keep the choice for the current page. */ }
    }
    applySidebarState();
    updateNavOffset();
    queueNavigationUpdate();
  });
  mobileNavigation.addEventListener("change", () => {
    applySidebarState();
    updateNavOffset();
    queueNavigationUpdate();
  });
}

const navLinks = Array.from(document.querySelectorAll("a.nav-link"));
navLinks.forEach(link => { link.title = link.querySelector(".nav-label").textContent; });
const sectionNavLinks = navLinks.filter(link => link.getAttribute("href").startsWith("#"));
const sections = sectionNavLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const sidebar = document.querySelector(".sidebar");
const progress = document.querySelector(".scroll-progress");
let scrollQueued = false;
let navOffset = 0;
function updateNavOffset() {
  navOffset = window.innerWidth <= 700 ? sidebar.getBoundingClientRect().height + 16 : 32;
  document.documentElement.style.setProperty("--nav-offset", `${navOffset}px`);
}
if ("ResizeObserver" in window) new ResizeObserver(updateNavOffset).observe(sidebar);
function updateNavigation() {
  const threshold = navOffset + 35;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  }
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (window.scrollY >= scrollable - 5) current = sections[sections.length - 1];
  sectionNavLinks.forEach(link => {
    const active = current && link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", Boolean(active));
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  if (progress) progress.style.transform = `scaleX(${scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0})`;
  scrollQueued = false;
}
function queueNavigationUpdate() {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateNavigation);
  }
}
window.addEventListener("scroll", queueNavigationUpdate, { passive: true });
window.addEventListener("resize", () => { updateNavOffset(); queueNavigationUpdate(); });
updateNavOffset();
updateNavigation();

const filters = document.querySelector(".project-filters");
const projectCards = Array.from(document.querySelectorAll(".project-card"));
function setProjectFilter(category) {
  filters?.querySelectorAll("button").forEach(option => option.setAttribute("aria-pressed", String(option.dataset.filter === category)));
  let visible = 0;
  projectCards.forEach(card => {
    card.hidden = category !== "all" && card.dataset.category !== category;
    if (!card.hidden) visible++;
  });
  const status = document.getElementById("project-status");
  if (status) status.textContent = `${visible} ${visible === 1 ? "project" : "projects"} shown`;
  queueNavigationUpdate();
}
if (filters) {
  filters.hidden = false;
  filters.querySelectorAll("button").forEach(button => button.addEventListener("click", () => setProjectFilter(button.dataset.filter)));
}
document.querySelectorAll(".course-project-link").forEach(link => link.addEventListener("click", () => {
  // Reveal a filtered-out project before the browser follows the course anchor.
  const target = document.querySelector(link.getAttribute("href"));
  if (target?.hidden) setProjectFilter("all");
}));

const readingSection = document.getElementById("research");
if (readingSection) {
  const topicButtons = Array.from(readingSection.querySelectorAll("[data-reading-topic]"));
  const typeButtons = Array.from(readingSection.querySelectorAll("[data-reading-type]"));
  const readings = Array.from(readingSection.querySelectorAll("[data-reading-kind]"));
  const reset = document.getElementById("reading-reset");
  let topic = "all";
  let type = "all";
  const hasTopic = (value) => topic === "all" || value.split(" ").includes(topic);

  function filterReadings() {
    topicButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.readingTopic === topic)));
    typeButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.readingType === type)));
    readings.forEach(entry => {
      entry.hidden = !hasTopic(entry.dataset.readingTopics) || (type !== "all" && entry.dataset.readingKind !== type);
    });
    const counts = { book: 0, article: 0 };
    readings.filter(entry => !entry.hidden).forEach(entry => counts[entry.dataset.readingKind]++);
    readingSection.querySelectorAll("[data-reading-group]").forEach(group => {
      const count = counts[group.dataset.readingGroup];
      group.hidden = count === 0;
      group.querySelector(".reading-group-count").textContent = String(count);
    });
    const topicLabel = topicButtons.find(button => button.dataset.readingTopic === topic).textContent;
    document.getElementById("reading-status").textContent = `${counts.book} ${counts.book === 1 ? "book" : "books"} · ${counts.article} research ${counts.article === 1 ? "article" : "articles"}${topic === "all" ? "" : ` on ${topicLabel}`}`;
    document.getElementById("reading-empty").hidden = counts.book + counts.article > 0;
    reset.hidden = topic === "all" && type === "all";
    queueNavigationUpdate();
  }
  readingSection.querySelector(".reading-controls").hidden = false;
  topicButtons.forEach(button => {
    button.disabled = false;
    button.addEventListener("click", () => {
      topic = button.dataset.readingTopic;
      filterReadings();
      // Bring the active filters into view when selecting a tag on a reading.
      if (!button.closest(".reading-controls")) {
        readingSection.querySelector(".reading-controls").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
      }
    });
  });
  typeButtons.forEach(button => button.addEventListener("click", () => {
    type = button.dataset.readingType;
    filterReadings();
  }));
  reset.addEventListener("click", () => {
    topic = "all";
    type = "all";
    filterReadings();
    topicButtons[0].focus({ preventScroll: true });
  });
  filterReadings();
}

const experienceTrack = document.getElementById("experience-track");
if (experienceTrack) {
  const slides = Array.from(experienceTrack.children);
  slides.forEach(slide => {
    const detail = slide.querySelector(".experience-detail");
    if (!detail) return;
    slide.classList.add("is-clickable");
    let pointerStart;
    slide.addEventListener("pointerdown", event => {
      pointerStart = { x: event.clientX, y: event.clientY };
    });
    slide.addEventListener("click", event => {
      if (event.target.closest("summary, a, button")) return;
      if (pointerStart && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 10) return;
      if (window.getSelection()?.toString()) return;
      detail.open = !detail.open;
    });
    detail.addEventListener("keydown", event => {
      if (event.key === "Escape" && detail.open) {
        detail.open = false;
        detail.querySelector("summary").focus({ preventScroll: true });
      }
    });
  });
  const dots = Array.from(document.querySelectorAll("[data-experience-slide]"));
  const arrows = Array.from(document.querySelectorAll("[data-experience-step]"));
  const status = document.getElementById("experience-status");
  let activeSlide = 0;
  let scrollFrame;
  document.querySelector(".experience-controls").hidden = false;
  function slideLeft(index) {
    return slides[index].getBoundingClientRect().left - experienceTrack.getBoundingClientRect().left + experienceTrack.scrollLeft;
  }
  function showExperience(index) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    experienceTrack.scrollTo({ left: slideLeft(next), behavior: reducedMotion.matches ? "instant" : "smooth" });
  }
  function updateExperience() {
    const closest = slides.reduce((best, slide, index) => Math.abs(slideLeft(index) - experienceTrack.scrollLeft) < Math.abs(slideLeft(best) - experienceTrack.scrollLeft) ? index : best, 0);
    const changed = closest !== activeSlide;
    activeSlide = closest;
    dots.forEach((dot, index) => {
      if (index === activeSlide) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    arrows.forEach(button => button.disabled = Number(button.dataset.experienceStep) < 0 ? activeSlide === 0 : activeSlide === slides.length - 1);
    if (changed) status.textContent = slides[activeSlide].getAttribute("aria-label");
    scrollFrame = null;
  }
  dots.forEach(button => button.addEventListener("click", () => showExperience(Number(button.dataset.experienceSlide))));
  arrows.forEach(button => button.addEventListener("click", () => showExperience(activeSlide + Number(button.dataset.experienceStep))));
  experienceTrack.addEventListener("scroll", () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateExperience);
  }, { passive: true });
  experienceTrack.addEventListener("keydown", event => {
    if (event.target !== experienceTrack) return;
    const destinations = { ArrowLeft: activeSlide - 1, ArrowRight: activeSlide + 1, Home: 0, End: slides.length - 1 };
    if (event.key in destinations) {
      event.preventDefault();
      showExperience(destinations[event.key]);
    }
  });
  // Native horizontal wheel/touch scrolling preserves trackpad momentum and page scrolling.
  if ("ResizeObserver" in window) new ResizeObserver(() => {
    experienceTrack.scrollTo({ left: slideLeft(activeSlide), behavior: "instant" });
  }).observe(experienceTrack);
  updateExperience();
}

// Content is visible by default; animation is a progressive enhancement.
const revealTargets = document.querySelectorAll(".section-heading, .education-entry, .work-card, .project-card, .experience-row");
let revealObserver;
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  revealTargets.forEach(target => {
    target.classList.add("reveal-pending");
    revealObserver.observe(target);
  });
}
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) {
    revealObserver?.disconnect();
    revealTargets.forEach(target => target.classList.remove("reveal-pending"));
  }
});

// Subtle card lighting and tilt are enabled only for precise hover input.
const cardMotionMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
const motionCards = Array.from(document.querySelectorAll(".experience-slide, .project-card"));
const cardMotionResets = [];
motionCards.forEach(card => {
  let motionFrame = null;
  let pointerPosition = null;
  card.classList.add("has-card-motion");
  function resetMotion() {
    if (motionFrame !== null) cancelAnimationFrame(motionFrame);
    motionFrame = null;
    pointerPosition = null;
    ["--tilt-x", "--tilt-y", "--pointer-x", "--pointer-y"].forEach(property => card.style.removeProperty(property));
  }
  cardMotionResets.push(resetMotion);
  card.addEventListener("pointermove", event => {
    if (reducedMotion.matches || !cardMotionMedia.matches || event.pointerType === "touch" || event.buttons) return;
    pointerPosition = { x: event.clientX, y: event.clientY };
    if (motionFrame !== null) return;
    motionFrame = requestAnimationFrame(() => {
      motionFrame = null;
      if (!pointerPosition) return;
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (pointerPosition.x - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (pointerPosition.y - bounds.top) / bounds.height));
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 2}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 2}deg`);
    });
  }, { passive: true });
  ["pointerleave", "pointercancel", "pointerdown"].forEach(type => card.addEventListener(type, resetMotion, { passive: true }));
});
function resetAllCardMotion() { cardMotionResets.forEach(reset => reset()); }
cardMotionMedia.addEventListener("change", resetAllCardMotion);
reducedMotion.addEventListener("change", resetAllCardMotion);
window.addEventListener("blur", resetAllCardMotion);

// A soft response to clicks; keyboard activation keeps its native focus feedback.
document.querySelectorAll(".button, .theme-option, .project-filters button").forEach(control => {
  control.addEventListener("click", event => {
    if (reducedMotion.matches || event.detail === 0) return;
    const bounds = control.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.left = `${event.clientX - bounds.left}px`;
    ripple.style.top = `${event.clientY - bounds.top}px`;
    control.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
});
document.querySelectorAll("details").forEach(detail => detail.addEventListener("toggle", queueNavigationUpdate));
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
