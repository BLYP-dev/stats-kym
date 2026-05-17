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
    <div className="bg-dark-gray border border-mid-gray rounded-lg p-6 md:p-8">
      <h3 className="text-2xl font-bold text-white mb-1">{title}</h3>
      {subtitle && <p className="text-light-gray text-sm mb-6">{subtitle}</p>}
      <div className="space-y-6">
        {counters.map((counter, idx) => (
          <LiveCounter key={idx} {...counter} />
        ))}
      </div>
    </div>
  );
};
