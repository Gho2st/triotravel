"use client";

import { useEffect } from "react";

export default function SnowEffect() {
  useEffect(() => {
    const snowContainer = document.createElement("div");
    snowContainer.className =
      "fixed inset-0 pointer-events-none z-50 overflow-hidden";

    const snowCount = window.innerWidth < 768 ? 18 : 40;

    for (let i = 0; i < snowCount; i++) {
      const snowflake = document.createElement("div");

      // Spokojne opadanie (14s - 26s)
      const duration = Math.random() * 12 + 14;

      const delay = Math.random() * -duration;

      snowflake.className = "snowflake";
      snowflake.style.left = `${Math.random() * 100}vw`;
      snowflake.style.animationDuration = `${duration}s`;
      snowflake.style.animationDelay = `${delay}s`;
      snowflake.style.opacity = `${Math.random() * 0.4 + 0.4}`;

      // Średnie płatki (8px - 15px)
      const size = Math.random() * 7 + 8; // px
      snowflake.style.fontSize = `${size}px`;

      snowflake.innerHTML = "❄";
      snowContainer.appendChild(snowflake);
    }

    document.body.appendChild(snowContainer);

    return () => {
      // Bezpieczne usuwanie (sprawdzenie czy body nadal zawiera ten element)
      if (document.body.contains(snowContainer)) {
        document.body.removeChild(snowContainer);
      }
    };
  }, []);

  return null;
}
