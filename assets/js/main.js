const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const scrollProgress = document.querySelector("#scroll-progress");
if (scrollProgress) {
  let progressFrame = 0;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = 0;
  };
  window.addEventListener("scroll", () => {
    if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .project-card, .publication-card, .experience-entry, .recognition-item, .toolkit-row, .about-copy, .contact-panel, .footer"
);

const canTiltCards = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTiltCards && !prefersReducedMotion) {
  const heroScene = document.querySelector(".hero-illustration");
  if (heroScene) {
    heroScene.addEventListener("pointermove", (event) => {
      const bounds = heroScene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      heroScene.style.setProperty("--hero-tilt-x", `${(0.5 - y) * 4}deg`);
      heroScene.style.setProperty("--hero-tilt-y", `${(x - 0.5) * 5}deg`);
    });
    heroScene.addEventListener("pointerleave", () => {
      heroScene.style.removeProperty("--hero-tilt-x");
      heroScene.style.removeProperty("--hero-tilt-y");
    });
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointerenter", () => {
      const rateMotions = [...card.querySelectorAll(".rate-motion")];
      const nixMotions = [...card.querySelectorAll(".nix-motion")];
      const otherMotions = [...card.querySelectorAll(".packet-motion")];
      if (rateMotions.length) {
        rateMotions.forEach((motion, index) => {
          window.setTimeout(() => {
            if (card.matches(":hover") && typeof motion.beginElement === "function") motion.beginElement();
          }, index * 220);
        });
      } else if (nixMotions.length) {
        nixMotions.forEach((motion, index) => {
          window.setTimeout(() => {
            if (card.matches(":hover") && typeof motion.beginElement === "function") motion.beginElement();
          }, index * 360);
        });
      } else {
        otherMotions.forEach((motion) => {
          if (typeof motion.beginElement === "function") motion.beginElement();
        });
      }
    });

    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
      card.style.setProperty("--light-x", `${x * 100}%`);
      card.style.setProperty("--light-y", `${y * 100}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--light-x");
      card.style.removeProperty("--light-y");
    });
  });
}

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}
