"use client";

import { useEffect, useRef } from "react";

export default function GradientBlob({
  colors = ["#F26389", "#620DD9", "#3805F2"],
  size = 500,
  top,
  left,
  right,
  bottom,
  opacity = 0.4,
  className = "",
}) {
  const blobRef = useRef(null);

  useEffect(() => {
    if (!blobRef.current) return;

    // Subtle organic float animation
    let time = Math.random() * 100;
    let animId;

    const animate = () => {
      time += 0.005;
      const x = Math.sin(time * 0.7) * 20;
      const y = Math.cos(time * 0.5) * 15;
      const scale = 1 + Math.sin(time * 0.3) * 0.05;

      if (blobRef.current) {
        blobRef.current.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animId);
  }, []);

  const style = {
    position: "absolute",
    width: `${size}px`,
    height: `${size}px`,
    opacity,
    top: top ?? "auto",
    left: left ?? "auto",
    right: right ?? "auto",
    bottom: bottom ?? "auto",
    zIndex: 0,
    pointerEvents: "none",
  };

  return (
    <div ref={blobRef} className={`gradient-blob-organic ${className}`} style={style}>
      <svg
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id={`blob-grad-${size}-${opacity}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="50%" stopColor={colors[1]} />
            <stop offset="100%" stopColor={colors[2]} />
          </linearGradient>
          <filter id={`blob-blur-${size}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="30" />
          </filter>
        </defs>
        <path
          d="M440.5,320.5Q418,391,355.5,442.5Q293,494,226,450.5Q159,407,99.5,356Q40,305,34,237.5Q28,170,76,118Q124,66,191,38Q258,10,324.5,46Q391,82,428,141Q465,200,457.5,260.5Q450,321,440.5,320.5Z"
          fill={`url(#blob-grad-${size}-${opacity})`}
          filter={`url(#blob-blur-${size})`}
        />
      </svg>
    </div>
  );
}
