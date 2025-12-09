import { Project, Education, Certification, ExtraCurricular } from './types';
import { 
  Code, 
  Database, 
  Layout, 
  Brain, 
  Mic, 
  BarChart, 
  Award,
  BookOpen,
  Briefcase
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Akshara Siddhireddygari",
  email: "s.akshara2004@gmail.com",
  phone: "(+91) 7093251985",
  title: "Computer Science Engineer",
  objective: "An organized, creative, and goal-driven student with strong communication, problem-solving, and leadership skills. Eager to explore opportunities in Computer Science Engineering, focusing on developing high-quality, efficient projects while continuing to learn and grow in the field."
};

export const SKILLS = [
  { name: "Java", level: 90, icon: Code },
  { name: "Python", level: 85, icon: Code },
  { name: "SQL", level: 80, icon: Database },
  { name: "HTML5 & CSS", level: 95, icon: Layout },
  { name: "React.js & Node.js", level: 75, icon: Layout },
  { name: "PowerBI", level: 70, icon: BarChart },
];

export const EDUCATION_DATA: Education[] = [
  {
    school: "Geetanjali College of Engineering and Technology",
    degree: "Bachelor in Technology (CSE)",
    grade: "CGPA: 8.3",
    location: "Hyderabad"
  },
  {
    school: "Kamala Nehru Polytechnic for Women",
    degree: "Diploma in Computer Science Engineering",
    grade: "CGPA: 8.4",
    location: "Hyderabad"
  },
  {
    school: "Sri Sai Public School",
    degree: "Board of Secondary Education",
    grade: "CGPA: 9.8",
    location: "Hyderabad"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "Detection of Breast Cancer using Data Science",
    description: "Developed a detection model using data science techniques to identify malignant cases. Preprocessed patient data, applied feature engineering, and implemented SVM for accurate early diagnosis.",
    tech: ["Python", "SVM", "Data Science"]
  },
  {
    title: "Sentiment Analysis using Machine Learning",
    description: "Developed a system to classify text as positive, negative, or neutral. Applied TF-IDF and word embeddings, evaluating performance using precision, recall, and F1-score.",
    tech: ["ML", "NLP", "Python"]
  },
  {
    title: "Medical Chatbot using Neural Networks",
    description: "Built a chatbot to answer health-related queries using intent recognition and entity extraction, trained on medical QA data for accurate responses.",
    tech: ["Neural Networks", "NLP", "Deep Learning"]
  },
  {
    title: "Voice Assistant using Python Libraries",
    description: "Created a voice assistant using Speech Recognition and gTTS/pyttsx3. Integrated APIs for real-time information and implemented command processing with VUI design.",
    tech: ["Python", "Speech Recognition", "API"]
  },
  {
    title: "Restaurant Website",
    description: "Full-stack website with responsive UIs, online menu, reservations, and contact forms. Built using modern web technologies to enhance customer engagement.",
    tech: ["React.js", "Node.js", "Flask", "SQL"]
  },
  {
    title: "Social Media Dashboard using Power BI",
    description: "Interactive dashboard visualizing key metrics to transform raw data into actionable insights for marketing strategies.",
    tech: ["Power BI", "Data Visualization"]
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  { name: "Data Analyst", issuer: "TATA" },
  { name: "AI Intern", issuer: "EDU Skills" },
  { name: "Computer Networks", issuer: "CISCO Networking Academy" },
  { name: "Success Skill Development", issuer: "JNTUH" }
];

export const EXTRACURRICULAR_DATA: ExtraCurricular[] = [
  { role: "Co-Organizer", event: "Nirmitee 2017 (National Symposium of Civil Dept)", year: "2017" },
  { role: "Attendee", event: "Workshop on Autodesk Revit at IIT Bombay", year: "2014" },
  { role: "Winner", event: "Inter Departmental Football Competition", year: "2015" },
  { role: "Member", event: "Rotaract Club Of Pune Pride", year: "2014-2017" },
  { role: "Regional Marketing Manager", event: "OUST (Start-up)", year: "N/A" }
];