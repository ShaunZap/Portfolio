import { Cloud, Database, LayoutGrid, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillCategoryKey = "frontend" | "backend" | "database" | "tools";

export type SkillCategoryMeta = {
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  constellationSkills: string[];
};

export const skillCategoryMeta: Record<SkillCategoryKey, SkillCategoryMeta> = {
  frontend: {
    label: "Front-End Development",
    shortLabel: "Frontend",
    icon: LayoutGrid,
    constellationSkills: ["React", "TypeScript", "Tailwind CSS"],
  },
  backend: {
    label: "Back-End Development",
    shortLabel: "Backend",
    icon: Server,
    constellationSkills: ["Node.js", "Express.js", "Python"],
  },
  database: {
    label: "Databases",
    shortLabel: "Databases",
    icon: Database,
    constellationSkills: ["PostgreSQL", "MongoDB", "Firebase"],
  },
  tools: {
    label: "Other Tools & Technologies",
    shortLabel: "Tools",
    icon: Cloud,
    constellationSkills: ["Git", "Docker", "Figma"],
  },
};

export const skillCategoryKeys = Object.keys(
  skillCategoryMeta
) as SkillCategoryKey[];
