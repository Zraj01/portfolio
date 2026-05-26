import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * A wrapper component that applies a magnetic attraction effect to its child element
 * relative to the cursor position.
 * @param {object} props
 * @param {React.ReactElement} props.children The element to apply the magnetic effect to.
 * @param {number} props.range The distance range in pixels within which the cursor attracts the element.
 * @param {number} props.speed Animation speed/duration factor.
 * @param {number} props.tolerance Attraction intensity (0 to 1).
 */
export default function Magnetic({ children, range = 60, speed = 0.8, tolerance = 0.35 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Use GSAP quickTo for ultra-smooth performance
    const xTo = gsap.quickTo(el, "x", { duration: speed, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: speed, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      const distance = Math.hypot(distanceX, distanceY);

      if (distance < range) {
        // Move element slightly towards the mouse
        xTo(distanceX * tolerance);
        yTo(distanceY * tolerance);
      } else {
        // Return back to initial position
        xTo(0);
        yTo(0);
      }
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [range, speed, tolerance]);

  // Clone child and attach our ref to track its position and apply the transform
  return React.cloneElement(children, { ref });
}
