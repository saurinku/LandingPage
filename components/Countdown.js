"use client";

import { useEffect, useState } from "react";

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "days", value: Math.floor(total / 86400) },
    { label: "hours", value: Math.floor((total % 86400) / 3600) },
    { label: "mins", value: Math.floor((total % 3600) / 60) },
    { label: "secs", value: total % 60 },
  ];
}

export default function Countdown({ target, href, linkLabel }) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => setLeft(end - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (left !== null && left <= 0) {
    return href ? (
      <a className="card-link" href={href} target="_blank" rel="noreferrer">
        {linkLabel} <span aria-hidden="true">↗</span>
      </a>
    ) : (
      <span className="card-link is-muted">Live now</span>
    );
  }

  const units = split(left === null ? new Date(target).getTime() - Date.now() : left);

  return (
    <div className="countdown" role="timer" aria-label="Time until launch">
      {units.map((unit) => (
        <div className="countdown__unit" key={unit.label}>
          <span className="countdown__value">
            {left === null ? "--" : String(unit.value).padStart(2, "0")}
          </span>
          <span className="countdown__label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
