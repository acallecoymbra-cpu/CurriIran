// Todos los datos del currículum están aquí: para actualizar la web, edita este archivo.
export const cv = {
  firstName: "Rob Iran",
  lastName: "Calle Coymbra",
  role: "Soporte técnico en computación",
  summary:
    "Estudiante de Ingeniería Electrónica con conocimientos en reparación, instalación y actualización de computadoras, restauración de sistemas operativos y herramientas en la nube.",
  approach:
    "Explico con paciencia, me comunico con claridad y trabajo con orden, con la disciplina de mi formación militar.",
  email: "rob.iran.calle.coymbra@gmail.com",
  phone: "+591 69099588",
  phoneHref: "tel:+59169099588",
  location: "Santa Cruz de la Sierra, Bolivia",
  availability: "Inmediata, también para trabajar en Corocoro, La Paz",
  languages: "Español (nativo), inglés (básico)",
  ai: "ChatGPT y Gemini",
  softSkills: [
    "Paciencia",
    "Entendimiento",
    "Comunicación clara",
    "Escucha activa",
    "Organización",
    "Hábito de lectura",
    "Aprendizaje rápido",
    "Trabajo bajo presión",
  ],
  skills: [
    { title: "Computadoras", description: "Arreglos, reparaciones e instalación de equipos" },
    { title: "Sistemas operativos", description: "Instalación, actualización y restauración" },
    { title: "Aplicaciones", description: "Instalación y actualización de programas" },
    { title: "Servicios de Microsoft", description: "Instalación de Word, Excel, PowerPoint y Outlook" },
    { title: "Trabajo en la nube", description: "OneDrive y Google Drive" },
    { title: "Compras por internet", description: "Uso de aplicaciones como Takenos y Airtm" },
  ],
  education: [
    { title: "Ingeniería Electrónica", detail: "Primeros dos semestres, en curso" },
    { title: "Formación militar", detail: "Bolivia, 2025" },
    { title: "Curso de atención al cliente", detail: "Mx Collection, may. – ago. 2026" },
  ],
  experience: [
    {
      title: "Auxiliar de sala",
      company: "Amarket",
      period: "Feb. 2026 – ago. 2026",
      tasks: ["Apoyo en la sala de ventas y atención a los clientes."],
    },
    {
      title: "Cajero nocturno",
      company: "Surtidor Miraflores",
      period: "Feb. 2024 – ene. 2025",
      tasks: [
        "Manejo de caja y control de ingresos.",
        "Atención al cliente en el turno nocturno.",
      ],
    },
    {
      title: "Seguridad",
      company: "Nitro",
      period: "2023",
      tasks: [
        "Control de accesos y vigilancia de instalaciones.",
        "Cumplimiento de normas de seguridad y orden.",
        "Prevención de riesgos y apoyo en contingencias.",
      ],
    },
  ],
};

export const mailto = `mailto:${cv.email}`;
