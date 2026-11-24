import { useMemo } from "react";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import type { GitHubDay } from "../../types/github";

type GitHubHeatmapProps = {
  year: string;
  total: number;
  days: GitHubDay[];
  years: string[];
  onYearChange: (year: string) => void;
};

type Cell = GitHubDay | null;

const MONTH_FORMATTER = new Intl.DateTimeFormat("en", { month: "short" });
const DAY_FORMATTER = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function toDate(date: string) {
  return new Date(`${date}T00:00:00`);
}

function buildWeeks(days: GitHubDay[]): Cell[][] {
  if (days.length === 0) return [];

  const cells: Cell[] = [...Array(toDate(days[0].date).getDay()).fill(null), ...days];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: Cell[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return weeks;
}

function monthLabels(weeks: Cell[][]) {
  let previousMonth = -1;

  return weeks.map((week) => {
    const firstDay = week.find((day): day is GitHubDay => day !== null);

    if (!firstDay) return "";

    const date = toDate(firstDay.date);
    const month = date.getMonth();

    if (month === previousMonth) return "";

    previousMonth = month;
    return MONTH_FORMATTER.format(date);
  });
}

const GitHubHeatmap = ({
  year,
  total,
  days,
  years,
  onYearChange,
}: GitHubHeatmapProps) => {
  const weeks = useMemo(() => buildWeeks(days), [days]);
  const labels = useMemo(() => monthLabels(weeks), [weeks]);

  return (
    <section className="github-heatmap-section" aria-labelledby="github-activity-title">
      <div className="github-heatmap-head">
        <div>
          <h3 id="github-activity-title" className="github-kicker">
            Contribution calendar
          </h3>
          <p className="github-total">
            <strong>{total}</strong> contributions in {year}
          </p>
        </div>
        <div className="github-year-switch" role="group" aria-label="Contribution year">
          {years.map((option) => (
            <button
              key={option}
              type="button"
              className={`github-year-btn ${option === year ? "is-active" : ""}`}
              aria-pressed={option === year}
              onClick={() => onYearChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {weeks.length === 0 ? (
        <p className="github-empty">
          Public activity will appear after the next GitHub snapshot sync.
        </p>
      ) : (
        <div
          className="github-calendar"
          data-testid="github-heatmap"
          role="img"
          aria-label={`GitHub contribution calendar for ${year}: ${total} contributions.`}
        >
          <div className="github-weekdays" aria-hidden="true">
            {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
              <span key={`${label}-${index}`}>{label}</span>
            ))}
          </div>

          <div className="github-weeks-wrap">
            <div
              className="github-months"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, 13px)` }}
              aria-hidden="true"
            >
              {labels.map((label, index) => (
                <span key={`${label}-${index}`}>{label}</span>
              ))}
            </div>

            <div className="github-weeks">
              {weeks.map((week, weekIndex) => (
                <div className="github-week" key={`week-${weekIndex}`}>
                  {week.map((day, dayIndex) =>
                    day ? (
                      <span
                        key={day.date}
                        className={`github-day level-${day.level}`}
                        data-tooltip-id="github-day-tooltip"
                        data-tooltip-content={`${day.count} contribution${
                          day.count === 1 ? "" : "s"
                        } on ${DAY_FORMATTER.format(toDate(day.date))}`}
                        title={`${day.count} contribution${
                          day.count === 1 ? "" : "s"
                        } on ${DAY_FORMATTER.format(toDate(day.date))}`}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="github-day is-empty"
                        key={`empty-${weekIndex}-${dayIndex}`}
                        aria-hidden="true"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="github-legend" aria-hidden="true">
        <span>Less</span>
        <span className="github-day level-0" />
        <span className="github-day level-1" />
        <span className="github-day level-2" />
        <span className="github-day level-3" />
        <span className="github-day level-4" />
        <span>More</span>
      </div>

      <Tooltip id="github-day-tooltip" place="top" className="github-tooltip" />
    </section>
  );
};

export default GitHubHeatmap;
