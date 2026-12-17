export const portfolioData = {
  personal: {
    name: "Rohit Kumar",
    tagline: "Full Stack Developer & DevOps Enthusiast",
    headline: "Building scalable, high-performance web applications with modern React and robust backend systems.",
    bio: "I am a passionate Software Developer with hands-on experience in full-stack web development and DevOps practices. I enjoy turning complex business requirements into simple, efficient, and user-friendly digital experiences. Always eager to explore emerging technologies, solve real-world problems, and deliver clean, maintainable code.",
    phone: "+91 8102570327",
    email: "rohitkrmodi07@gmail.com",
    linkedin: "https://linkedin.com/in/rohit-kumar-542b4a232",
    github: "https://github.com/Rohit-kr07/",
    location: "Ranchi, Jharkhand, India",
    status: "Open for Full-Time Roles & Internships",
    experienceYears: "1+ Years Practical Experience",
    avatar: "/profile.png",
  },

  careerObjective:
    "I am a passionate Software Developer with knowledge of full-stack development and DevOps. I enjoy building simple, efficient, and user-friendly web applications. I am looking for an opportunity to use my skills, learn new technologies, and grow as a developer while contributing meaningfully to the organization.",

  stats: [
    { label: "Active Project", value: "ERP Web App" },
    { label: "Internship Experience", value: "1 Year" },
    { label: "Core Technologies", value: "15+" },
    { label: "Academic Standing", value: "81.5% (Dip)" },
  ],

  skills: {
    frontend: [
      { name: "React.js", level: 90, desc: "Hooks, SPA routing, reusable architecture, component state" },
      { name: "JavaScript (ES6+)", level: 88, desc: "Async/await, DOM manipulation, promises, functional patterns" },
      { name: "HTML5", level: 95, desc: "Semantic markup, accessibility, modern standards" },
      { name: "CSS3", level: 90, desc: "Flexbox, Grid, animations, responsive design" },
    ],
    backend: [
      { name: "Node.js", level: 85, desc: "Event-driven runtime, modular micro-services, REST APIs" },
      { name: "Express.js", level: 88, desc: "Middleware pipelines, routing, error handling, security" },
      { name: "RESTful API Design", level: 90, desc: "Clean endpoints, status codes, payload validation" },
    ],
    databases: [
      { name: "MSSQL", level: 86, desc: "Relational database integration, schema design, queries (project experience)" },
      { name: "MySQL", level: 85, desc: "Relational queries, indexing, joins, data integrity" },
      { name: "MongoDB", level: 80, desc: "NoSQL document storage, aggregation, collections" },
    ],
    devops: [
      { name: "Docker", level: 78, desc: "Containerization of full-stack apps, Dockerfile authoring" },
      { name: "Jenkins", level: 75, desc: "CI/CD automated build pipelines, test verification" },
    ],
    languages: [
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 80 },
      { name: "Java", level: 82 },
      { name: "C++", level: 80 },
      { name: "C", level: 85 },
    ],
    tools: [
      { name: "Swagger / OpenAPI", level: 90, desc: "API documentation, interactive testing endpoints" },
      { name: "Git & GitHub", level: 90, desc: "Version control, branching, PR review workflows" },
      { name: "VS Code & IntelliJ", level: 92, desc: "Primary IDEs for full-stack and Java development" },
      { name: "Figma", level: 80, desc: "UI wireframing, component mockups, design inspection" },
      { name: "VirtualBox", level: 82, desc: "Virtualization & sandboxed environment testing" },
    ],
    softSkills: [
      { title: "Practical Issue Resolution", desc: "Pragmatic debugging and root-cause analysis in production code." },
      { title: "Strong Team Contributor", desc: "Collaborative mindset with active participation in sprint workflows." },
      { title: "Absorbs Information Well", desc: "Fast learner capable of adopting new tools and frameworks swiftly." },
      { title: "Eager to Improve", desc: "Continuous curiosity toward code quality, scalability, and DevOps." },
    ],
  },

  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Eimple Labs",
      duration: "July 2025 – July 2026",
      type: "Internship",
      location: "Hybrid / Onsite",
      highlights: [
        "Develop and maintain interactive and responsive web applications using React.js, HTML, CSS, and JavaScript.",
        "Architect and implement reusable, modular UI components to elevate user experience and maintainability.",
        "Engineered scalable RESTful APIs in Node.js and seamlessly integrated them with MSSQL databases.",
        "Authored and maintained comprehensive interactive API documentation using Swagger for all backend endpoints.",
      ],
      technologies: ["React.js", "Node.js", "JavaScript", "MSSQL", "HTML5", "CSS3", "Swagger"],
    },
  ],

  projects: [
    {
      id: "erp-web-app",
      title: "ERP Web Application",
      date: "February 2026",
      category: "Full Stack Web Application",
      tagline: "Enterprise resource planning system with modular frontend and robust API backend.",
      description:
        "An enterprise-ready web application designed for comprehensive resource planning and operational workflows. Built with a component-driven React frontend and an Express/Node.js REST API layer integrated with relational database storage and Swagger API documentation.",
      role: "Full-Stack Developer (Frontend + Backend + Database)",
      keyFeatures: [
        "Architected reusable, modular UI components using React.js for consistent design and high UX responsiveness.",
        "Designed and implemented RESTful API services using Node.js & Express.js for business logic processing.",
        "Integrated efficient database management for relational data persistence and optimized query transactions.",
        "Documented and tested 100% of REST API endpoints using Swagger to verify request/response workflows.",
        "Implemented secure error handling and structured JSON payloads for frontend consumption.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MSSQL / MySQL", "Swagger", "REST APIs", "CSS3"],
      githubUrl: "https://github.com/Rohit-kr07/",
      liveUrl: null,
      status: "Production Ready / Featured",
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "YBN University",
      location: "Ranchi, Jharkhand",
      period: "2024 – 2027",
      status: "Currently Pursuing",
      details: "Advanced curriculum covering Data Structures, Algorithms, Software Engineering, Database Systems, and Cloud Computing.",
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      institution: "Government Polytechnic (G.P.) Ranchi",
      location: "Ranchi, Jharkhand",
      period: "2019 – 2022",
      status: "Completed",
      score: "81.5%",
      details: "Comprehensive foundation in computer programming, web technologies, computer networks, and microprocessors.",
    },
    {
      degree: "10th Standard (Secondary Education)",
      institution: "Sodepur Colliery High School",
      location: "Chinakuri, West Bengal",
      period: "2019",
      status: "Completed",
      score: "63.28%",
      details: "Core foundational education with emphasis on Science, Mathematics, and Languages.",
    },
  ],

  activities: [
    {
      title: "Cricket & Volleyball Tournaments",
      date: "January 2026",
      type: "Sports & Fitness",
      description: "Active competitor representing collegiate teams, demonstrating strategic focus, physical resilience, and leadership under pressure.",
    },
    {
      title: "Team Activities & Event Organization",
      date: "September 2025",
      type: "Campus Leadership",
      description: "Coordinated cross-functional student teams for technical showcases and departmental events, handling logistics and scheduling.",
    },
  ],
};
