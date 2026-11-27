import { div as MDiv } from "motion/react-client";
import { useEffect, useRef } from "react";

import "../../styles/ReusableTitle.css";

const ReusableTitle = ({ title }: { title: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll(".letter");
    if (!letters) return;

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      letters.forEach((letter) => {
        (letter as HTMLElement).style.opacity = "1";
      });
      return;
    }

    letters.forEach((letter, index) => {
      const el = letter as HTMLElement;
      if (typeof el.animate === "function") {
        el.animate(
          [
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            delay: index * 80,
            duration: 700,
            easing: "ease-out",
            fill: "forwards",
          }
        );
      }
    });
  }, [title]);

  return (
    <div className="terminal-title-wrap">
      <MDiv
        data-testid="reusable-title"
        ref={containerRef}
        className="terminal-title"
        role="heading"
        aria-level={1}
        aria-label={title}
      >
        <span className="terminal-title-prompt" aria-hidden="true">
          <span className="terminal-title-user">visitor@shaun</span>
          <span className="terminal-title-colon">:</span>
          <span className="terminal-title-path">~</span>
          <span className="terminal-title-dollar">$</span>
          <span className="terminal-title-command">
            cd {title.toLowerCase()}
          </span>
        </span>

        <span className="terminal-title-row">
          <span className="terminal-title-word">
            {title.split("").map((char, i) => (
              <span
                key={i}
                className="letter"
                data-testid={char === " " ? "letter-space" : "letter"}
                style={{ opacity: 0 }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
            <span className="terminal-title-cursor" aria-hidden="true" />
          </span>
        </span>

        <span className="terminal-title-scanlines" aria-hidden="true" />
      </MDiv>
    </div>
  );
};

export default ReusableTitle;
