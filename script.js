const menuToggle = document.querySelector(".menu-toggle");
const navActions = document.querySelector(".nav-actions");
const themeToggle = document.querySelector(".theme-toggle");
const form = document.querySelector("#form-contato");
const feedback = document.querySelector("#feedback-form");
const navLinks = document.querySelectorAll(".nav-actions a");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

// O menu responsivo é controlado por JavaScript para atender a navegação mobile.
menuToggle.addEventListener("click", () => {
  const isOpen = navActions.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navActions.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", theme);
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(field, message) {
  const error = document.querySelector(`#erro-${field}`);
  error.textContent = message;
}

function clearErrors() {
  ["nome", "email", "mensagem"].forEach((field) => setError(field, ""));
  feedback.textContent = "";
}

// Validação solicitada na atividade: nome, e-mail e mensagem são obrigatórios.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const email = String(data.get("email") || "").trim();
  const mensagem = String(data.get("mensagem") || "").trim();
  let valid = true;

  if (!nome) {
    setError("nome", "Informe seu nome.");
    valid = false;
  }

  if (!email) {
    setError("email", "Informe seu e-mail.");
    valid = false;
  } else if (!emailRegex.test(email)) {
    setError("email", "Digite um e-mail válido.");
    valid = false;
  }

  if (!mensagem) {
    setError("mensagem", "Escreva uma mensagem.");
    valid = false;
  }

  if (!valid) {
    feedback.textContent = "Revise os campos destacados antes de enviar.";
    feedback.style.color = "var(--accent)";
    return;
  }

  form.reset();
  feedback.style.color = "var(--primary)";
  feedback.textContent = "Mensagem enviada com sucesso!";
});

const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));
