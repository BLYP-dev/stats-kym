import React, { useState, useEffect } from "react";
import { LiveCounter } from "./LiveCounter";
import { STATS } from "../data/stats";

export const StickySessionCounter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isVisible) return null;

  const containerClass = isMobile
    ? "my-8 bg-dark-gray border border-mid-gray rounded-lg p-4"
    : "fixed bottom-6 right-6 bg-dark-gray border border-mid-gray rounded-lg p-6 w-72 shadow-2xl z-40";

  return (
    <div className={containerClass}>
      <h4 className="text-sm uppercase tracking-widest text-primary mb-4 font-bold">
        Since You Opened This Page
      </h4>
      <div className="space-y-4">
        <LiveCounter
          ratePerSecond={STATS.phonesProducedPerSecond}
          baselineDate="session"
          label="Phones Produced"
          format="millions"
        />
        <LiveCounter
          ratePerSecond={STATS.phonesDiscardedPerSecond}
          baselineDate="session"
          label="Phones Falling Out of Use"
          format="millions"
        />
      </div>
      <a
        href={STATS.refurbishedUrl}
        className="inline-block mt-6 px-4 py-2 bg-primary text-dark font-bold rounded hover:opacity-90 transition-opacity"
      >
        Buy Refurbished Instead
      </a>
    </div>
  );
};
