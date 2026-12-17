import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cog,
  FileText,
  FileUser,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  MoonStar,
  Search,
  University,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { projectData } from "../../Data/Data";
import "../../styles/CommandPalette.css";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

type Command = {
  id: string;
  label: string;
  hint: string;
  group: "Pages" | "Projects" | "Actions" | "Elsewhere";
  icon: LucideIcon;
  keywords?: string;
  run: () => void;
};

const CommandPalette = ({ open, onClose }: CommandPaletteProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (path: string) => {
      onClose();
      navigate(path);
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const toggleTheme = () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
      const next = current === "light" ? "dark" : "light";

      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      window.dispatchEvent(new CustomEvent("portfolio:theme-change"));
      onClose();
    };

    return [
      {
        id: "page-home",
        label: "Home",
        hint: "Dashboard",
        group: "Pages",
        icon: Home,
        keywords: "dashboard start",
        run: () => go("/"),
      },
      {
        id: "page-about",
        label: "About",
        hint: "Who I am",
        group: "Pages",
        icon: User,
        keywords: "profile bio",
        run: () => go("/about"),
      },
      {
        id: "page-projects",
        label: "Projects",
        hint: "Case studies",
        group: "Pages",
        icon: FolderKanban,
        keywords: "work portfolio",
        run: () => go("/projects"),
      },
      {
        id: "page-experience",
        label: "Experience",
        hint: "Where I've worked",
        group: "Pages",
        icon: BriefcaseBusiness,
        keywords: "jobs career",
        run: () => go("/experience"),
      },
      {
        id: "page-education",
        label: "Education",
        hint: "Degrees and courses",
        group: "Pages",
        icon: University,
        keywords: "college university certifications",
        run: () => go("/education"),
      },
      {
        id: "page-skills",
        label: "Skills",
        hint: "Tools and evidence",
        group: "Pages",
        icon: Cog,
        keywords: "stack technologies",
        run: () => go("/skills"),
      },
      ...projectData.map<Command>((project) => ({
        id: `project-${project.slug}`,
        label: project.projectTitle,
        hint: project.caseStudy.summary,
        group: "Projects",
        icon: FileText,
        keywords: [project.role, project.timeline, project.projectDescription].join(
          " "
        ),
        run: () => go(`/projects/${project.slug}`),
      })),
      {
        id: "action-theme",
        label: "Toggle theme",
        hint: "Switch between dark and light",
        group: "Actions",
        icon: MoonStar,
        keywords: "appearance colour color dark light",
        run: toggleTheme,
      },
      {
        id: "action-resume",
        label: "Open résumé",
        hint: "Download the PDF",
        group: "Actions",
        icon: FileUser,
        keywords: "cv download",
        run: () => openExternal("/shaun_j_barreto_CV_2026.pdf"),
      },
      {
        id: "external-github",
        label: "GitHub profile",
        hint: "github.com/shaun-j-barreto",
        group: "Elsewhere",
        icon: Github,
        keywords: "code repositories",
        run: () => openExternal("https://github.com/shaun-j-barreto"),
      },
      {
        id: "external-linkedin",
        label: "LinkedIn",
        hint: "Connect with me",
        group: "Elsewhere",
        icon: Linkedin,
        keywords: "social work",
        run: () => openExternal("https://www.linkedin.com/in/shaun-barreto/"),
      },
    ];
  }, [navigate, onClose]);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return commands;

    return commands.filter((command) =>
      [command.label, command.hint, command.group, command.keywords ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;

    setQuery("");
    setActiveIndex(0);

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex((index) =>
      filtered.length === 0 ? 0 : Math.min(index, filtered.length - 1)
    );
  }, [filtered.length]);

  if (!open) return null;

  const run = (command: Command | undefined) => {
    if (!command) return;
    command.run();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length === 0 ? 0 : (index + 1) % filtered.length
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length === 0
          ? 0
          : (index - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(filtered[activeIndex]);
    } else if (event.key === "Tab") {
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'input, button, [href], [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const groups = ["Pages", "Projects", "Actions", "Elsewhere"] as const;
  let optionIndex = 0;

  return (
    <div
      className="command-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        ref={panelRef}
        onKeyDown={handleKeyDown}
      >
        <h2 id="command-palette-title" className="sr-only">
          Command palette
        </h2>

        <div className="command-search">
          <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered[activeIndex]
                ? `command-option-${filtered[activeIndex].id}`
                : undefined
            }
            aria-label="Search commands"
            placeholder="Search pages, projects, actions..."
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
          />
          <kbd>esc</kbd>
        </div>

        <div
          className="command-results"
          id="command-results"
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 && (
            <p className="command-empty">No commands match “{query}”.</p>
          )}

          {groups.map((group) => {
            const groupCommands = filtered.filter(
              (command) => command.group === group
            );

            if (groupCommands.length === 0) return null;

            return (
              <div className="command-group" key={group}>
                <p className="command-group-label">{group}</p>
                {groupCommands.map((command) => {
                  const index = optionIndex;
                  const Icon = command.icon;
                  optionIndex += 1;

                  return (
                    <button
                      key={command.id}
                      type="button"
                      role="option"
                      id={`command-option-${command.id}`}
                      aria-selected={index === activeIndex}
                      className={`command-item ${
                        index === activeIndex ? "is-active" : ""
                      }`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => run(command)}
                    >
                      <Icon
                        className="command-icon"
                        size={20}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="command-copy">
                        <strong>{command.label}</strong>
                        <span>{command.hint}</span>
                      </span>
                      <ArrowUpRight
                        className="command-arrow"
                        size={18}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="command-footer" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            navigate
          </span>
          <span>
            <kbd>↵</kbd>
            select
          </span>
          <span>
            <kbd>esc</kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
