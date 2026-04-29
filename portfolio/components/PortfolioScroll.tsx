"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ScrollText from "./ScrollText";

const TOTAL_FRAMES = 120;

const BEATS = [
  { at: 0.10, label: "Full Stack Systems Engineer", sub: "From database schema to pixel architected with intention", align: "center" as const },
  { at: 0.30, label: "I design systems.", sub: "Architecture before aesthetics.", align: "left" as const },
  { at: 0.50, label: "I write the code.", sub: "Typed. Tested. Shipped.", align: "right" as const },
  { at: 0.70, label: "I sweat the details.", sub: "Every layer, deliberate.", align: "left" as const },
  { at: 0.90, label: "Available for work.", sub: "Let's talk. ↓", align: "center" as const },
];

export default function PortfolioScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload images
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      // Adjust path if your naming convention is slightly different.
      // E.g., frame_0_delay-0.04s.webp up to frame_119_delay-0.04s.webp
      img.src = `/sequence/frame_${i}_delay-0.04s.webp`;
      img.onload = () => {
        loadedCount++;
        if (isMounted) setLoaded(loadedCount);
      };
      // Fallback for missing images so it doesn't block forever
      img.onerror = () => {
        loadedCount++;
        if (isMounted) setLoaded(loadedCount);
      };
      loadedImages.push(img);
    }

    setImages(loadedImages);

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle Canvas Resize & Initial Draw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      // Setup device pixel ratio for crisp rendering
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      // Draw the current frame
      const img = images[currentFrame];
      if (img && img.complete && img.naturalWidth > 0) {
        // Calculate "contain" fit
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        // Clear background to be transparent so stars show through
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      } else {
        // Fallback clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, [images, currentFrame]);

  // Update frame based on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.floor(latest * TOTAL_FRAMES)
    );
    if (frameIndex !== currentFrame) {
      // Use requestAnimationFrame to optimize drawing
      requestAnimationFrame(() => {
        setCurrentFrame(frameIndex);
      });
    }
  });

  const loadProgress = loaded / TOTAL_FRAMES;

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-transparent">
      {/* Loading Progress Bar */}
      {loadProgress < 1 && (
        <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#222]">
          <div 
            className="h-full bg-blue-500 transition-all duration-200 ease-out" 
            style={{ width: `${loadProgress * 100}%` }}
          />
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />
        
        {/* Scroll Text Overlay */}
        <ScrollText progress={scrollYProgress} beats={BEATS} />
      </div>
    </section>
  );
}
