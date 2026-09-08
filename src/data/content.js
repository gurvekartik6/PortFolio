export const profile = {
  name: "Kartik Gurve",
  role: "Full Stack Developer",
  tagline:
    "BTech CSE @ SGGS Nanded — building practical products across Java, Python, MERN, Android and machine learning.",
  location: "Wardha, India",
  email: "gurvekartik6@gmail.com",
  resumeUrl: "/Kartik-Yadav-Gurve-Resume.pdf",
  social: {
    github: "https://github.com/gurvekartik6",
    linkedin: "https://www.linkedin.com/in/kartik-gurve-17290521b/",
  },
};

export const skills = [
  { name: "Java", level: 80, projects: ["contact-mgmt-system", "todo-list-java", "library-mgmt-java"] },
  { name: "Python", level: 70, projects: ["bank-mgmt-system", "student-mgmt-system"] },
  { name: "JavaScript / MERN", level: 75, projects: ["kartikdev-blog", "lazycoder-portfolio", "soulpages", "organ-donation-system"] },
  { name: "Android (Java)", level: 70, projects: ["job-prep-app"] },
  { name: "Spring Boot", level: 70, projects: ["ecommerce-backend"] },
  { name: "Flask", level: 70, projects: ["expense-tracker"] },
  { name: "Machine Learning", level: 35, projects: [] },
  { name: "PostgreSQL", level: 75, projects: ["ecommerce-backend", "soulpages", "organ-donation-system"] },
  { name: "Docker", level: 60, projects: ["soulpages"] },
  { name: "Power BI", level: 60, projects: ["expenses-dashboard", "student-dashboard"] },
];

export const education = [
  {
    id: "sggs",
    degree: "BTech, Computer Science & Engineering",
    institution:
      "Shri Guru Gobind Singh Ji Institute of Engineering and Technology, Nanded",
    period: "2025 — 2028",
    note:
      "Undergraduate studies with coursework spanning Data Structures, DBMS, Operating Systems, Computer Networks and Machine Learning.",
  },
  {
    id: "college",
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic Arvi",
    period: "2022 — 2025",
    note:
      "Completed Diploma in Computer Engineering with practical work in programming, databases and system analysis.",
  },
  
];

export const experience = [
  {
    id: "flyrank",
    role: "Machine Learning Engineering Intern",
    company: "FlyRank AI",
    period: "Jul 1 — Aug 31, 2026",
    meta: "Remote · Educational internship",
    points: [
      "Confirmed for a structured machine-learning internship focused on turning messy data into measurable business insights.",
      "Curriculum included data wrangling, embeddings and clustering, intent/opportunity modeling, and insight-to-action workflows.",
      "Built practical understanding of ML engineering patterns while working through real-world data-shape problems.",
    ],
    proof: "/certificates/flyrank-certificate-of-completion-ai-fluency.pdf",
  },
  {
    id: "mountreach",
    role: "Android Development Intern",
    company: "Mountreach Solutions",
    period: "Jun 3 — Jul 13, 2024",
    meta: "Industrial training · Android · Java",
    points: [
      "Built native Android features from UI screens through Room-backed data layers.",
      "Translated product requirements into working app modules and collaborated through Git-based workflows.",
    ],
    proof: "/certificates/android-development-training.jpg",
  },
  {
    id: "sai-ambrosia",
    role: "Computer Instructor",
    company: "Sai Ambrosia Education",
    period: "Apr 2022 — Sep 2022",
    meta: "Programming fundamentals",
    points: [
      "Taught programming fundamentals , MS-Office and computer literacy.",
      "Designed practice problems and mentored students..",
    ],
  },
];

export const hackathons = [
  { id: "hackegenx", name: "HackegenX", venue: "SIPNA COET", project: "Industrial Wastewater Monitoring System", blurb: "Designed a monitoring pipeline for industrial wastewater parameters, flagging threshold breaches in real time for plant operators.", tags: ["AI/ML", "MERN", "MongoDB"] },
  { id: "ecothon", name: "Ecothon", venue: "SIPNA COET", project: "Krishak Mitra AI — Farming Platform", blurb: "Started an AI-assisted farming companion that grew into a feature-rich MERN platform.", tags: ["MERN", "AI/ML", "Agritech"] },
  { id: "hackspectra", name: "HackSpectra", venue: "MGM Nanded", project: "Maternal Health Companion App", blurb: "Built a tracking app covering reminders, symptom logging and risk-flagging for expecting mothers.", tags: ["React Native", "Healthtech"] },
  { id: "hackforimpact", name: "Hack for Impact", venue: "MIT Chhatrapati Sambhaji Nagar", project: "JanConsent — Loan PDF Consent Analyzer", blurb: "Built a document-intelligence concept that parses loan PDFs and surfaces important clauses in plain language.", tags: ["Flask", "NLP", "OCR"] },
];

export const certifications = [
   {
    id: "android-training",
    title: "Industrial Training — Android Development",
    issuer: "Mountreach Solutions Pvt. Ltd.",
    date: "Jun 3 — Jul 13, 2024",
    description: "Certificate of completion for an industrial training program in Android Development.",
    file: "/certificates/android-development-training.jpg",
    type: "image",
    accent: "olive",
  },
  {
    id: "anthropic-students",
    title: "AI Fluency for Students",
    issuer: "Anthropic",
    date: "May 24, 2026",
    description: "Certificate of completion focused on AI fluency for students.",
    file: "/certificates/ai-fluency-students.pdf",
    accent: "rose",
  },
  {
    id: "anthropic-foundations",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "2026",
    description: "Certificate of completion covering the framework and foundations of AI fluency.",
    file: "/certificates/ai-fluency-framework-foundations.pdf",
    accent: "olive",
  },
  {
    id: "deloitte-cyber",
    title: "Cyber Job Simulation",
    issuer: "Deloitte · Forage",
    date: "May 15, 2026",
    description: "Completed practical tasks in cyber security through the Deloitte job simulation.",
    file: "/certificates/deloitte-cyber-job-simulation.pdf",
    accent: "green",
  },
  {
    id: "tata-visualisation",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata · Forage",
    date: "May 24, 2026",
    description: "Completed practical work covering business framing, visual selection, effective visuals and communicating insights.",
    file: "/certificates/tata-data-visualisation.pdf",
    accent: "blue",
  },
];

export const currentlyBuilding = [
  {
    title: "Neuro-Symbolic AI",
    status: "Research & prototyping",
    progress: 10,
    stack: ["Python", "Machine Learning", "Knowledge Graphs", "Reasoning"],
    note: "Exploring how learned representations and explicit rules can work together for more explainable AI systems.",
  },
  {
    title: "CommitScope",
    status: "Building · GitHub activity visualizer",
    progress: 60,
    stack: ["React", "GitHub API", "Data Visualization", "Framer Motion"],
    note: "A visual workspace for turning GitHub commits, repositories and activity into a clearer developer timeline.",
  },
];

export const team = {
  name: "LazyCoder's",
  members: [
    { name: "Kartik Gurve", role: "Team Lead" },
    { name: "Atharva Deotare", role: "Member" },
    { name: "Akshay Kamble", role: "Member" },
    { name: "Darshan Bijewar", role: "Member" },
    { name: "Prajwal Fupare", role: "Member" },
  ],
};
