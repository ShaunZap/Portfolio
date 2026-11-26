import { useEffect, useState } from "react";

const formatGoaTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

const LocalTime = () => {
  const [time, setTime] = useState(formatGoaTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatGoaTime());
    }, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="header-time" title="Local time in Goa, India">
      <span className="header-time-label">Goa</span>
      <time dateTime={new Date().toISOString()}>{time}</time>
    </span>
  );
};

export default LocalTime;
