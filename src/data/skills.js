export const skillCategories = [
  {
    id: "backend",
    title: "Backend Development",
    description: "Mengembangkan arsitektur server, logika bisnis MVC, otentikasi, dan REST API yang aman serta efisien.",
    gradient: "from-indigo-500/20 to-purple-500/20",
    borderGlow: "group-hover:border-indigo-500/40",
    accentColor: "text-indigo-400",
    skills: [
      { name: "Laravel", level: "MVC, Eloquent, Blade, API", icon: "Server", tag: "Framework" },
      { name: "PHP Native", level: "OOP, Procedural, Session", icon: "Terminal", tag: "Language" },
      { name: "CodeIgniter", level: "MVC Architecture, CRUD", icon: "Server", tag: "Framework" },
      { name: "Node.js", level: "Backend Runtime & Scripts", icon: "Cpu", tag: "Runtime" },
      { name: "REST API Development", level: "JSON Endpoints, Auth & CORS", icon: "Network", tag: "Architecture" },
      { name: "MVC Architecture", level: "Clean Design Pattern", icon: "Layers", tag: "Concept" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Membangun antarmuka modern, interaktif, cepat, dan responsif di berbagai perangkat.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderGlow: "group-hover:border-cyan-500/40",
    accentColor: "text-cyan-400",
    skills: [
      { name: "React.js", level: "Component, Hooks & State", icon: "Atom", tag: "Library" },
      { name: "Next.js", level: "SSR, Routing & UI", icon: "Globe", tag: "Framework" },
      { name: "JavaScript", level: "ES6+, Async/Await, DOM", icon: "FileCode2", tag: "Language" },
      { name: "Tailwind CSS", level: "Utility-First, Responsive", icon: "Wind", tag: "CSS Framework" },
      { name: "Bootstrap", level: "Grid System & Components", icon: "LayoutGrid", tag: "CSS Framework" },
      { name: "HTML5 & CSS3", level: "Semantic, Flexbox, Grid", icon: "Palette", tag: "Core Web" },
      { name: "PWA (Progressive Web App)", level: "Offline & App-Like Experience", icon: "Globe", tag: "Web Standard" }
    ]
  },
  {
    id: "database",
    title: "Database Management",
    description: "Perancangan skema relasional, optimasi kueri data, dan integritas database.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    borderGlow: "group-hover:border-emerald-500/40",
    accentColor: "text-emerald-400",
    skills: [
      { name: "MySQL", level: "Relational Schema, Indexing, Joins", icon: "Database", tag: "RDBMS" },
      { name: "PostgreSQL", level: "Complex Queries, Data Types", icon: "Layers", tag: "RDBMS" },
      { name: "phpMyAdmin", level: "Database GUI & Export/Import", icon: "Database", tag: "Management Tool" }
    ]
  },
  {
    id: "uiux",
    title: "UI & UX Design",
    description: "Merancang wireframe, user experience intuitif, dan visual antarmuka sistem yang modern.",
    gradient: "from-pink-500/20 to-rose-500/20",
    borderGlow: "group-hover:border-pink-500/40",
    accentColor: "text-pink-400",
    skills: [
      { name: "Figma", level: "High-Fidelity UI, Prototype & Design System", icon: "Figma", tag: "Design Tool" },
      { name: "Wireframing", level: "Layout Planning & Information Architecture", icon: "LayoutGrid", tag: "UX Skill" },
      { name: "Prototyping", level: "Interactive User Flows & Mockups", icon: "Layers", tag: "UX Skill" },
      { name: "Responsive Web Design", level: "Mobile-First & Cross-Device UI", icon: "Globe", tag: "Standard" }
    ]
  },
  {
    id: "tools",
    title: "Tools, Software & IT Support",
    description: "Perangkat lunak pengembangan, version control, environment lokal, dan operasional IT.",
    gradient: "from-amber-500/20 to-orange-500/20",
    borderGlow: "group-hover:border-amber-500/40",
    accentColor: "text-amber-400",
    skills: [
      { name: "Visual Studio Code", level: "Code Editor & Extensions", icon: "Code", tag: "Editor" },
      { name: "Git", level: "Version Control, Branching & Workflow", icon: "Git", tag: "VCS" },
      { name: "GitHub", level: "Collaboration & Remote Repository", icon: "Github", tag: "Platform" },
      { name: "Postman", level: "API Testing & Documentation", icon: "Network", tag: "API Tool" },
      { name: "XAMPP & Laragon", level: "Local Development Server", icon: "Cpu", tag: "Environment" },
      { name: "Canva", level: "Visual Asset & Graphic Design", icon: "Palette", tag: "Design" },
      { name: "Microsoft Office & Excel", level: "Administrasi, Olah Data & Formula", icon: "FileCode2", tag: "Productivity" },
      { name: "Hardware & Network Support", level: "Troubleshooting PC, Printer & Jaringan", icon: "Wrench", tag: "IT Support" }
    ]
  }
];
