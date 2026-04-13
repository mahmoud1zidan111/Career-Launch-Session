let translations = {};
let currentLang = localStorage.getItem("lang") || "ar";

// WhatsApp Configuration

// هنا حضرتك هتكتب رقم الواتساب بتاعك
const WA_NUMBER =
  "===((اكتب هنا قم الواتساب بتاعك بالشكل دا 201234567890 بين علامات التنصيص وامسح اي اقواس))===";

const WA_EN = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hello, I want to book a Career Launch session.\nField: ___\nLevel: ___\nGoal: ___\nI have/don't have a ready CV.",
)}`;
const WA_AR = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "مرحبًا، عايز أحجز جلسة Career Launch.\nمجالي: ___\nمستوايا: ___\nهدفي: ___\nوعندي/معنديش CV جاهز.",
)}`;

function getWhatsAppLink() {
  return currentLang === "ar" ? WA_AR : WA_EN;
}

function setupWhatsAppButtons() {
  // Setup all WhatsApp buttons
  document.querySelectorAll("[data-whatsapp]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(getWhatsAppLink(), "_blank");
    });
  });
}

function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);

  // تحديث lang/dir (لو عايز EN يبقى LTR)
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // تحديث لابل اللغة
  const langLabel = document.querySelector("[data-lang-label]");
  if (langLabel) langLabel.textContent = lang.toUpperCase();

  // تطبيق النصوص
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations?.[lang]?.[key];
    if (typeof value === "string") el.textContent = value;
  });

  // (اختياري) عنوان الصفحة من الترجمة لو ضايف key اسمه meta.title
  const title = translations?.[lang]?.["meta.title"];
  if (typeof title === "string") document.title = title;
}

async function loadTranslations() {
  const res = await fetch("./translations.json", { cache: "no-store" });
  translations = await res.json();
  applyTranslations(currentLang);
}

function setupLangToggle() {
  const toggle = document.querySelector("[data-lang-toggle]");
  if (!toggle) return;

  const toggleLang = () => {
    const next = currentLang === "ar" ? "en" : "ar";
    applyTranslations(next);
  };

  toggle.addEventListener("click", toggleLang);
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") toggleLang();
  });
}

function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const buttonDiv = item.querySelector("div:first-child");
    const answer = item.querySelector(".faq-answer");

    if (!buttonDiv || !answer) return;

    buttonDiv.addEventListener("click", () => {
      const isHidden = answer.classList.contains("hidden");

      // Close all other answers
      document.querySelectorAll(".faq-answer").forEach((other) => {
        if (other !== answer) {
          other.classList.add("hidden");
        }
      });

      // Toggle current answer
      if (isHidden) {
        answer.classList.remove("hidden");
      } else {
        answer.classList.add("hidden");
      }
    });
  });
}

function setupSectionAnimations() {
  // Register ScrollTrigger with GSAP
  gsap.registerPlugin(ScrollTrigger);

  // Animate all sections with scroll
  document.querySelectorAll("section").forEach((section, index) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "top 20%",
        scrub: false,
        markers: false,
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      delay: index * 0.1,
    });
  });

  // Animate elements inside sections
  document
    .querySelectorAll("section h1, section h2, section h3")
    .forEach((title) => {
      gsap.from(title, {
        scrollTrigger: {
          trigger: title,
          start: "top 90%",
        },
        opacity: 0,
        x: currentLang === "ar" ? -50 : 50,
        duration: 0.6,
        ease: "power2.out",
      });
    });

  // Animate cards/benefits
  document
    .querySelectorAll("[class*='rounded-'][class*='p-']")
    .forEach((card) => {
      if (card.closest("section")) {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          opacity: 0,
          scale: 0.95,
          duration: 0.6,
          ease: "back.out",
        });
      }
    });
}

function setupBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");
  if (!backToTopBtn) return;

  // Show/hide button on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.remove("hidden");
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
      backToTopBtn.classList.add("hidden");
    }
  });

  // Smooth scroll to top using native behavior
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupSmoothScroll() {
  // Setup smooth scroll for navbar links
  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#" || href === "") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadTranslations();
  setupLangToggle();
  setupFaqAccordion();
  setupWhatsAppButtons();
  setupSectionAnimations();
  setupBackToTop();
  setupSmoothScroll();
});
