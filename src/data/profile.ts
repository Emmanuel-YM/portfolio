export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
}

export interface ExperienceItem {
  company: string;
  website: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  name: string;
  dates: string;
  role: string;
  links: ProjectLink[];
  bullets: string[];
  tags: string[];
  featured?: boolean;
  demoUrl?: string;
  description?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  dates: string;
  location: string;
  details: string[];
}

export interface Skills {
  core: string[];
  realtime_iot: string[];
  quality: string[];
  other: string[];
}

export interface Profile {
  name: string;
  nationality: string;
  location: string;
  contact: ContactInfo;
  summary: string;
  highlights: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: Skills;
}

export const profile: Profile = {
  name: "Emmanuel Yaw Manu Annor",
  nationality: "Ghanaian",
  location: "Kigali, Rwanda (often remote across regions)",
  contact: {
    phone: "+250791591611",
    email: "eannor@alumni.cmu.edu",
    linkedin: "https://www.linkedin.com/in/yaw-annor"
  },
  summary: "Highly motivated and experienced software engineer passionate about developing innovative, user-centered, and sustainable solutions. Expertise across software development, IoT, and embedded systems. Proficient in JavaScript/TypeScript, Python, Java, C/C++, and modern web frameworks. Interested in impactful research and collaboration.",
  highlights: [
    "Full-stack engineering: React/TS + backend architectures",
    "Offline-first apps, mobile money, and blockchain integrations (Stellar, Hedera)",
    "Real-time systems: WebSockets, microservices",
    "IoT + applied AI: FastAPI, MQTT, Vision AI"
  ],
  experience: [
    {
      company: "hiveonline Aps Ltd",
      website: "https://www.hivenetwork.online/",
      role: "Software Engineer",
      dates: "May 2022 – Present",
      location: "Copenhagen, Denmark (Remote)",
      bullets: [
        "Spearheading the complete software development lifecycle, including architecture design, coding, testing, and debugging, achieving a 20% reduction in development time through optimized processes",
        "Implementing frontend features using React, JavaScript, Typescript, Redux, and designing secure, maintainable backend architectures",
        "Developing applications with offline functionalities, mobile money, and blockchain integration (Stellar and Hedera), increasing user engagement by 40%, and enhancing transaction security",
        "Building microservices and using WebSocket for real-time communication, boosting application performance and scalability, resulting in a 50% improvement in data synchronization speed",
        "Building robust automated testing pipelines with Cypress end-to-end suites and Jest unit/integration tests, strengthening code quality, preventing regressions, and enabling faster, more stable deployments"
      ]
    },
    {
      company: "African Leadership University (ALU)",
      website: "https://www.alueducation.com/",
      role: "Adjunct Faculty – Bachelor's in Software Engineering",
      dates: "Jan 2025 – Present",
      location: "Kigali, Rwanda",
      bullets: [
        "Deliver four core modules, including React Development, Introduction to Software Engineering, Foundations Project, and Mission Capstone, supporting 150+ students in building real-world software projects and high-impact research aligned with ALU's challenge-based learning model",
        "Strengthen the Full-Stack Web Development specialization by reviewing curriculum, redesigning assessments, and updating module documentation to meet ALU's internal and external quality assurance standards",
        "Lead experiential learning activities such as hackathons, live coding labs, mock interviews, and peer-learning sessions, improving student engagement and technical proficiency across multiple cohorts",
        "Supervise Mission Capstone projects, guiding students through literature review, requirements engineering, prototyping, and iterative testing to produce deployment-ready MVPs"
      ]
    },
    {
      company: "Engineering for Change (E4C)",
      website: "https://www.engineeringforchange.org/",
      role: "Managing Fellow, Software & Product",
      dates: "Feb 2025 – Oct 2025",
      location: "Remote (USA)",
      bullets: [
        "Managed a portfolio of 5 technical projects across India, South Africa, and the USA, delivering 100% of Scope-of-Work milestones across AI, Salesforce, Beckn protocol, financial inclusion, and digital agriculture systems",
        "Mentored a cohort of fellows, improving technical delivery, communication, and stakeholder management, resulting in consistent on-time, high-quality outputs",
        "Led cross-partner coordination requirements, demos, and validation, resulting in deployed solutions including AI voice-only product listing, Salesforce SIS + Canvas integration, AI-tagging engines, interoperability blueprints, and financial wellness tools",
        "Produced program reports and impact summaries for Autodesk Foundation, translating complex engineering outcomes into scalable recommendations"
      ]
    },
    {
      company: "Carnegie Mellon University Africa",
      website: "https://www.cmu.edu/",
      role: "Graduate Teaching Assistant, Human-Robot Interaction",
      dates: "Jan 2022 – May 2022",
      location: "Kigali, Rwanda",
      bullets: [
        "Conducted office hours and one-on-one sessions, explaining complex course topics and linking them to real-world applications",
        "Reviewed textbooks and research papers to support course delivery for a newly introduced subject"
      ]
    },
    {
      company: "University of Skills Training and Entrepreneurial Development",
      website: "",
      role: "I.T. Specialist, National Service",
      dates: "Aug 2020 – Aug 2021",
      location: "Kumasi, Ghana",
      bullets: [
        "Developed custom software solutions in Drupal 8 CMS and MERN stack, enhancing web functionality and UX for clients",
        "Participated in project management by defining scopes, timelines, and resource allocation",
        "Researched emerging technologies and industry best practices, improving development skills"
      ]
    }
  ],
  projects: [
    {
      name: "AI-Powered Yield Dashboard (Rwanda Space Agency, KCRC)",
      dates: "May 2024 – Present",
      role: "Frontend Engineer – Contractor",
      links: [{ label: "KCRC", url: "https://www.kcrc.rw/" }],
      bullets: [
        "Developing an intuitive dashboard using Python to enhance decision-making for yield prediction",
        "Collaborating with data scientists to integrate complex datasets for better visualization and accessibility",
        "Iterating UX based on feedback to increase engagement and satisfaction"
      ],
      tags: ["Python", "Dash/Analytics", "Data Visualization"]
    },
    {
      name: "Fish Farm Computer Vision for Feed Optimization & Tracking (KCRC)",
      dates: "May 2024 – Present",
      role: "Research Assistant – Contractor",
      links: [{ label: "KCRC", url: "https://www.kcrc.rw/" }],
      bullets: [
        "Implementing a scalable backend using Python FastAPI, ensuring security and reliability for IoT applications",
        "Researched and integrated Vision AI for feed optimization and behavior analysis",
        "Integrating MQTT for real-time data communication within a Web of Things architecture"
      ],
      tags: ["FastAPI", "MQTT", "IoT", "Vision AI"]
    },
    {
      name: "Research into IoT Security, Deployment, and Policies in West Africa",
      dates: "Jan 2022 – May 2022",
      role: "Course Project (InfoSec – CMU-A)",
      links: [],
      bullets: [
        "Analyzed IoT regulatory landscape across West African countries and proposed strategies to improve security and policy",
        "Investigated risks from inadequate IoT regulations, including privacy and vulnerability concerns",
        "Developed policy recommendations based on international best practices"
      ],
      tags: ["IoT Security", "Policy", "Research"]
    },
    {
      name: "Emergency Social Network Application",
      dates: "Jan 2022 – May 2022",
      role: "MERN Web App",
      links: [],
      bullets: [
        "Developed a MERN stack application enabling real-time communication during crises",
        "Applied Agile and Extreme Programming (XP), achieving over 90% user satisfaction through continuous improvements",
        "Participated in code reviews and bug fixes, improving reliability and response time by 30%"
      ],
      tags: ["MERN", "Real-time", "Agile/XP"]
    },
    {
      name: "IoT-Based Home Automation System (Raspberry Pi 4)",
      dates: "Sep 2021 – Dec 2021",
      role: "IoT System",
      links: [],
      bullets: [
        "Built a home automation system focused on energy efficiency and comfort, reducing energy usage by 15%",
        "Implemented automated lighting and temperature controls via a MERN application on Raspberry Pi 4",
        "Integrated hardware components and sensors; demonstrated at a university showcase"
      ],
      tags: ["Raspberry Pi", "IoT", "MERN"]
    }
  ],
  education: [
    {
      school: "Carnegie Mellon University",
      degree: "MSc. Electrical and Computer Engineering",
      dates: "Sep 2021 – May 2022",
      location: "Pittsburgh, USA",
      details: ["GPA: 3.96/4.0"]
    },
    {
      school: "Ashesi University",
      degree: "BSc Computer Engineering",
      dates: "Sep 2016 – Jun 2020",
      location: "Berekuso, Ghana",
      details: ["GPA: 3.44/4.0"]
    }
  ],
  skills: {
    core: ["React", "TypeScript", "JavaScript", "Node.js", "Express", "Python", "FastAPI"],
    realtime_iot: ["WebSockets", "MQTT", "Raspberry Pi", "Embedded Systems"],
    quality: ["Cypress", "Jest", "Testing Strategies", "Secure-by-design thinking"],
    other: ["Java", "C/C++", "Drupal", "Wireshark"]
  }
};

// Featured products to showcase with live demos
export const featuredProducts: ProjectItem[] = [
  {
    name: "MyCoop Platform",
    dates: "2022 – Present",
    role: "Core Product @ hiveonline",
    links: [{ label: "hiveonline", url: "https://www.hivenetwork.online/" }],
    demoUrl: "https://mycoop.online",
    description: "Digital cooperative management platform with offline-first architecture, mobile money integration, and blockchain-based transaction security.",
    bullets: [
      "Offline-first PWA enabling cooperatives to operate without consistent internet",
      "Mobile money integration for seamless financial transactions",
      "Blockchain integration (Stellar/Hedera) for transparent record-keeping"
    ],
    tags: ["React", "TypeScript", "Offline-first", "Mobile Money", "Blockchain"],
    featured: true
  },
  {
    name: "VSLA Digital Platform",
    dates: "2022 – Present",
    role: "Core Product @ hiveonline",
    links: [{ label: "hiveonline", url: "https://www.hivenetwork.online/" }],
    demoUrl: "https://vsla.online",
    description: "Village Savings and Loan Association digital solution enabling financial inclusion for underserved communities.",
    bullets: [
      "Digitizes traditional savings groups for better financial tracking",
      "Real-time WebSocket synchronization across devices",
      "Microservices architecture for scalability"
    ],
    tags: ["React", "WebSockets", "Microservices", "Financial Inclusion"],
    featured: true
  },
  {
    name: "Geospatial Analytics Dashboard",
    dates: "2024 – Present",
    role: "Frontend Development",
    links: [{ label: "KCRC", url: "https://www.kcrc.rw/" }],
    demoUrl: "https://geospatial-frontend.onrender.com/",
    description: "Data visualization platform for agricultural yield prediction using satellite imagery and machine learning.",
    bullets: [
      "Interactive maps and charts for agricultural data analysis",
      "Integration with AI/ML models for yield prediction",
      "Collaboration with Rwanda Space Agency"
    ],
    tags: ["Python", "Data Visualization", "ML/AI", "Agriculture"],
    featured: true
  }
];

// Impact badges for hero section
export const impactBadges = [
  "Offline-first",
  "Mobile Money",
  "Blockchain (Stellar/Hedera)",
  "WebSockets",
  "FastAPI",
  "MQTT",
  "Vision AI",
  "IoT Systems"
];

// Navigation items
export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];
