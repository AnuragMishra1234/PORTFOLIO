"use client";

import { useEffect, useRef } from "react";

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width: number;
    let height: number;

    const stars: { x: number; y: number; z: number; radius: number }[] = [];
    const numStars = 800;
    const focalLength = canvas.width * 2;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let animationFrameId: number;

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      ctx.scale(dpr, dpr);

      stars.length = 0;
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * width * 2 - width,
          y: Math.random() * height * 2 - height,
          z: Math.random() * 2000,
          radius: Math.random() * 1.5,
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const fLength = width * 1.5; // Depth factor

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];
        
        // Move star closer
        star.z -= 0.5;

        // Reset if it passes the camera
        if (star.z <= 0) {
          star.x = Math.random() * width * 2 - width;
          star.y = Math.random() * height * 2 - height;
          star.z = 2000;
        }

        // 3D to 2D projection
        const scale = fLength / star.z;
        const x2d = cx + star.x * scale;
        const y2d = cy + star.y * scale;

        // Fade in based on distance
        const opacity = Math.min(1, (2000 - star.z) / 1000);
        
        // Draw star
        if (x2d >= 0 && x2d <= width && y2d >= 0 && y2d <= height) {
          ctx.beginPath();
          ctx.arc(x2d, y2d, star.radius * scale, 0, Math.PI * 2);
          // Very subtle, quiet luxury stars
          ctx.fillStyle = `rgba(240, 240, 240, ${opacity * 0.8})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-20"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
