// ─── TypeScript Interfaces ───────────────────────────────────────────────────

export interface ContactInfo {
  location: string;
  email: string;
  website: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  type: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Organization {
  role: string;
  period: string;
  responsibilities: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  period: string;
}

export interface Project {
  name: string;
  tagline: string;
  year: string;
  description: string;
  technologies: string[];
  responsibilities: string;
  image?: string;
  url?: string;
}

export interface ResumeData {
  name: string;
  title: string;
  avatar?: string;
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  organizations: Organization[];
  certifications: Certification[];
  projects: Project[];
  languages: string[];
}

// ─── Resume Data ─────────────────────────────────────────────────────────────

export const resumeData: ResumeData = {
  name: "Fachrul Hakim",
  title: "Software Engineer",
  avatar: "/data/avatar.jpg",

  contact: {
    location: "Pekanbaru, Riau, Indonesia",
    email: "hakimfchrl@gmail.com",
    website: "hakimfchrl.my.id",
  },

  summary:
    "As a person who is enthusiastic about website development, I always want to develop in this field of information technology. I am a person who is easy to learn and can be cooperated with. I always want to create and develop useful applications, and I am open to collaboration with anyone who has innovation and motivation.",

  skills: [
    {
      category: "Programming Languages",
      items: ["PHP", "Javascript", "Go", "Python"],
    },
    {
      category: "Tools & Technologies",
      items: [
        "Laravel",
        "Express",
        "FastAPI",
        "Gin",
        "Linux",
        "MySQL",
        "PostgreSQL",
        "Elasticsearch",
        "Git",
        "CI/CD",
        "n8n",
        "Docker",
      ],
    },
    {
      category: "Key Skills",
      items: [
        "Software Engineer",
        "DevOps Engineer",
        "Back-end Developer",
        "AI Automation",
      ],
    },
  ],

  experience: [
    {
      title: "Server Analyst",
      company: "Arifin Achmad Hospital",
      type: "Employment",
      period: "Jan 2026 – Present",
      responsibilities: [
        "Managed and maintained legacy Linux-based Virtual Machines (VMs) for separate Development and Production environments, ensuring uptime for critical hospital services.",
        "Configured and tuned traditional web server stacks (Nginx, PHP-FPM, PostgreSQL) directly on VMs to support legacy monolithic applications.",
        "Spearheaded infrastructure modernization by gradually migrating legacy applications to Docker containers, resolving environment inconsistency issues between dev and prod.",
        "Standardized deployment workflows by implementing a Git-based update system to replace manual file transfers.",
        "Secured the infrastructure during the transition period by maintaining strict firewall rules and managing port configurations.",
        "Implemented automated backup strategies for both legacy and containerized databases to guarantee data integrity.",
        "Troubleshot complex production issues, including resolving dependency conflicts and permission errors during the migration process.",
      ],
    },
    {
      title: "Software Developer",
      company: "Arifin Achmad Hospital",
      type: "Employment",
      period: "Feb 2025 – Jan 2026",
      responsibilities: [
        "Developed & maintained complex hospital applications using a Monorepo architecture to streamline development across multiple modules.",
        "Built and integrated Single Sign-On (SSO) and Pharmacy (SIMFARSAA) management systems using Yii2 (PHP 7.4) and React.",
        "Designed and optimized database schemas for high-volume hospital transactions and automated routine tasks using Cronjobs.",
        "Collaborated with the IT team to troubleshoot application bugs and improve existing modules.",
      ],
    },
    {
      title: "Web Developer",
      company: "Arifin Achmad Hospital",
      type: "Internship",
      period: "Feb 2023 – Mar 2023",
      responsibilities: [
        "Assist the Developer Team of Arifin Achmad Hospital.",
        "Create a Website Manual Book for SIMFARSAA Application (Pharmacy Information Management System of RS Arifin Achmad), containing tutorials for each role or employee to use SIMFARSAA Application.",
      ],
    },
    {
      title: "IT Staff",
      company: "Meranti Regent's Office",
      type: "Part Time Employment",
      period: "Aug 2020 – Jan 2021",
      responsibilities: [
        "Help solve computer-related problems.",
        "Help repair hardware and software.",
      ],
    },
    {
      title: "IT Support",
      company: "AMIK Mahaputra",
      type: "Internship",
      period: "2018",
      responsibilities: [
        "Help solve computer-related problems.",
        "Help repair hardware and software.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Informatics Engineering",
      institution:
        "State Islamic University of Sultan Syarif Kasim Riau",
      period: "Sep 2020 – Dec 2024",
    },
  ],

  organizations: [
    {
      role: "Leader of Unity Engineering",
      period: "Sep 2020 – Dec 2024",
      responsibilities: [
        "Lead 20+ members as a core team, Manage communication between roles with members, lecturers, and external parties.",
      ],
    },
  ],

  certifications: [
    {
      name: "Programmer",
      issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
      period: "2025 – 2028",
    },
    {
      name: "PHP",
      issuer: "Sololearn",
      period: "Mar 2022 – Apr 2022",
    },
    {
      name: "Javascript",
      issuer: "Sololearn",
      period: "May 2022 – Jun 2022",
    },
    {
      name: "MySQL",
      issuer: "Sololearn",
      period: "May 2022 – Jun 2022",
    },
  ],

  projects: [
    {
      name: "Sisihin",
      tagline: "AI-Powered Financial Tracking Platform",
      year: "2025",
      description:
        "Founded and developed a SaaS product for personal finance management that integrates seamlessly across Web, WhatsApp, and Telegram. Features an AI-driven engine that automatically categorizes transactions based on natural language input (NLP) and provides spending insights.",
      technologies: [
        "FastAPI",
        "React",
        "Telegram Bot API",
        "WhatsApp Cloud API",
        "PostgreSQL",
        "Docker",
        "VPS",
      ],
      responsibilities:
        "Designed the SaaS architecture, implemented the AI automation pipeline for transaction processing, and managed the deployment on cloud infrastructure.",
      // image: "/projects/sisihin.png",
      // url: "https://sisihin.com",
    },
    {
      name: "Smart Enterprise POS",
      tagline: "Point of Sales System with AI Assistant",
      year: "2025",
      description:
        "Engineered a high-performance, enterprise-grade Point of Sale (POS) application designed for high-volume retail. Integrated an intelligent AI Assistant to help business owners analyze sales trends, forecast inventory needs, and generate automated performance reports. Built using a microservices architecture to ensure scalability and stability.",
      technologies: [
        "Laravel",
        "React",
        "Flutter",
        "PostgreSQL",
        "Docker",
        "VPS",
      ],
      responsibilities:
        "Designed the SaaS architecture, implemented the AI automation pipeline for transaction processing, and managed the deployment on cloud infrastructure.",
    },
    {
      name: "E-Mufassir.com",
      tagline: "Moslem Assistant",
      year: "2024",
      description:
        "Developed a comprehensive digital assistant for Muslims, providing features such as Quranic Tafseer, Chatbot, Fiqh, and Search Engine.",
      technologies: [
        "Laravel",
        "Flutter",
        "GPT",
        "Flask",
        "Wordpress",
        "Golang",
        "Vue",
        "Elasticsearch",
      ],
      responsibilities:
        "Designed and implemented frontend using Vue and backend services using Golang. Developed a Search Engine using Elasticsearch.",
      // image: "/projects/e-mufassir.png",
      // url: "https://e-mufassir.com",
    },
    {
      name: "Edu Smart Interest integrated with AI",
      tagline: "SIAKAD",
      year: "2024",
      description:
        "An academic website integrated with AI Gemini to help lecturers create automated exam materials and questions for each student by simply entering keywords. These materials and exam questions are different for each student because they are created based on the student's own interests. And lecturers can automatically correct the student's exam results using AI Gemini.",
      technologies: ["Laravel", "Gemini AI"],
      responsibilities:
        "Designed, Implemented, and Develop Edu Smart Interest integrated with AI.",
    },
    {
      name: "Diagno Smart integrated with AI",
      tagline: "SIAKAD",
      year: "2024",
      description:
        "An academic website integrated with AI Gemini to help Medical and Nursing Students analyze patient diseases with a question and answer model through 3 stages, namely Symptoms, Diagnosis and Solution. After each question and answer from these 3 stages, AI will provide results from analyzing Symptoms, Diagnosis and recommending Solutions.",
      technologies: ["Laravel", "Gemini AI"],
      responsibilities:
        "Designed, Implemented, and Develop Diagno Smart integrated with AI.",
    },
    {
      name: "Bangmolstore.com",
      tagline: "Topup Games Website",
      year: "2023",
      description:
        "An online topup games website applications that are integrated with third parties such as payment gateways, wa gateways, and APIs.",
      technologies: ["Laravel", "Tripay", "Digiflazz", "MySQL"],
      responsibilities:
        "Designed, Implemented, and Develop Bangmolstore.com.",
    },
    {
      name: "Bayanuna",
      tagline: "Community Website",
      year: "2024",
      description:
        "A Website Application for the Bayanuna Community with JWT Implementation.",
      technologies: ["Express", "React", "MongoDB"],
      responsibilities:
        "Designed, Implemented, and Develop Bayanuna.",
    },
    {
      name: "Sertifikasi",
      tagline: "Data Management Website",
      year: "2024",
      description:
        "A Website Application for UPT PMKP Certification Data Collection.",
      technologies: ["Laravel", "React", "MySQL"],
      responsibilities:
        "Designed, Implemented, and Develop Sertifikasi.",
    },
    {
      name: "Kecamatan Tuah Madani",
      tagline: "Website Profile, Multirole",
      year: "2023",
      description:
        "A Website Profile Application with Multi Role Implementation for Tuah Madani Sub-district, containing profile, blog, and election data.",
      technologies: ["Laravel", "MySQL"],
      responsibilities:
        "Designed, Implemented, and Develop Kecamatan Tuah Madani.",
    },
    {
      name: "RSUD Arifin Achmad",
      tagline: "Website Manualbook / Documentation",
      year: "2023",
      description:
        "A Website Manual Book for SIMFARSAA Application (Pharmacy Information Management System of RS Arifin Achmad).",
      technologies: ["Codeigniter", "MySQL"],
      responsibilities:
        "Designed, Implemented, and Develop RSUD Arifin Achmad Manualbook.",
    },
  ],

  languages: ["English", "Indonesian"],
};
