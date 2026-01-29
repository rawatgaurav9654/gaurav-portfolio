import { Experience, Project, Education, SkillCategory } from './types';
import { Brain, Globe, Database, Terminal, Cpu } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Gaurav Singh Rawat",
  email: "rawatgaurav9654@gmail.com",
  phone: "9654983297",
  linkedin: "https://www.linkedin.com/in/gaurav-rawat-3b5515230",
  role: "Software Developer | AI & Full Stack",
  location: "Noida / Delhi, India",
  summary: "Software Developer with expertise in Full Stack Web Development and AI/ML integration. Proven track record in building scalable systems, from AI-powered resume search engines using Vertex AI to video analysis pipelines with YOLO. Skilled in Next.js, Node.js, Python, and cloud infrastructure."
};

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["C/C++", "Python", "JavaScript", "TypeScript", "SQL"]
  },
  {
    name: "Web Development",
    skills: ["React", "Next.js", "Node.js", "Redux", "HTML/CSS", "Tailwind"]
  },
  {
    name: "AI / ML",
    skills: ["Vertex AI", "YOLO", "Hugging Face", "RAG", "Vectorization", "Embeddings", "Ollama"]
  },
  {
    name: "Infrastructure & Tools",
    skills: ["MongoDB", "SQL", "Git", "Exotel API", "NetCoreMail", "Linux/Windows/Mac"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "exp-1",
    role: "Software Developer",
    company: "Team Computers Pvt. Ltd",
    period: "May 2025 - Present", // Kept strictly as per resume text
    location: "Noida Sec 16",
    achievements: [
      "Developed a resume search engine for 30,000+ resumes using Vertex AI with vector embeddings and semantic search.",
      "Implemented a video analysis system leveraging YOLO, NumPy, Matplotlib for candidate behavior tracking (blinks, head movement).",
      "Built an IVR system integrated with Exotel APIs for automated interview scheduling.",
      "Optimized Node.js + MySQL backend integrating with Next.js frontend for enhanced scalability."
    ]
  },
  {
    id: "exp-2",
    role: "Junior Full Stack Developer",
    company: "Katchin Tech Pvt. Ltd.",
    period: "Apr 2024 - May 2025",
    location: "Dwarka, Delhi",
    achievements: [
      "Contributed to full-stack web apps using Next.js, React, and Node.js.",
      "Designed and managed databases with SQL, creating models to support dynamic content.",
      "Optimized API performance and data flow working with senior developers.",
      "Applied DSA principles to improve code efficiency and product scalability."
    ]
  },
  {
    id: "exp-3",
    role: "Web Developer Intern",
    company: "Team Computers",
    period: "Jan 2024 - Apr 2024",
    location: "Delhi",
    achievements: [
      "Assisted in frontend development and API integration for live client projects.",
      "Collaborated on creating responsive, user-friendly web pages."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-6",
    title: "AI-Powered Voice Calling Agent",
    company: "Personal Project",
    type: "AI/ML",
    description: [
      "Developed a real-time conversational AI agent using ElevenLabs and Twilio.",
      "Integrated OpenAI for intelligent response generation and natural dialogue flow.",
      "Handles low-latency audio streaming via WebSockets for seamless calling experience."
    ],
    technologies: ["ElevenLabs", "Twilio", "OpenAI", "WebSockets", "Node.js"]
  },
  {
    id: "proj-1",
    title: "AI-Powered Resume Search Engine",
    company: "Team Computers",
    type: "AI/ML",
    description: [
      "Search system for 30,000+ resumes using Google Vertex AI.",
      "Applied vector embeddings for natural language querying.",
      "Scalable architecture for fast, intelligent search results."
    ],
    technologies: ["Vertex AI", "Python", "Vector DB", "Embeddings"]
  },
  {
    id: "proj-2",
    title: "Interview Video Analysis System",
    company: "Team Computers",
    type: "AI/ML",
    description: [
      "Video analysis pipeline utilizing YOLO and ML libraries.",
      "Tracks behaviors (blinks, phone usage) and transcribes speech.",
      "Generates AI-driven insights on candidate confidence and communication."
    ],
    technologies: ["YOLO", "NumPy", "Matplotlib", "Speech-to-Text"]
  },
  {
    id: "proj-3",
    title: "IVR Interview Scheduling System",
    company: "Team Computers",
    type: "System",
    description: [
      "Automated scheduling via Exotel APIs.",
      "Handles slot booking, recalls, and rescheduling automatically.",
      "Integrates NetCoreMail and Google Calendar for confirmations."
    ],
    technologies: ["Exotel API", "Node.js", "Google Calendar API"]
  },
  {
    id: "proj-4",
    title: "House of Tallium",
    company: "Katchin Tech",
    type: "Web Dev",
    description: [
      "E-commerce for Ayurvedic products using Next.js and Node.js.",
      "Features: Product catalog, cart, payment gateway.",
      "Optimized SEO with Server-Side Rendering (SSR)."
    ],
    technologies: ["Next.js", "Node.js", "NestJS", "SQL"]
  },
  {
    id: "proj-5",
    title: "Sportz Club",
    company: "Katchin Tech",
    type: "Web Dev",
    description: [
      "Sports club website with Algolia Search integration.",
      "Real-time filtering and sorting for products.",
      "Secure checkout and user authentication flows."
    ],
    technologies: ["Next.js", "Algolia", "Node.js", "Auth"]
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "Chandigarh Group of Colleges",
    degree: "Computer Science Engineering",
    period: "Aug 2020 - Aug 2024",
    details: "CGPA: 7.86 | Mohali, Punjab"
  },
  {
    institution: "Sanjeevani Public School",
    degree: "Class XII (Non-Med)",
    period: "2019-2020",
    details: "Percentage: 78% | Delhi, India"
  }
];

export const CERTIFICATES = [
  "Perfection Certificate in C++ (Coding Ninjas)",
  "Perfection Certificate in DSA (Coding Ninjas)",
  "AI/ML for NLP ANN (Udemy - Pursuing)"
];

export const NAV_LINKS = [
  { name: 'Home', path: '/', icon: Terminal },
  { name: 'About', path: '/about', icon: Cpu },
  { name: 'Experience', path: '/experience', icon: Globe },
  { name: 'Projects', path: '/projects', icon: Brain },
  { name: 'Contact', path: '/contact', icon: Database },
];