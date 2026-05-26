import { useState, useRef, useEffect } from 'react';

/**
 * A hook to apply 3D tilt effect on elements on hover, calculating angles
 * and gloss highlight positions.
 * @param {number} maxTilt Maximum tilt angle in degrees.
 * @returns {object} An object containing the element ref and the active style.
 */
export default function use3DTilt(maxTilt = 12) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Get mouse position relative to element center
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;

      // Calculate tilt rotation
      const rX = -(mouseY / (height / 2)) * maxTilt;
      const rY = (mouseX / (width / 2)) * maxTilt;

      // Calculate specular highlight coordinates (percentages)
      const glX = ((e.clientX - rect.left) / width) * 100;
      const glY = ((e.clientY - rect.top) / height) * 100;

      setStyle({
        transform: `perspective(1000px) rotateX(${rX.toFixed(2)}deg) rotateY(${rY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)',
        '--gloss-x': `${glX.toFixed(1)}%`,
        '--gloss-y': `${glY.toFixed(1)}%`,
        '--gloss-opacity': '0.12',
      });
    };

    const handleMouseLeave = () => {
      setStyle({
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
        '--gloss-opacity': '0',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [maxTilt]);

  return { ref, style };
}
