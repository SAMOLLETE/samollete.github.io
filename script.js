"use strict";

const projects = [
  {
    title: "Coral Gables IT Assistant Kiosk",
    type: "Civic technology prototype",
    description: "I contributed to a digital assistant kiosk prototype for the City of Coral Gables. Its welcome screen presents a microphone button and a text chat option for asking for IT help.",
    image: "coral-gables",
    alt: "Coral Gables IT Kiosk welcome screen with a microphone button and an option to start a text chat",
    link: "https://sites.google.com/view/alejandrosportfoliodraft/academicprofessional-development",
    linkText: "Read about the kiosk"
  },
  {
    title: "Centoria",
    type: "HTML and CSS · Assignment 1",
    description: "I designed an informational site for a fictional city, using semantic HTML, an external stylesheet, in-page navigation, and a flexible layout for the city highlights.",
    image: "centoria",
    alt: "Centoria homepage with its city overview and an illustrated walled city"
  },
  {
    title: "Zmora Technologies",
    type: "Accessible JavaScript site · Assignment 2",
    description: "I built a fictional technology-services website with a comparison table, captioned video, and a JavaScript-powered consultation form that validates input and previews a request.",
    image: "zmora-technologies",
    alt: "Zmora Technologies homepage showing the service introduction and a server aisle"
  }
];

// Use the same JSON format for data storage and for the gallery's render input.
const projectData = JSON.parse(JSON.stringify(projects));
const gallery = document.querySelector("#project-gallery");

function renderProject(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const image = document.createElement("img");
  const imageBase = "images/" + project.image;
  image.alt = project.alt;
  image.width = 960;
  image.height = 600;
  image.loading = "lazy";
  image.decoding = "async";
  image.sizes = "(min-width: 73.5rem) 360px, (min-width: 64rem) calc((100vw - 6rem) / 3), (min-width: 36rem) calc((100vw - 4.75rem) / 2), calc(100vw - 2.5rem)";
  image.srcset = imageBase + "-400.jpg 400w, " + imageBase + "-656.jpg 656w, " + imageBase + ".jpg 960w";
  image.src = imageBase + ".jpg";

  const body = document.createElement("div");
  body.className = "project-body";

  const category = document.createElement("p");
  category.className = "project-type";
  category.textContent = project.type;

  const heading = document.createElement("h3");
  heading.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  body.append(category, heading, description);

  if (project.link) {
    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = project.linkText;
    body.append(link);
  }

  card.append(image, body);
  return card;
}

for (const project of projectData) {
  gallery.append(renderProject(project));
}

const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#site-navigation");
const desktop = window.matchMedia("(min-width: 48rem)");

function setMenu(open) {
  const isOpen = !desktop.matches && open;
  navigation.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

function syncNavigation() {
  menuButton.hidden = desktop.matches;
  setMenu(false);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || desktop.matches) {
    return;
  }

  const section = document.querySelector(link.hash);
  setMenu(false);
  section.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

desktop.addEventListener("change", syncNavigation);
syncNavigation();

const themeButton = document.querySelector("#theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let selectedTheme;

try {
  const savedTheme = localStorage.getItem("az-portfolio-theme");
  selectedTheme = ["dark", "light"].includes(savedTheme) ? savedTheme : null;
} catch {
  selectedTheme = null;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}

function applyThemePreference() {
  setTheme(selectedTheme || (systemTheme.matches ? "dark" : "light"));
}

themeButton.addEventListener("click", () => {
  selectedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(selectedTheme);

  try {
    localStorage.setItem("az-portfolio-theme", selectedTheme);
  } catch {
    // The switch still works when storage is unavailable.
  }
});

systemTheme.addEventListener("change", applyThemePreference);
applyThemePreference();
themeButton.hidden = false;

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const preview = document.querySelector("#message-preview");
const requiredFields = [
  { input: form.elements.name, error: document.querySelector("#name-error") },
  { input: form.elements.email, error: document.querySelector("#email-error") },
  { input: form.elements.topic, error: document.querySelector("#topic-error") },
  { input: form.elements.message, error: document.querySelector("#message-error") }
];

form.noValidate = true;

function validationMessage(field) {
  const length = field.value.trim().length;

  switch (field.name) {
    case "name":
      return length >= 2 && length <= 70 ? "" : "Enter a name between 2 and 70 characters.";
    case "email":
      return field.validity.valid ? "" : "Enter an email address in the format name@example.com.";
    case "topic":
      return field.validity.valid ? "" : "Select a topic for your message.";
    case "message":
      return length >= 10 && length <= 500 ? "" : "Enter a message between 10 and 500 characters.";
    default:
      return "";
  }
}

function updateFieldError(field, message) {
  field.error.textContent = message;
  field.error.hidden = !message;

  if (message) {
    field.input.setAttribute("aria-invalid", "true");
  } else {
    field.input.removeAttribute("aria-invalid");
  }
}

form.addEventListener("input", (event) => {
  preview.hidden = true;
  formStatus.textContent = "";

  const field = requiredFields.find(({ input }) => input === event.target);
  if (field && field.input.hasAttribute("aria-invalid")) {
    updateFieldError(field, validationMessage(field.input));
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid;

  for (const field of requiredFields) {
    const message = validationMessage(field.input);
    updateFieldError(field, message);
    if (message && !firstInvalid) {
      firstInvalid = field.input;
    }
  }

  if (firstInvalid) {
    preview.hidden = true;
    formStatus.textContent = "Check the highlighted fields and try again.";
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const details = [data.get("name").trim(), data.get("topic"), data.get("timeline")];
  if (data.has("includeEmail")) {
    details.push(data.get("email").trim());
  }

  document.querySelector("#preview-details").textContent = details.join(" · ");
  document.querySelector("#preview-message").textContent = data.get("message").trim();
  preview.hidden = false;
  formStatus.textContent = "Your preview is ready. This form stays in your browser.";
  preview.focus();
});

form.querySelector('button[type="submit"]').disabled = false;
