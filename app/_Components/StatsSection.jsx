"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statsData = [
  { value: "50%", title: "Reduced Engineering Time", description: "Boost engineering teams with standardized hardware integration." },
  { value: "5x", title: "Faster Reconfiguration", description: "Get a swift start by using a pre-built application template." },
  { value: "100%", title: "User Autonomy", description: "Take full control of your robots through an intuitive user interface." },
];

export default function StatsSection() {
  const statsRefs = useRef([]);
  const borderRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    statsRefs.current.forEach((el, i) => {
      if (!el) return;

      const rawValue = statsData[i].value;
      const targetValue = parseFloat(rawValue.replace(/[^0-9.]/g, ""));
      const suffix = rawValue.replace(/[0-9.]/g, "");
      const obj = { val: 0 };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 80%",
        onEnter: () => {
          // count-up
          gsap.to(obj, {
            val: targetValue,
            duration: 2,
            ease: "power1.out",
            onUpdate: () => {
              let displayVal;
              if (targetValue > 10) {
                displayVal = Math.round(obj.val);
              } else {
                displayVal = Math.round(obj.val * 10) / 10; 
              }
              el.innerText = `${displayVal}${suffix}`;
            },
          });

          // Animate top border
          const borderEl = borderRefs.current[i];
          if (borderEl) {
            gsap.fromTo(
              borderEl,
              { width: "0%" },
              { width: "100%", duration: 1.5, ease: "power2.out" }
            );
          }
        },
        once: true,
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="r__stats__container flex gap-10">
      {statsData.map((item, index) => (
        <div key={index} className="r__starts__border relative border-t-2 border-gray-400 pt-4">
          {/* Top border */}
          <span
            className="absolute left-0 top-0 h-0.5 bg-white"
            ref={(el) => (borderRefs.current[index] = el)}
          ></span>

          <h2
            className="r__starts__title gradient__text relative z-10"
            ref={(el) => (statsRefs.current[index] = el)}
          >
            0
          </h2>
          <h3 className="heading__five my-4 relative z-10">{item.title}</h3>
          <p className="base__text relative z-10">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
