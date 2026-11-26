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

const CENTER = { x: 500, y: 310 };

const CATEGORY_POSITIONS: Record<SkillCategoryKey, { x: number; y: number }> = {
  frontend: { x: 500, y: 100 },
  backend: { x: 860, y: 310 },
  database: { x: 500, y: 510 },
  tools: { x: 140, y: 310 },
};

const SKILL_POSITIONS: Record<string, { x: number; y: number }> = {
  React: { x: 350, y: 50 },
  TypeScript: { x: 500, y: 36 },
  "Tailwind CSS": { x: 650, y: 50 },
  "Node.js": { x: 922, y: 185 },
  "Express.js": { x: 936, y: 310 },
  Python: { x: 922, y: 435 },
  PostgreSQL: { x: 350, y: 542 },
  MongoDB: { x: 500, y: 556 },
  Firebase: { x: 650, y: 542 },
  Git: { x: 78, y: 185 },
  Docker: { x: 62, y: 310 },
  Figma: { x: 78, y: 435 },
};

function positionStyle(position: { x: number; y: number }) {
  return {
    left: `${position.x / 10}%`,
    top: `${position.y / 6.2}%`,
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
        viewBox="0 0 1000 620"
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
            <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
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

      <div
        className="skill-constellation-legend"
        aria-label="Skill status legend"
      >
        <span className="legend-core">
          <i aria-hidden="true" />
          Core
        </span>
        <span className="legend-comfortable">
          <i aria-hidden="true" />
          Comfortable
        </span>
        <span className="legend-exploring">
          <i aria-hidden="true" />
          Exploring
        </span>
      </div>

      <p className="skill-constellation-hint">
        Hover a branch. Click a node to filter the evidence below.
      </p>
    </div>
  );
};

export default SkillConstellation;
