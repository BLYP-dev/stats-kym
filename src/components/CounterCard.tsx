import React from "react";
import { LiveCounter } from "./LiveCounter";
import { STATS } from "../data/stats";

interface CounterCardProps {
  title: string;
  subtitle?: string;
  counters: Array<{
    ratePerSecond: number;
    baselineDate: "today" | "year" | "session";
    label: string;
    format?: "number" | "millions" | "billions" | "tonnes";
    hideDecimals?: boolean;
  }>;
}

export const CounterCard: React.FC<CounterCardProps> = ({
  title,
  subtitle,
  counters,
}) => {
  return (
    <div className="bg-surface border border-border rounded-lg p-8 md:p-10 hover:border-lime transition-colors">
      <h3 className="text-2xl md:text-3xl font-black text-offwhite mb-2 tracking-tighter">{title}</h3>
      {subtitle && <p className="text-offwhite/60 text-sm md:text-base mb-8">{subtitle}</p>}
      <div className="space-y-8">
        {counters.map((counter, idx) => (
          <LiveCounter key={idx} {...counter} />
        ))}
      </div>
    </div>
  );
};
