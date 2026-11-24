import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { div as MDiv } from "motion/react-client";
import { ArrowUpRight, Search, Sparkles, X } from "lucide-react";
import ReusableTitle from "./sub-components/ReusableTitle";
import SkillConstellation from "./sub-components/SkillConstellation";
import { skillsData } from "../Data/Data";
import {
  skillCategoryKeys,
  skillCategoryMeta,
  type SkillCategoryKey,
} from "../Data/skillCategories";
import type { Skill, SkillStatus } from "../types/type";
import {
  defaultSpring,
  fadeIn,
  smallAnimations,
} from "../animations/animation";
import "../styles/SkillComp.css";

const statusLabel: Record<SkillStatus, string> = {
  core: "Core",
  comfortable: "Comfortable",
  exploring: "Exploring",
};

const skillsByCategory: Record<SkillCategoryKey, Skill[]> = {
  frontend: skillsData.frontendData,
  backend: skillsData.backEndData,
  database: skillsData.databaseData,
  tools: skillsData.otherToolsData,
};

const allSkills = skillCategoryKeys.flatMap((key) => skillsByCategory[key]);

const matchesQuery = (skill: Skill, query: string) => {
  if (!query) return true;

  const haystack = [
    skill.title,
    skill.description,
    skill.status,
    ...skill.highlights,
    ...(skill.usedIn?.map((project) => project.label) ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
};

const SkillCard = ({ skill }: { skill: Skill }) => (
  <MDiv
    className="skill-card"
    data-testid="skill-cards"
    initial={fadeIn.initialy}
    whileInView={fadeIn.whileInViewy}
    whileHover={smallAnimations.whileHover}
    transition={defaultSpring}
  >
    <div className="skill-card-head">
      <div className="skill-card-title">
        <img src={skill.icon} alt={skill.title} />
        <h4>{skill.title}</h4>
      </div>
      <span className={`skill-status status-${skill.status}`}>
        {statusLabel[skill.status]}
      </span>
    </div>

    <p className="skill-card-description">{skill.description}</p>

    <div className="skill-highlights">
      {skill.highlights.map((highlight) => (
        <span className="skill-highlight" key={highlight}>
          {highlight}
        </span>
      ))}
    </div>

    {skill.usedIn && skill.usedIn.length > 0 && (
      <div className="skill-used-in">
        <span className="skill-used-in-label">Used in</span>
        <div className="skill-used-in-links">
          {skill.usedIn.map((project) => (
            <Link key={project.label} to={project.href}>
              {project.label}
            </Link>
          ))}
        </div>
      </div>
    )}

    <a
      className="skill-more"
      href={skill.moreInfoLink}
      target="_blank"
      rel="noopener noreferrer"
    >
      Docs
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  </MDiv>
);

const CategoryHeader = ({
  category,
  count,
}: {
  category: SkillCategoryKey;
  count: number;
}) => {
  const meta = skillCategoryMeta[category];
  const Icon = meta.icon;

  return (
    <div className="skill-category-head" id={`skills-${category}-title`}>
      <Icon className="skill-category-icon" size={34} strokeWidth={1} aria-hidden="true" />
      <h2>{meta.label}</h2>
      <span>{count}</span>
    </div>
  );
};

const SkillsComp = () => {
  const [activeCategory, setActiveCategory] = useState<
    SkillCategoryKey | "all"
  >("all");
  const [query, setQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeCategory === "all" ? skillCategoryKeys : [activeCategory];

  const filteredByCategory = useMemo(
    () =>
      Object.fromEntries(
        skillCategoryKeys.map((key) => [
          key,
          skillsByCategory[key].filter((skill) =>
            matchesQuery(skill, query.trim().toLowerCase())
          ),
        ])
      ) as Record<SkillCategoryKey, Skill[]>,
    [query]
  );

  const filteredSkills = useMemo(
    () =>
      visibleCategories.flatMap((key) => filteredByCategory[key]),
    [visibleCategories, filteredByCategory]
  );

  const exploringSkills = useMemo(
    () => allSkills.filter((skill) => skill.status === "exploring"),
    []
  );

  const clearFilters = () => {
    setActiveCategory("all");
    setQuery("");
  };

  const selectCategory = (category: SkillCategoryKey | "all") => {
    setActiveCategory(category);
    resultsRef.current?.scrollIntoView?.({
      behavior: "smooth",
      block: "start",
    });
  };

  const selectSkill = (skill: Skill) => {
    setActiveCategory(skill.category);
    setQuery(skill.title);
    resultsRef.current?.scrollIntoView?.({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      <ReusableTitle title={"Skills"} />

      <div className="skills-intro">
        <p>
          Tools I reach for, what I&apos;ve built with them, and what I&apos;m
          learning next.
        </p>
        <span>No percentages. Just evidence.</span>
      </div>

      <SkillConstellation
        skills={allSkills}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
        onSelectSkill={selectSkill}
      />

      <div className="skill-category-strip" aria-label="Skill categories">
        <button
          type="button"
          className={activeCategory === "all" ? "is-active" : ""}
          onClick={() => selectCategory("all")}
        >
          All skills
        </button>
        {skillCategoryKeys.map((key) => (
          <button
            key={key}
            type="button"
            className={activeCategory === key ? "is-active" : ""}
            onClick={() => selectCategory(key)}
          >
            {skillCategoryMeta[key].shortLabel}
          </button>
        ))}
      </div>

      <div className="skill-controls">
        <div
          className="skill-filter-group"
          role="group"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            className={activeCategory === "all" ? "is-active" : ""}
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          >
            All
          </button>
          {skillCategoryKeys.map((key) => (
            <button
              key={key}
              type="button"
              className={activeCategory === key ? "is-active" : ""}
              aria-pressed={activeCategory === key}
              onClick={() => setActiveCategory(key)}
            >
              {skillCategoryMeta[key].shortLabel}
            </button>
          ))}
        </div>

        <label className="skill-search">
          <Search size={15} strokeWidth={1.5} aria-hidden="true" />
          <input
            type="search"
            value={query}
            placeholder="Search skills, tools, projects..."
            aria-label="Search skills"
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <div className="skill-result-meta" aria-live="polite">
        <span>
          {filteredSkills.length} skill{filteredSkills.length === 1 ? "" : "s"}
        </span>
        {(query || activeCategory !== "all") && (
          <button type="button" onClick={clearFilters}>
            Reset filters
          </button>
        )}
      </div>

      <div className="skill-results" ref={resultsRef} id="skill-results">
        {visibleCategories.map((key) => {
          const categorySkills = filteredByCategory[key];
          if (categorySkills.length === 0) return null;

          return (
            <section
              className="skill-category"
              key={key}
              aria-labelledby={`skills-${key}-title`}
            >
              <CategoryHeader category={key} count={categorySkills.length} />
              <div className="skill-grid">
                {categorySkills.map((skill) => (
                  <SkillCard skill={skill} key={skill.title} />
                ))}
              </div>
            </section>
          );
        })}

        {filteredSkills.length === 0 && (
          <div className="skill-empty">
            <p>No skills match “{query}”.</p>
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      {activeCategory === "all" && !query && (
        <section className="skill-exploring" aria-labelledby="skill-exploring-title">
          <div className="skill-exploring-head">
            <Sparkles size={18} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2 id="skill-exploring-title">Currently exploring</h2>
              <p>
                The next layer of the stack — used in experiments, not claimed as
                mastery.
              </p>
            </div>
          </div>
          <div className="skill-exploring-list">
            {exploringSkills.map((skill) => (
              <a
                key={skill.title}
                href={skill.moreInfoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={skill.icon} alt="" aria-hidden="true" />
                {skill.title}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SkillsComp;
