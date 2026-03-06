const DATA = {
  name: "Suhas SM",
  title: "Software Engineer",
  tagline: "Java Full Stack • Zoho Platforms • React",
  location: "Kolar, Karnataka",
  phone: "7676288389",
  email: "suhasm74@gmail.com",
  linkedin: "https://www.linkedin.com/in/suhas-s-m-6b8945273",
  github: "https://github.com/7suhassm",

  skills: {
    Languages: ["Java", "JavaScript", "HTML", "CSS"],
    Frameworks: ["Spring Boot", "Hibernate", "JDBC", "Servlets", "React"],
    Platforms: ["Zoho Creator", "Zoho API Integration"],
    Database: ["MySQL"],
    Tools: ["VS Code", "Eclipse", "MySQL Workbench"],
    "Version Control": ["Git", "GitHub"],
  },

  experience: [
    {
      role: "Software Engineer",
      company: "PBMT (Startup)",
      location: "Chickaballapura",
      duration: "July 2025 – Present",
      highlights: [
        "Developed and maintained scalable business applications using Zoho Creator and Zoho APIs.",
        "Owned the full software lifecycle including requirement analysis, development, testing, deployment, and support.",
        "Implemented API-based middleware integration between Zoho applications and SAP Service Layer.",
        "Designed workflow-driven approval systems with automated email reminders.",
        "Built React-based web and Progressive Web Applications (PWA) optimized for performance.",
        "Delivered local-network–restricted applications to ensure low latency and fast on-site processing.",
      ],
    },
  ],

  projects: [
    {
      name: "Festival Management System",
      desc: "Automated visitor registration, transport coordination, scheduling, and email notifications for a 100-day event.",
      tags: ["Zoho Creator", "Automation", "Email"],
      icon: "🎪",
    },
    {
      name: "SAP Gateway Integration",
      desc: "Enabled secure and efficient data exchange between Zoho and SAP systems via middleware APIs.",
      tags: ["SAP", "Zoho API", "Middleware"],
      icon: "🔗",
    },
    {
      name: "Legal Document Management",
      desc: "Implemented request tracking, approval workflows, and reminder automation for legal documents.",
      tags: ["Workflow", "Automation", "Zoho"],
      icon: "📄",
    },
    {
      name: "Visitor Management PWA",
      desc: "React-based Progressive Web App for seamless visitor handling and real-time management.",
      tags: ["React", "PWA", "UX"],
      icon: "👥",
    },
    {
      name: "Cloak Room Management",
      desc: "React application running on a local server restricted to a local network for performance.",
      tags: ["React", "Local Network", "Performance"],
      icon: "🎯",
    },
  ],

  certs: [
    {
      name: "Microsoft Certification in AI & Machine Learning",
      year: "2023",
      icon: "🤖",
    },
    { name: "Agile Scrum Workshop", year: "", icon: "⚡" },
  ],

  education: {
    degree: "B.E. — Information Science & Engineering",
    college: "SJC Institute of Technology, Chickaballapura",
    duration: "2020 – 2024",
    cgpa: "7.94",
  },

  leadership: [
    "Led a 4-member team during Smart India Hackathon, delivering a scalable solution under strict deadlines.",
    "Guided a final-year project team in designing a centralized monitoring system for street light fault detection.",
  ],
};

export default DATA;
