import { useState } from "react";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import type { Skill } from "../../types/type";
import {
  skillCategoryKeys,
  skillCategoryMeta,
  type SkillCategoryKey,
} from "../../Data/skillCategories";

type SkillConstellationProps = {
  skills: Skill[];
  activeCategory: SkillCategoryKey | "all";
  onSelectCategory: (category: SkillCategoryKey | "all") => void;
  onSelectSkill: (skill: Skill) => void;
};

const CENTER = { x: 500, y: 280 };

const CATEGORY_POSITIONS: Record<SkillCategoryKey, { x: number; y: number }> = {
  frontend: { x: 500, y: 92 },
  backend: { x: 850, y: 280 },
  database: { x: 500, y: 468 },
  tools: { x: 150, y: 280 },
};

const SKILL_POSITIONS: Record<string, { x: number; y: number }> = {
  React: { x: 360, y: 42 },
  TypeScript: { x: 500, y: 28 },
  "Tailwind CSS": { x: 640, y: 42 },
  "Node.js": { x: 930, y: 170 },
  "Express.js": { x: 948, y: 280 },
  Python: { x: 930, y: 390 },
  PostgreSQL: { x: 360, y: 518 },
  MongoDB: { x: 500, y: 534 },
  Firebase: { x: 640, y: 518 },
  Git: { x: 70, y: 170 },
  Docker: { x: 52, y: 280 },
  Figma: { x: 70, y: 390 },
};

function positionStyle(position: { x: number; y: number }) {
  return {
    left: `${position.x / 10}%`,
    top: `${position.y / 5.6}%`,
  };
}

const SkillConstellation = ({
  skills,
  activeCategory,
  onSelectCategory,
  onSelectSkill,
}: SkillConstellationProps) => {
  const [hoveredCategory, setHoveredCategory] =
    useState<SkillCategoryKey | null>(null);

  const highlightedCategory =
    hoveredCategory ?? (activeCategory === "all" ? null : activeCategory);

  const skillByName = new Map(skills.map((skill) => [skill.title, skill]));

  return (
    <div
      className="skill-constellation"
      data-testid="skill-constellation"
      onMouseLeave={() => setHoveredCategory(null)}
    >
      <svg
        viewBox="0 0 1000 560"
        preserveAspectRatio="none"
        className="skill-constellation-lines"
        aria-hidden="true"
      >
        {skillCategoryKeys.map((key) => {
          const category = CATEGORY_POSITIONS[key];
          const isActive = highlightedCategory === key;

          return (
            <g key={key}>
              <line
                x1={CENTER.x}
                y1={CENTER.y}
                x2={category.x}
                y2={category.y}
                className={isActive ? "is-active" : ""}
                vectorEffect="non-scaling-stroke"
              />
              {skillCategoryMeta[key].constellationSkills.map((name) => {
                const position = SKILL_POSITIONS[name];
                if (!position) return null;

                return (
                  <line
                    key={name}
                    x1={category.x}
                    y1={category.y}
                    x2={position.x}
                    y2={position.y}
                    className={isActive ? "is-active" : ""}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      <button
        type="button"
        className="skill-node skill-node-core"
        style={positionStyle(CENTER)}
        onClick={() => onSelectCategory("all")}
        aria-label="Show all skills"
      >
        <span>Full-Stack</span>
        <em>Engineer</em>
      </button>

      {skillCategoryKeys.map((key) => {
        const meta = skillCategoryMeta[key];
        const Icon = meta.icon;
        const isActive = highlightedCategory === key;
        const isDimmed = highlightedCategory !== null && !isActive;

        return (
          <button
            key={key}
            type="button"
            className={`skill-node skill-node-category ${
              isActive ? "is-active" : ""
            } ${isDimmed ? "is-dimmed" : ""}`}
            style={positionStyle(CATEGORY_POSITIONS[key])}
            onClick={() => onSelectCategory(key)}
            onMouseEnter={() => setHoveredCategory(key)}
            onFocus={() => setHoveredCategory(key)}
            aria-pressed={activeCategory === key}
          >
            <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
            {meta.shortLabel}
          </button>
        );
      })}

      {skillCategoryKeys.flatMap((key) =>
        skillCategoryMeta[key].constellationSkills.map((name) => {
          const skill = skillByName.get(name);
          const position = SKILL_POSITIONS[name];

          if (!skill || !position) return null;

          const isDimmed =
            highlightedCategory !== null && highlightedCategory !== key;

          return (
            <button
              key={name}
              type="button"
              className={`skill-node skill-node-skill ${
                isDimmed ? "is-dimmed" : ""
              }`}
              style={positionStyle(position)}
              onClick={() => onSelectSkill(skill)}
              onMouseEnter={() => setHoveredCategory(key)}
              onFocus={() => setHoveredCategory(key)}
              aria-label={`Filter skills by ${skill.title}`}
              data-tooltip-id="skill-node-tooltip"
              data-tooltip-content={skill.title}
            >
              <img src={skill.icon} alt="" aria-hidden="true" />
            </button>
          );
        })
      )}

      <Tooltip
        id="skill-node-tooltip"
        place="top"
        className="skill-node-tooltip"
      />

      <p className="skill-constellation-hint">
        Hover a branch. Click a node to filter the evidence below.
      </p>
    </div>
  );
};

export default SkillConstellation;
