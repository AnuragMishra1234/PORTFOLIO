import Nav from "@/components/Nav";
import PortfolioScroll from "@/components/PortfolioScroll";
import ProjectCard from "@/components/ProjectCard";
import Starfield from "@/components/Starfield";

const PROJECTS = [
  {
    title: "FlowSync Architecture",
    description: "A distributed system for real-time data synchronization across thousands of edge nodes. Built for extreme scale and fault tolerance.",
    tags: ["Rust", "gRPC", "Kubernetes", "Redis"],
  },
  {
    title: "Nexus Design System",
    description: "A comprehensive UI component library focused on accessibility and motion. Adopted by over 40 product teams internally.",
    tags: ["React", "Framer Motion", "Tailwind", "Radix"],
  },
  {
    title: "Quantum Render Engine",
    description: "A WebGL-based visualization engine for financial data, rendering millions of data points smoothly at 60fps.",
    tags: ["TypeScript", "WebGL", "Three.js", "Web Workers"],
  },
];

const SKILLS = [
  "TypeScript", "React", "Next.js", "Node.js", 
  "Rust", "Go", "PostgreSQL", "Redis", 
  "AWS", "Docker", "Kubernetes", "WebGL",
  "Framer Motion", "GSAP", "TailwindCSS", "System Design"
];

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent selection:bg-blue-500/30">
      <Starfield />
      <Nav />

      {/* SECTION 0 — ABOVE THE FOLD */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle background element (since no gradients, we just keep it clean) */}
        <div className="absolute inset-0 bg-transparent -z-10" />
        
        <div className="z-10 text-center px-6">
          <h1 className="text-[clamp(60px,8vw,120px)] font-extralight tracking-tighter leading-none text-white mb-6">
            Anurag Mishra
          </h1>
          <p className="text-xl md:text-2xl text-[#888] font-light tracking-wide max-w-2xl mx-auto">
            Full-stack engineer. Obsessive builder.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#555] font-mono">
            Scroll to explore
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#555] to-transparent animate-pulse" />
        </div>
      </section>

      {/* SECTION 1 — SCROLLYTELLING SEQUENCE */}
      <div id="work">
        <PortfolioScroll />
      </div>

      {/* SECTION 2 — SELECTED WORK */}
      <section className="py-32 px-6 max-w-7xl mx-auto bg-transparent relative z-10">
        <div className="mb-16">
          <h2 className="text-[13px] tracking-widest uppercase text-muted font-mono mb-4">
            Selected Work
          </h2>
          <div className="w-full h-[1px] bg-[#222]" />
        </div>

        <div className="mb-16 max-w-3xl">
          <p className="text-lg md:text-xl text-[#AAA] font-light leading-relaxed">
            These projects represent my approach to engineering: combining deep technical rigor with thoughtful design. Each showcases either a new challenge I've solved or a system I've architected for scale and reliability. I don't just build features, I build systems that last.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={index} 
              index={index}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </div>
      </section>

      {/* SECTION 3 — ABOUT */}
      <section id="about" className="py-32 px-6 bg-transparent border-t border-[#111]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
          <div className="md:w-1/2">
            <h2 className="text-[13px] tracking-widest uppercase text-muted font-mono mb-8">
              About
            </h2>
            <div className="text-xl md:text-3xl text-[#CCC] font-light leading-relaxed space-y-8">
              <p>
                I am a product-minded engineer who believes that how something is built is just as important as what is built. I specialize in bridging the gap between deep technical architecture and high-end visual execution.
              </p>
              <p>
                My focus is on creating systems that are resilient, interfaces that are fluid, and experiences that feel quietly luxurious. I sweat the details so the user doesn't have to.
              </p>
            </div>
          </div>
          
          <div className="md:w-1/2 flex flex-col">
            <h2 className="text-[13px] tracking-widest uppercase text-muted font-mono mb-8">
              Skill Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 border border-[#222] text-[#888] font-mono text-sm tracking-wide rounded-md hover:border-blue-500/50 hover:text-white transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — CONTACT */}
      <section id="contact" className="py-40 px-6 bg-transparent border-t border-[#111] flex flex-col items-center justify-center text-center">
        <h2 className="text-[clamp(50px,6vw,100px)] font-extralight tracking-tighter text-white mb-12">
          Let's build something.
        </h2>
        <div className="flex gap-8 md:gap-12 text-[13px] uppercase tracking-[0.2em] font-mono">
          <a 
            href="mailto:hello@example.com" 
            className="text-[#888] hover:text-white transition-colors duration-300 relative group pb-2"
          >
            Email
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888] hover:text-white transition-colors duration-300 relative group pb-2"
          >
            GitHub
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888] hover:text-white transition-colors duration-300 relative group pb-2"
          >
            LinkedIn
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
        </div>
      </section>
    </main>
  );
}
