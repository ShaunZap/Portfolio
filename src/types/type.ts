export type SkillStatus = "core" | "comfortable" | "exploring";

export type SkillProjectRef = {
  label: string;
  href: string;
};

export type Skill = {
  title: string;
  icon: string;
  category: "frontend" | "backend" | "database" | "tools";
  status: SkillStatus;
  description: string;
  highlights: string[];
  usedIn?: SkillProjectRef[];
  moreInfoLink: string;
};

export type SkillsData = {
  frontendData: Skill[];
  backEndData: Skill[];
  databaseData: Skill[];
  otherToolsData: Skill[];
};

export type CaseStudy = {
  summary: string;
  problem: string;
  approach: string[];
  highlights: string[];
  learned: string;
};

export type ProjectData = {
  slug: string;
  projectImages: string[];
  projectTitle: string;
  projectDescription: string;
  role: string;
  timeline: string;
  caseStudy: CaseStudy;
  techStackIcons: {
    icon: string;
    name: string;
  }[];
  projectLinks: {
    live: string;
    github: string;
  };
};

export type HobbyCategory = {
  title: string;
  items: string[];
};

export type AboutDatas = {
  profilePic: string;
  description: string;
  subtitle: string;
  description2: string;
  availability: string;
  location: string;
  focus: string[];
  currently: string;
  hobbies: {
    anime: HobbyCategory;
    gaming: HobbyCategory;
    manga: HobbyCategory;
  };
};

export type EducationEntry = {
  degree: string;
  institution: string;
  duration: string;
  gpa: string;
  highlights: string[];
};

export type CertificationEntry = {
  courseName: string;
  authorName: string;
  description: string;
  tags: string[];
};

export type InstitutionEntry = {
  institutionName: string;
  institutionIcon: string;
  email: string;
  address: string;
  websiteLink: string;
};

export type EducationData = {
  timelineData: EducationEntry[];
  certificationData: CertificationEntry[];
  institutionData: InstitutionEntry[];
};

export type ExperienceData = {
  companyName: string;
  jobDuration: string;
  jobTitle: string;
  jobDescription: string;
  jobLocation: string;
  techStack: string[];
};
