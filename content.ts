// All site content lives here. Edit this file to update the portfolio.
// Empty strings are hidden automatically. Nothing here is invented: items marked
// "placeholder" are examples for you to replace.

export type TimelineItem = { period: string; title: string; org: string; place?: string };
export type Project = {
  title: string; summary: string; tech: string[]; features: string[];
  github?: string; demo?: string; placeholder?: boolean;
};

export const site = {
  url: "https://your-domain.com", // TODO: replace with your real domain
  cv: "/cv.pdf",                  // TODO: put a privacy-trimmed CV at public/cv.pdf
};

export const profile = {
  name: "Nusrat Jahan Chowdhury Trishna",
  first: "Nusrat",
  role: "English Major · Public Speaker · Debater",
  university: "Daffodil International University",
  email: "trishna242-10-084@diu.edu.bd",
  phone: "", // optional: only add if you want it public
  links: {
    facebook: "https://www.facebook.com/share/1BbCMM56vq/",
    linkedin: "", // TODO
    github: "",   // TODO
  },
  intro:
    "A dedicated and enthusiastic English major with a strong foundation in language, literature, and communication, seeking opportunities in research, writing, and critical analysis.",
  about: [
    "I am pursuing a Bachelor of Arts in English at Daffodil International University (2024–2028). My academic path is built around language, literature, and communication, and I enjoy turning ideas into clear writing and confident speech.",
    "Beyond the classroom I have taken part in debate, public speaking, scouting, volunteering, and youth forums, including an Asia Pacific regional forum in Taiwan in 2025.",
    "I am looking for internships, research opportunities, and professional connections where I can apply my skills in writing, research, and critical analysis in a challenging, dynamic environment.",
  ],
  interests: ["Creative Writing", "Camping", "Public Speaking", "Anchoring", "Travel & Cultural Exploration", "Entrepreneurship"],
};

export const skills = [
  { title: "Languages", items: ["English (fluent)", "Bengali (fluent)", "Korean (Level 1)"] },
  { title: "Writing & Editing", items: ["Creative writing", "Academic writing", "Essay composition"] },
  { title: "Communication & Leadership", items: ["Verbal communication", "Written communication", "Public speaking", "Debate", "Team leadership"] },
  { title: "Currently developing", items: ["Academic research"] },
];

export const projects: Project[] = [
  {
    title: "Your first project (placeholder)",
    summary: "Replace this with a short description of a real project: what problem it addresses and what you did.",
    tech: ["Tool or method"], features: ["Key feature or outcome", "Another feature or outcome"],
    github: "", demo: "", placeholder: true,
  },
  {
    title: "Your second project (placeholder)",
    summary: "Add a paper, essay, campaign, or event you organised. Only list results you can verify.",
    tech: ["Tool or method"], features: ["Key feature or outcome", "Another feature or outcome"],
    github: "", demo: "", placeholder: true,
  },
];

export const experience: TimelineItem[] = [
  { period: "2025", title: "Asia Pacific Regional Scout Youth Forum", org: "Scouting", place: "Taiwan" },
  { period: "2025", title: "National Youth Forum", org: "Youth forum", place: "Mouchak, Gazipur" },
  { period: "2024", title: "National Public Speaker", org: "Daffodil International University" },
  { period: "Since 2023", title: "Moderator", org: "Sathi Motors" },
  { period: "University", title: "Volunteer", org: "Change Together Club, Daffodil International University" },
  { period: "2019–2021", title: "National Debater", org: "Mirpur Bangla High School & College" },
];

export const education = [
  { period: "2024–2028", title: "Bachelor of Arts in English", org: "Daffodil International University", note: "Result: in progress" },
  { period: "2023", title: "Higher Secondary Certificate", org: "Monipur Uccha Biddalaya & College", note: "GPA 4.83 / 5.00" },
  { period: "2021", title: "Secondary School Certificate", org: "Mirpur Bangla High School", note: "GPA 4.56 / 5.00" },
];

export const certifications = [
  { year: "2024", title: "Spoken English & Phonetics", issuer: "Mentors", result: "Score: 82%" },
  { year: "2023", title: "Foundation Grammar and Writing", issuer: "Mentors", result: "Score: 72%" },
];

export const achievements = [
  { title: "National Debater", detail: "Represented Mirpur Bangla High School & College, 2019–2021." },
  { title: "National Public Speaker", detail: "Daffodil International University, 2024." },
  { title: "Academic record", detail: "HSC GPA 4.83 / 5.00 (2023) and SSC GPA 4.56 / 5.00 (2021)." },
];

export const research = {
  note: "Research is in progress. Edit these themes to match your focus as it develops.",
  themes: ["Language and communication", "Literature", "Critical analysis"],
};
