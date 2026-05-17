import React, { useState, useEffect } from "react";
import { STATS } from "../data/stats";

interface LiveCounterProps {
  ratePerSecond: number;
  baselineDate: "today" | "year" | "session";
  label: string;
  format?: "number" | "millions" | "billions" | "tonnes";
  hideDecimals?: boolean;
}

export const LiveCounter: React.FC<LiveCounterProps> = ({
  ratePerSecond,
  baselineDate,
  label,
  format = "number",
  hideDecimals = false,
}) => {
  const [count, setCount] = useState<number>(0);
  const [displayValue, setDisplayValue] = useState<string>("0");

  useEffect(() => {
    const getSecondsSinceBaseline = (): number => {
      const now = new Date();

      if (baselineDate === "session") {
        // Session start is page load
        return (now.getTime() - window.pageLoadTime) / 1000;
      }

      if (baselineDate === "today") {
        const midnight = new Date(now);
        midnight.setHours(0, 0, 0, 0);
        return (now.getTime() - midnight.getTime()) / 1000;
      }

      if (baselineDate === "year") {
        const jan1 = new Date(now.getFullYear(), 0, 1);
        return (now.getTime() - jan1.getTime()) / 1000;
      }

      return 0;
    };

    const calculateCount = (): number => {
      const seconds = getSecondsSinceBaseline();
      return seconds * ratePerSecond;
    };

    // Set initial value
    setCount(calculateCount());

    const interval = setInterval(() => {
      setCount(calculateCount());
    }, 100); // Update every 100ms for smooth animation

    return () => clearInterval(interval);
  }, [ratePerSecond, baselineDate]);

  useEffect(() => {
    let displayStr = "";

    if (format === "billions") {
      const billions = count / 1_000_000_000;
      displayStr = hideDecimals ? billions.toFixed(0) : billions.toFixed(2);
      displayStr += "B";
    } else if (format === "millions") {
      const millions = count / 1_000_000;
      displayStr = hideDecimals ? millions.toFixed(0) : millions.toFixed(1);
      displayStr += "M";
    } else if (format === "tonnes") {
      const tonnes = count;
      displayStr = hideDecimals ? tonnes.toFixed(0) : tonnes.toFixed(1);
      displayStr += "t";
    } else {
      // number
      displayStr = hideDecimals
        ? Math.floor(count).toLocaleString()
        : count.toLocaleString(undefined, { maximumFractionDigits: 0 });
    }

    setDisplayValue(displayStr);
  }, [count, format, hideDecimals]);

  return (
    <div className="flex flex-col items-start">
      <p className="text-sm text-offwhite/50 uppercase tracking-wide mb-2 font-mono text-xs">
        {label}
      </p>
      <div
        className="text-6xl md:text-7xl font-black text-lime tabular-nums tracking-tighter"
        aria-label={`${label}: ${displayValue}`}
      >
        {displayValue}
      </div>
    </div>
  );
};

// Set page load time on window
declare global {
  interface Window {
    pageLoadTime: number;
  }
}

if (typeof window !== "undefined") {
  window.pageLoadTime = Date.now();
}
