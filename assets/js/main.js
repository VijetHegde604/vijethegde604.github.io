// Add your personal LinkedIn URL and public email here before publishing.
// Leave a value empty to keep that contact option hidden.
const profile = {
  linkedinUrl: "https://www.linkedin.com/in/vijet-hegde/",
  email: "vijethegde604@gmail.com"
};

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

if (profile.linkedinUrl) {
  const linkedinLink = document.querySelector("#linkedin-link");
  if (linkedinLink) {
    linkedinLink.href = profile.linkedinUrl;
    linkedinLink.hidden = false;
  }
}

if (profile.email) {
  const contactActions = document.querySelector(".contact-actions");
  if (contactActions) {
    const emailLink = document.createElement("a");
    emailLink.className = "button button-quiet";
    emailLink.href = `mailto:${profile.email}`;
    emailLink.innerHTML = 'Email me <span aria-hidden="true">↗</span>';
    contactActions.append(emailLink);
  }
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
