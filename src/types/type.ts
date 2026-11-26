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

export type CaseStudyPhase = {
  title: string;
  detail: string;
};

export type CaseStudyDecision = {
  decision: string;
  choice: string;
  tradeoff: string;
};

export type CaseStudyChallenge = {
  challenge: string;
  fix: string;
};

export type ArchitectureGroup = {
  label: string;
  items: string[];
};

export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudy = {
  summary: string;
  context: string;
  problem: string;
  constraints: string[];
  approach: CaseStudyPhase[];
  decisions: CaseStudyDecision[];
  architecture: ArchitectureGroup[];
  challenges: CaseStudyChallenge[];
  results: string[];
  metrics: CaseStudyMetric[];
  improvements: string[];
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
  level: string;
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



export type EducationData = {
  timelineData: EducationEntry[];
  certificationData: CertificationEntry[];
};

export type ExperienceData = {
  companyName: string;
  jobDuration: string;
  jobTitle: string;
  jobDescription: string;
  jobLocation: string;
  jobType: string;
  current: boolean;
  owned: string[];
  shipped: string[];
  techStack: string[];
};
