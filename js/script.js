// =========================
// ALTERNÂNCIA DE TEMA
// =========================

const themeToggle = document.getElementById("theme-toggle");

// Recupera o tema salvo anteriormente
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
}

// Detecta o clique no botão
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeToggle.textContent = "☾";
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "☀";
    localStorage.setItem("theme", "dark");
  }
});

// =========================
// HABILIDADES INTERATIVAS
// =========================

const skillsData = {
  HTML5: {
    level: "Intermediário",
    description: "Estruturação de páginas web e organização de conteúdo.",
  },

  CSS3: {
    level: "Intermediário",
    description: "Estilização de interfaces, layouts e animações.",
  },

  JavaScript: {
    level: "Básico",
    description: "Fundamentos de programação e interatividade em páginas web.",
  },

  Python: {
    level: "Intermediário",
    description: "Lógica de programação e desenvolvimento de scripts.",
  },

  Java: {
    level: "Em aprendizado",
    description: "Estudo dos fundamentos da linguagem Java.",
  },

  MySQL: {
    level: "Intermediário",
    description: "Modelagem de bancos de dados e consultas SQL.",
  },

  Git: {
    level: "Básico",
    description: "Fundamentos de versionamento de código.",
  },

  GitHub: {
    level: "Básico",
    description: "Organização e publicação de repositórios.",
  },

  "VS Code": {
    level: "Intermediário",
    description: "Configuração do editor e organização de projetos.",
  },

  "Power BI": {
    level: "Em aprendizado",
    description: "Estudo de visualização e análise de dados.",
  },

  Excel: {
    level: "Avançado",
    description: "Planilhas, fórmulas e análise de dados.",
  },

  VBA: {
    level: "Intermediário",
    description: "Programação de macros e automação de planilhas.",
  },
};

const skillCards = document.querySelectorAll(".skill-item");

skillCards.forEach(function (card) {
  const skillName = card.lastElementChild.textContent.trim();
  const skill = skillsData[skillName];

  if (!skill) return;

  // Adiciona o nível de conhecimento
  const level = document.createElement("span");

  level.className = "skill-level";
  level.textContent = skill.level;

  card.appendChild(level);

  // Localiza a categoria da habilidade
  const category = card.closest(".skill-category");

  let details = category.querySelector(".skill-details");

  // Cria a área de descrição
  if (!details) {
    details = document.createElement("div");
    details.className = "skill-details";
    details.hidden = true;

    category.appendChild(details);
  }

  // Permite navegação pelo teclado
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-expanded", "false");

  // Exibe ou oculta a descrição

  function toggleDetails() {
    const isActive = card.classList.contains("active");

    category.querySelectorAll(".skill-item").forEach(function (item) {
      item.classList.remove("active");
      item.setAttribute("aria-expanded", "false");
    });

    if (isActive) {
      details.hidden = true;
      return;
    }

    const language = localStorage.getItem("language") || "pt";

    const translatedLevel =
      language === "en"
        ? skillLevelsEN[skill.level] || skill.level
        : skill.level;

    const translatedDescription =
      language === "en"
        ? skillDescriptionsEN[skillName] || skill.description
        : skill.description;

    card.classList.add("active");
    card.setAttribute("aria-expanded", "true");

    details.innerHTML = `
        <h4>${skillName} — ${translatedLevel}</h4>
        <p>${translatedDescription}</p>
    `;

    details.hidden = false;
  }

  card.addEventListener("click", toggleDetails);

  card.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleDetails();
    }
  });
});

// =========================
// MODAL DE PROJETOS
// =========================

const projectModal = document.getElementById("project-modal");

const projectDetailsButtons = document.querySelectorAll(".project-details-btn");

const modalClose = document.getElementById("modal-close");

// Abrir o modal

projectDetailsButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    projectModal.showModal();

    document.body.classList.add("modal-open");
  });
});

// Fechar pelo botão X

modalClose.addEventListener("click", function () {
  projectModal.close();
});

// Fechar ao clicar fora da janela

projectModal.addEventListener("click", function (event) {
  if (event.target === projectModal) {
    projectModal.close();
  }
});

// Restaurar a rolagem ao fechar

projectModal.addEventListener("close", function () {
  document.body.classList.remove("modal-open");
});

// =========================
// EFEITO 3D DOS PROJETOS
// =========================

const projectCards = document.querySelectorAll(".project-card");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

projectCards.forEach(function (card) {
  // Movimentação do mouse

  card.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse" || reducedMotion.matches) {
      return;
    }

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 3;
    const rotateY = ((x - centerX) / centerX) * 3;

    card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
  });

  // Retornar à posição original

  card.addEventListener("pointerleave", function () {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

// =========================
// MODAL DE INFORMÁTICA
// =========================

const modulesModal = document.getElementById("modules-modal");
const modulesOpen = document.getElementById("modules-open");
const modulesClose = document.getElementById("modules-close");

// Abrir modal

modulesOpen.addEventListener("click", function () {
  modulesModal.showModal();
  document.body.classList.add("modal-open");
});

// Fechar pelo botão X

modulesClose.addEventListener("click", function () {
  modulesModal.close();
});

// Fechar ao clicar fora

modulesModal.addEventListener("click", function (event) {
  if (event.target === modulesModal) {
    modulesModal.close();
  }
});

// Liberar a rolagem da página

modulesModal.addEventListener("close", function () {
  document.body.classList.remove("modal-open");
});

// =========================
// COPIAR E-MAIL
// =========================

// =========================
// COPIAR E-MAIL
// =========================

const copyEmailButton = document.getElementById("copy-email");

copyEmailButton.addEventListener("click", async function () {
  const email = "stefanyhannig2007@gmail.com";

  try {
    await navigator.clipboard.writeText(email);

    const language = localStorage.getItem("language") || "pt";

    copyEmailButton.textContent = translations[language].emailCopied;
  } catch (error) {
    const language = localStorage.getItem("language") || "pt";

    copyEmailButton.textContent = translations[language].copyError;
  }

  setTimeout(function () {
    const language = localStorage.getItem("language") || "pt";

    copyEmailButton.textContent = translations[language].copyEmail;
  }, 2000);
});

// =========================
// ANO AUTOMÁTICO DO RODAPÉ
// =========================

document.getElementById("current-year").textContent = new Date().getFullYear();

// =========================
// ALTERAÇÃO DE IDIOMA
// =========================

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("language") === "en" ? "en" : "pt";

function applyLanguage(language) {
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach(function (element) {
    const key = element.getAttribute("data-i18n");

    const translation = translations[language][key];

    if (translation !== undefined) {
      element.textContent = translation;
    }
  });

  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

  languageToggle.textContent = language.toUpperCase();

  localStorage.setItem("language", language);

  skillCards.forEach(function (card) {
    const skillName = card
      .querySelector(".skill-level")
      ?.previousElementSibling.textContent.trim();

    const skill = skillsData[skillName];

    if (!skill) return;

    const levelElement = card.querySelector(".skill-level");

    const translatedLevel =
      language === "en" ? skillLevelsEN[skill.level] : skill.level;

    const translatedDescription =
      language === "en" ? skillDescriptionsEN[skillName] : skill.description;

    levelElement.textContent = translatedLevel;

    if (card.classList.contains("active")) {
      const category = card.closest(".skill-category");
      const details = category.querySelector(".skill-details");

      details.innerHTML = `
            <h4>${skillName} — ${translatedLevel}</h4>
            <p>${translatedDescription}</p>
        `;
    }
  });
}

languageToggle.addEventListener("click", function () {
  currentLanguage = currentLanguage === "pt" ? "en" : "pt";

  applyLanguage(currentLanguage);
});

applyLanguage(currentLanguage);

// =========================
// MENU RESPONSIVO
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

function setMobileMenu(isOpen) {
  navMenu.classList.toggle("active", isOpen);
  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  const language = localStorage.getItem("language") || "pt";

  menuToggle.setAttribute(
    "aria-label",
    language === "en"
      ? isOpen
        ? "Close menu"
        : "Open menu"
      : isOpen
        ? "Fechar menu"
        : "Abrir menu",
  );
}

menuToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.contains("active");

  setMobileMenu(!isOpen);
});

navMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMobileMenu(false);
  });
});

document.addEventListener("click", function (event) {
  if (!event.target.closest(".navbar")) {
    setMobileMenu(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navMenu.classList.contains("active")) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});

languageToggle.addEventListener("click", function () {
  setMobileMenu(navMenu.classList.contains("active"));
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 1024) {
    setMobileMenu(false);
  }
});

setMobileMenu(false);
// =========================
// ACESSIBILIDADE PT/EN
// =========================

function updateAccessibility() {
  const isEnglish = localStorage.getItem("language") === "en";

  const labels = {
    "theme-toggle": isEnglish ? "Toggle theme" : "Alternar tema",

    "language-toggle": isEnglish ? "Switch language" : "Alternar idioma",

    "modal-close": isEnglish
      ? "Close project details"
      : "Fechar detalhes do projeto",

    "modules-close": isEnglish
      ? "Close course modules"
      : "Fechar módulos do curso",
  };

  Object.entries(labels).forEach(function ([id, label]) {
    document.getElementById(id)?.setAttribute("aria-label", label);
  });

  const backToTop = document.querySelector(".back-to-top");

  const backLabel = isEnglish ? "Back to top" : "Voltar ao topo";

  backToTop.setAttribute("aria-label", backLabel);
  backToTop.setAttribute("title", backLabel);

  document.title = isEnglish
    ? "Stefany Neu | Portfolio"
    : "Stefany Neu | Portfólio";
}

languageToggle.addEventListener("click", updateAccessibility);

updateAccessibility();
