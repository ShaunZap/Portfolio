import { useEffect, useState } from "react";
import { loadVisitCount } from "../../Data/visitCounter";

const NUMBER_FORMATTER = new Intl.NumberFormat("en-US");

type VisitState =
  | { status: "loading" }
  | { status: "ready"; count: number }
  | { status: "error" };

const VisitorCount = () => {
  const [state, setState] = useState<VisitState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    loadVisitCount().then((value) => {
      if (!active) return;

      if (value === null) {
        setState({ status: "error" });
      } else {
        setState({ status: "ready", count: value });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (state.status === "error") return null;

  const value =
    state.status === "ready" ? NUMBER_FORMATTER.format(state.count) : "···";
  const label =
    state.status === "ready" ? `Site visits: ${value}` : "Loading site visits";

  return (
    <span className="footer-visits" role="status" aria-label={label} title={label}>
      <span className="footer-visits-dot" aria-hidden="true" />
      <span className="footer-visits-label">site visits</span>
      <strong className="footer-visits-value">{value}</strong>
    </span>
  );
};

export default VisitorCount;
