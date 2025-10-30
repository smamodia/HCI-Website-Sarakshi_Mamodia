
import { Project, Experience, Education, Skill, Certification, Achievement, Extracurricular } from './types';

export const NAME = "Sarakshi Mamodia";
export const LOCATION = "Mumbai, Maharashtra";
export const CONTACT = {
  phone: "+91 9079190279",
  email: "sarakshi.mamodia@gmail.com",
};
export const SOCIALS = {
  linkedin: "https://linkedin.com/in/sarakshi-mamodia",
  github: "https://github.com/smamodia",
};

export const PROFESSIONAL_SUMMARY = "A dedicated B.Tech Computer Science student at VJTI with a profound interest in Artificial Intelligence, Machine Learning, and scalable system design. Gaining practical experience in fraud detection with the Google Maps team (Summer 2025), I am honing my skills in LLM prompting and data analysis. I am passionate about leveraging code to build intelligent, impactful systems and enjoy exploring creativity through dance and conducting workshops.";

export const EXPERIENCES: Experience[] = [
  {
    role: "Associate Software Developer Intern",
    company: "Google Maps",
    period: "Summer 2025",
    description: [
      "Worked with the Fraud Detection team to identify and mitigate fraudulent activities.",
      "Developed and implemented LLM-based solutions for identifying sophisticated patterns in user-generated content.",
      "Performed SQL-driven cluster anomaly analysis to uncover hidden fraud rings and unusual behavior.",
    ],
    skills: ["LLM Prompting", "Python", "SQL", "Data Analysis", "Model Evaluation"],
  },
];

export const EDUCATION: Education[] = [
    {
        institution: "Veermata Jijabai Technological Institute (VJTI)",
        degree: "B.Tech in Computer Science (Minor: Signal & Image Processing)",
        details: "Engaged in a comprehensive curriculum focused on core computer science principles and specialized in signal and image processing."
    },
    {
        institution: "New Bombay City School",
        degree: "Grade XII",
        details: "Achieved 94.8% in board examinations, with a CET Percentile of 99.05."
    }
];

export const PROJECTS: Project[] = [
  {
    title: "AI Travel Planner System",
    description: "Led a team to build a personalized travel planning system using CrewAI and external APIs, automating itinerary creation based on user preferences.",
    tags: ["Python", "Machine Learning", "CrewAI", "APIs", "System Design"],
    repoUrl: "https://github.com/smamodia/CerebroX",
  },
  {
    title: "Movie Recommendation System",
    description: "Developed a content-based filtering system using cosine similarity. Enhanced recommendation accuracy through metadata analysis and improved scoring metrics.",
    tags: ["Python", "Pandas", "Scikit-learn", "Cosine Similarity"],
    repoUrl: "https://github.com/smamodia/movie-recommendation-system",
  },
];

export const SKILLS: Skill[] = [
  {
    category: "Languages",
    items: ["Python", "C++", "HTML/CSS", "SQL"],
  },
  {
    category: "Tools & Frameworks",
    items: ["VS Code", "Git", "Jupyter Notebook", "Pandas", "Scikit-learn"],
  },
  {
    category: "Technologies",
    items: ["Linux", "GitHub", "Machine Learning", "LLMs"],
  },
];

export const CERTIFICATIONS: Certification[] = [
    { title: "Pathways to Google", issuer: "Resume, Interview, Imposter Syndrome Workshops" },
    { title: "Hacktoberfest L2", issuer: "DigitalOcean" },
    { title: "Neural Networks and Deep Learning", issuer: "Coursera" },
    { title: "Improving Deep Neural Networks", issuer: "Coursera" },
    { title: "Open Source Development with Git and GitHub", issuer: "Coursera" },
];

export const ACHIEVEMENTS: Achievement[] = [
    { title: "National-level Garba Dance performer" },
    { title: "Ranked among the Top 10 in Grade 12 Board Examinations" },
    { title: "Qualified for JEE Advanced" },
];

export const EXTRACURRICULARS: Extracurricular[] = [
    {
        role: "Digital Sector Member",
        organization: "SY Committee, Pratibimb",
        description: [
            "Managed social media presence and engagement for college events.",
            "Coordinated logistics and promotion for various student activities.",
            "Volunteered in organizing and executing college hackathons."
        ]
    }
];

export const NAV_LINKS = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
];
