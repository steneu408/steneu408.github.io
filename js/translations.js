const translations = {
  pt: {
    navHome: "Início",
    navAbout: "Sobre",
    navSkills: "Habilidades",
    navProjects: "Projetos",
    navEducation: "Formação",
    navExperience: "Experiência",
    navContact: "Contato",

    availability: "Disponível para oportunidades",

    heroGreeting: "Olá, meu nome é",

    heroRole: "Desenvolvedora em formação.",

    heroDescription:
      "Estudante de Análise e Desenvolvimento de Sistemas, apaixonada por tecnologia e pela criação de soluções digitais que transformam ideias em realidade.",

    viewProjects: "Ver projetos ↗",

    downloadResume: "Baixar currículo ↓",
  },

  en: {
    navHome: "Home",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navEducation: "Education",
    navExperience: "Experience",
    navContact: "Contact",

    availability: "Available for opportunities",

    heroGreeting: "Hello, my name is",

    heroRole: "Aspiring software developer.",

    heroDescription:
      "Systems Analysis and Development student, passionate about technology and creating digital solutions that turn ideas into reality.",

    viewProjects: "View projects ↗",

    downloadResume: "Download résumé ↓",
  },
};

// =========================
// SOBRE MIM E HABILIDADES
// =========================

Object.assign(translations.pt, {
  aboutLabel: "01 — Sobre mim",
  aboutTitle: "Conheça um pouco sobre mim",
  aboutWho: "Quem sou eu",

  aboutText1:
    "Sou estudante de Análise e Desenvolvimento de Sistemas na PUCPR, com formação técnica em Desenvolvimento de Sistemas.",

  aboutText2:
    "Tenho interesse em desenvolvimento de software, automação e inteligência artificial. Busco constantemente aprimorar meus conhecimentos por meio de projetos práticos e novos desafios.",

  aboutEducation: "Formação acadêmica",
  aboutDegree: "Análise e Desenvolvimento de Sistemas",
  aboutInstitution: "PUCPR — Em andamento",

  aboutInterests: "Áreas de interesse",
  interestWeb: "Desenvolvimento Web",
  interestAI: "Inteligência Artificial",
  interestAutomation: "Automação",

  aboutLocation: "Localização",
  locationText: "Curitiba e região — PR, Brasil",

  aboutGoal: "Objetivo profissional",

  goalText:
    "Conquistar uma oportunidade na área de tecnologia, contribuindo com soluções inovadoras e evoluindo profissionalmente.",

  skillsLabel: "02 — Habilidades",
  skillsTitle: "Tecnologias que utilizo",

  skillsDescription:
    "Ferramentas e tecnologias que utilizo no desenvolvimento dos meus projetos.",

  skillsFrontend: "Front-end",
  skillsBackend: "Back-end e banco de dados",
  skillsTools: "Ferramentas e análise de dados",
});

Object.assign(translations.en, {
  aboutLabel: "01 — About me",
  aboutTitle: "Get to know me",
  aboutWho: "Who I am",

  aboutText1:
    "I am a Systems Analysis and Development student at PUCPR, with a technical qualification in Systems Development.",

  aboutText2:
    "I am interested in software development, automation, and artificial intelligence. I continuously improve my knowledge through practical projects and new challenges.",

  aboutEducation: "Education",
  aboutDegree: "Systems Analysis and Development",
  aboutInstitution: "PUCPR — In progress",

  aboutInterests: "Areas of interest",
  interestWeb: "Web Development",
  interestAI: "Artificial Intelligence",
  interestAutomation: "Automation",

  aboutLocation: "Location",
  locationText: "Greater Curitiba — Paraná, Brazil",

  aboutGoal: "Career objective",

  goalText:
    "To pursue an opportunity in technology, contribute to innovative solutions, and grow professionally.",

  skillsLabel: "02 — Skills",
  skillsTitle: "Technologies I use",

  skillsDescription: "Tools and technologies I use to develop my projects.",

  skillsFrontend: "Front-end",
  skillsBackend: "Back-end and databases",
  skillsTools: "Tools and data analysis",
});

// =========================
// TRADUÇÃO DAS HABILIDADES
// =========================

const skillLevelsEN = {
  Básico: "Beginner",
  Intermediário: "Intermediate",
  Avançado: "Advanced",
  "Em aprendizado": "Currently learning",
};

const skillDescriptionsEN = {
  HTML5: "Structuring web pages and organizing content.",

  CSS3: "Styling interfaces, layouts, and animations.",

  JavaScript: "Programming fundamentals and web page interactivity.",

  Python: "Programming logic and script development.",

  Java: "Learning the fundamentals of Java programming.",

  MySQL: "Database modeling and SQL queries.",

  Git: "Version control fundamentals.",

  GitHub: "Organizing and publishing repositories.",

  "VS Code": "Editor configuration and project organization.",

  "Power BI": "Learning data visualization and analysis.",

  Excel: "Spreadsheets, formulas, and data analysis.",

  VBA: "Macro programming and spreadsheet automation.",
};

// =========================
// PROJETOS
// =========================

Object.assign(translations.pt, {
  projectsLabel: "03 — Projetos",
  projectsTitle: "Projetos que desenvolvi",
  projectsDescription:
    "Conheça meus projetos e a aplicação prática dos meus conhecimentos em tecnologia.",

  projectCategory: "Projeto em destaque · TCC",
  projectDescription:
    "Projeto front-end de uma loja virtual, desenvolvido a partir da adaptação e personalização de um template.",

  projectDetails: "Ver detalhes ↗",
  sourceCode: "Código-fonte",

  modalCategory: "Detalhes do projeto",
  modalAbout: "Sobre o projeto",

  modalDescription:
    "Projeto acadêmico voltado ao desenvolvimento de uma interface de comércio eletrônico, utilizando tecnologias front-end.",

  modalContribution: "Minha contribuição",

  contributionText:
    "Adaptação e personalização de um template para a identidade visual e proposta da loja Shop New.",

  modalFeatures: "Recursos da interface",

  feature1: "Catálogo e categorias de produtos",
  feature2: "Carrosséis e banners promocionais",
  feature3: "Interfaces de carrinho e checkout",
  feature4: "Páginas de cadastro e área do cliente",
  feature5: "Navegação responsiva",
  feature6: "Alternância de temas",

  modalTechnologies: "Tecnologias utilizadas",
  repository: "Acessar repositório",
});

Object.assign(translations.en, {
  projectsLabel: "03 — Projects",
  projectsTitle: "Projects I have developed",
  projectsDescription:
    "Explore my projects and how I apply my technical knowledge in practice.",

  projectCategory: "Featured project · Final academic project",
  projectDescription:
    "Front-end e-commerce project developed by adapting and customizing an existing template.",

  projectDetails: "View details ↗",
  sourceCode: "Source code",

  modalCategory: "Project details",
  modalAbout: "About the project",

  modalDescription:
    "Academic project focused on developing an e-commerce interface using front-end technologies.",

  modalContribution: "My contribution",

  contributionText:
    "Adaptation and customization of a template to match the visual identity and concept of the Shop New store.",

  modalFeatures: "Interface features",

  feature1: "Product catalog and categories",
  feature2: "Carousels and promotional banners",
  feature3: "Shopping cart and checkout interfaces",
  feature4: "Registration pages and customer area",
  feature5: "Responsive navigation",
  feature6: "Theme switching",

  modalTechnologies: "Technologies used",
  repository: "View repository",
});

// =========================
// FORMAÇÃO ACADÊMICA
// =========================

Object.assign(translations.pt, {
  educationLabel: "04 — Formação acadêmica",
  educationTitle: "Minha formação",

  educationDescription:
    "Minha trajetória de aprendizado e desenvolvimento contínuo.",

  statusCompleted: "Concluído",
  statusProgress: "Em andamento",

  degreeName: "Análise e Desenvolvimento de Sistemas",
  degreePeriod: "Fev. 2025 — Ago. 2027 (previsão)",

  degreeDescription:
    "Graduação tecnológica com foco em desenvolvimento de software, programação, banco de dados e engenharia de software.",

  technicalName: "Técnico em Desenvolvimento de Sistemas",
  technicalPeriod: "Fev. 2022 — Dez. 2024",

  technicalDescription:
    "Ensino médio integrado à formação técnica em Desenvolvimento de Sistemas, com estudos em programação e desenvolvimento de aplicações.",

  complementaryCourses: "Cursos complementares",

  englishCourse: "Inglês",
  englishPeriod: "2020 — Dez. 2025",
  englishDescription: "Nível intermediário de inglês.",

  computerCourse: "Informática",
  computerPeriod: "Out. 2025 — 2028 (previsão)",

  computerDescription:
    "Formação complementar em informática, produtividade e ferramentas digitais.",

  viewModules: "Ver módulos ↗",
  modulesCategory: "Formação complementar",
  modulesTitle: "Informática — Prepara Cursos",
  modulesPeriod: "Outubro de 2025 — 2028 (previsão)",

  modulesDescription:
    "Formação complementar voltada ao desenvolvimento de habilidades em informática, produtividade e ferramentas digitais.",

  courseModules: "Módulos do curso",

  advancedExcel1: "Excel 2021 Avançado — Módulo I",
  advancedExcel2: "Excel 2021 Avançado — Módulo II",

  viewCertificate: "Visualizar certificado ↗",
});

Object.assign(translations.en, {
  educationLabel: "04 — Education",
  educationTitle: "My educational background",

  educationDescription: "My journey of learning and continuous development.",

  statusCompleted: "Completed",
  statusProgress: "In progress",

  degreeName: "Systems Analysis and Development",
  degreePeriod: "Feb. 2025 — Aug. 2027 (expected)",

  degreeDescription:
    "Undergraduate technology degree focused on software development, programming, databases, and software engineering.",

  technicalName: "Technical Qualification in Systems Development",
  technicalPeriod: "Feb. 2022 — Dec. 2024",

  technicalDescription:
    "High school education combined with technical training in Systems Development, including programming and application development.",

  complementaryCourses: "Additional courses",

  englishCourse: "English",
  englishPeriod: "2020 — Dec. 2025",
  englishDescription: "Intermediate English proficiency.",

  computerCourse: "Computer Skills",
  computerPeriod: "Oct. 2025 — 2028 (expected)",

  computerDescription:
    "Additional training in computer skills, productivity, and digital tools.",

  viewModules: "View modules ↗",
  modulesCategory: "Additional training",
  modulesTitle: "Computer Skills — Prepara Cursos",
  modulesPeriod: "October 2025 — 2028 (expected)",

  modulesDescription:
    "Additional training focused on developing computer skills, productivity, and digital tools.",

  courseModules: "Course modules",

  advancedExcel1: "Advanced Excel 2021 — Module I",
  advancedExcel2: "Advanced Excel 2021 — Module II",

  viewCertificate: "View certificate ↗",
});

// =========================
// EXPERIÊNCIA PROFISSIONAL
// =========================

Object.assign(translations.pt, {
  experienceLabel: "05 — Experiência profissional",
  experienceTitle: "Minha trajetória profissional",

  experienceSubtitle:
    "Experiências que contribuíram para meu crescimento técnico e profissional.",

  experiencePeriod: "Nov. 2025 — Set. 2026",

  experienceRole: "Estágio educacional com foco em tecnologia",

  experienceDescription:
    "Experiência no acompanhamento de demandas, organização de informações e utilização de ferramentas corporativas.",

  mainActivities: "Principais atividades",

  activity1: "Gestão e acompanhamento de chamados.",
  activity2: "Organização de dados e informações.",
  activity3: "Acompanhamento de processos.",
  activity4: "Controle de demandas e atividades.",

  toolsUsed: "Ferramentas utilizadas",
  competencies: "Competências desenvolvidas",

  communication: "Comunicação",
  teamwork: "Trabalho em equipe",
  problemSolving: "Resolução de problemas",
  organization: "Organização",
  adaptability: "Adaptabilidade",
});

Object.assign(translations.en, {
  experienceLabel: "05 — Professional experience",
  experienceTitle: "My professional journey",

  experienceSubtitle:
    "Experiences that contributed to my technical and professional growth.",

  experiencePeriod: "Nov. 2025 — Sep. 2026",

  experienceRole: "Technology-focused educational internship",

  experienceDescription:
    "Experience in tracking requests, organizing information, and using corporate tools.",

  mainActivities: "Main responsibilities",

  activity1: "Support ticket management and tracking.",
  activity2: "Data and information organization.",
  activity3: "Process monitoring.",
  activity4: "Request and activity tracking.",

  toolsUsed: "Tools used",
  competencies: "Skills developed",

  communication: "Communication",
  teamwork: "Teamwork",
  problemSolving: "Problem-solving",
  organization: "Organization",
  adaptability: "Adaptability",
});

// =========================
// CONTATO E RODAPÉ
// =========================

Object.assign(translations.pt, {
  contactLabel: "06 — Contato",
  contactTitle: "Vamos conversar",

  contactDescription:
    "Estou aberta a novas oportunidades, desafios e conexões na área de tecnologia.",

  linkedinDescription: "Vamos nos conectar",
  githubDescription: "Conheça meus repositórios",

  emailTitle: "E-mail",
  copyEmail: "Copiar e-mail",
  emailCopied: "Copiado ✓",
  copyError: "Não foi possível copiar",

  resumeTitle: "Currículo",
  resumeDescription: "Baixe meu currículo em PDF",

  footerDescription: "Desenvolvido com HTML, CSS e JavaScript.",
});

Object.assign(translations.en, {
  contactLabel: "06 — Contact",
  contactTitle: "Let's talk",

  contactDescription:
    "I am open to new opportunities, challenges, and connections in the technology field.",

  linkedinDescription: "Let's connect",
  githubDescription: "Explore my repositories",

  emailTitle: "Email",
  copyEmail: "Copy email",
  emailCopied: "Copied ✓",
  copyError: "Unable to copy",

  resumeTitle: "Resume",
  resumeDescription: "Download my resume in PDF",

  footerDescription: "Developed with HTML, CSS, and JavaScript.",
});
