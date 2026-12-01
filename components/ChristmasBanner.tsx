"use client";
import { Snowflake, Sparkles, TreePine, Gift, Star } from "lucide-react";
import { useEffect, useState } from "react";

const messages = [
  { icon: <TreePine size={17} />, text: "Season's greetings from MDT — may your holidays be bright with joyful connections, big ideas, and technology that moves us forward." },
  { icon: <Gift size={17} />, text: "Celebrating the gift of partnership — thank you for trusting us with your technology journey this year." },
  { icon: <Star size={17} />, text: "Wishing you a season of innovation, connection, and new possibilities in 2027." },
  { icon: <Snowflake size={17} />, text: "From our family to yours — happy holidays and a prosperous new year ahead." },
];

export function ChristmasBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const current = messages[currentIndex];

  return (
    <div className="christmas-banner" role="note" aria-label="Seasonal greeting from MDT">
      <span className="christmas-banner-flourish" aria-hidden="true">
        {current.icon}
        <Sparkles size={13} className="christmas-banner-sparkle" />
      </span>
      <p>{current.text}</p>
      <span className="christmas-banner-flourish christmas-banner-flourish-end" aria-hidden="true">
        <Snowflake size={16} />
        <Sparkles size={13} className="christmas-banner-sparkle" />
      </span>
    </div>
  );
}
