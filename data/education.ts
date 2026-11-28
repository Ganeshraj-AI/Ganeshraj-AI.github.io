export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  status: string;
  description: string;
  highlights: string[];
  graduationDate?: string;
  cgpa?: string;
}

export const education: EducationItem[] = [
  {
    id: "edu-01",
    degree: "Bachelor of Science",
    field: "Artificial Intelligence and Machine Learning",
    institution: "Pillai College (Autonomous), Pillai University",
    location: "Panvel, Maharashtra, India",
    status: "Currently pursuing",
    description:
      "Undergraduate degree covering AI/ML fundamentals, programming, mathematics, data science, and systems concepts. Applying academic learning through personal projects.",
    highlights: [
      "Machine Learning & Deep Learning",
      "Python Programming",
      "Data Structures & Algorithms",
      "Mathematics for AI/ML",
      "Computer Vision",
      "Database Management",
    ],
    // graduationDate and cgpa intentionally omitted — to be added when available
  },
];
