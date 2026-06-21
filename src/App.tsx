import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Sparkles, 
  BrainCircuit, 
  Download, 
  Terminal, 
  ChevronRight, 
  Mail, 
  Linkedin, 
  Github, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Cpu, 
  FileText,
  Copy,
  Check,
  Code
} from "lucide-react";

// @ts-ignore
import resumeUrl from "./Venkata_Vasanth_Sunkara_AI_Engineer_Resume.pdf";

import { ExperienceItem, SkillCategory } from "./types";
import ShaderBackground from "./components/ShaderBackground";
import Navbar from "./components/Navbar";

interface RefinedProject {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
}

// Refined, minimal startup-inspired projects data
const REFINED_PROJECTS: RefinedProject[] = [
  {
    title: "🤖 AI Resume Coach",
    description: "AI-powered resume analyzer and conversational chatbot that analyzes uploaded PDF resumes, provides ATS optimization suggestions, identifies skill gaps, and allows interactive querying.",
    tech: ["Python", "LLM", "NLP", "Streamlit"],
    github: "https://github.com/Venkata-Vasanth/AI-Resume-Coach",
    live: "https://ai-resume-coach-vvs.streamlit.app/"
  },
  {
    title: "🏠 California Housing Price Prediction",
    description: "TensorFlow-based regression model for predicting California housing prices using demographic and housing features.",
    tech: ["Python", "TensorFlow", "Pandas", "Scikit-Learn"],
    github: "https://github.com/Venkata-Vasanth/California-Housing-Price-Prediction-using-TensorFlow-Google-Colab-"
  },
  {
    title: "🧠 MNIST CNN Classifier",
    description: "Deep learning model using Convolutional Neural Networks for handwritten digit recognition on the MNIST dataset.",
    tech: ["TensorFlow", "CNN", "Deep Learning"],
    github: "https://github.com/Venkata-Vasanth/MNIST-CNN-Classifier-with-TensorFlow-Google-Colab-"
  },
  {
    title: "🌿 Prakriti-Sutra",
    description: "Interactive web experience built with modern frontend technologies.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Venkata-Vasanth/Prakriti-Sutra",
    live: "https://venkata-vasanth.github.io/Prakriti-Sutra/"
  },
  {
    title: "⚙️ LL1 Parser",
    description: "Implementation of an LL(1) parser demonstrating compiler design concepts and recursive parsing techniques.",
    tech: ["JavaScript", "Parsing Algorithms"],
    github: "https://github.com/Venkata-Vasanth/LL1-Parser"
  }
];

// Experience data matching Venkata's journey
const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "sports-media",
    period: "September 2025 – May 2026",
    company: "Sports Media Inc. (Remote, USA)",
    role: "CS (SaaS, SEO, AI) Intern",
    description: "Engineered voice systems and LLM integrations for sports analytics platforms.",
    descriptionPoints: [
      "Engineered a production TTS/STT pipeline using ElevenLabs and Twilio APIs, processing approximately 50 audio clips daily and enabling real-time voice interaction.",
      "Integrated Gemini API, OpenAI API, and other LLMs using prompt engineering and REST API design, delivering three major conversational AI features.",
      "Designed and developed 5+ AI-powered HTML5 games on Sports and Zoo themes, improving user engagement."
    ],
    skills: ["Python", "Gemini API", "OpenAI API", "ElevenLabs", "Twilio", "REST APIs"]
  },
  {
    id: "techno-hack",
    period: "September 2024 – June 2025",
    company: "Techno Hack Solutions",
    role: "AI/ML Intern",
    description: "Built advanced OCR systems and optimized complex NLP pipelines.",
    descriptionPoints: [
      "Built an Image-to-Text Recognition system using OCR, LLM fine-tuning, and RAG techniques, supporting document understanding for over 1000 images.",
      "Optimized NLP pipelines with PyTorch and Hugging Face, reducing training time by approximately 35%.",
      "Contributed to 4+ deep learning projects from development to deployment."
    ],
    skills: ["Python", "PyTorch", "Hugging Face", "OCR", "RAG", "NLP"]
  },
  {
    id: "soomuch-ai",
    period: "January 2024 – May 2024",
    company: "Soomuch.AI (Remote)",
    role: "AI Intern",
    description: "Developed and maintained Python-based machine learning modules for Generative & Conversational AI.",
    descriptionPoints: [
      "Developed and maintained 6+ Python-based machine learning modules for Generative AI and Conversational AI applications."
    ],
    skills: ["Python", "Machine Learning", "Generative AI", "Conversational AI"]
  }
];

// Technical skills categorized logically
const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Languages",
    iconName: "code",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "C / C++"]
  },
  {
    category: "Machine Learning",
    iconName: "analytics",
    skills: ["Scikit-Learn", "Pandas", "NumPy", "Data Mining", "Statistical Math"]
  },
  {
    category: "Deep Learning",
    iconName: "psychology",
    skills: ["TensorFlow", "Keras", "CNNs", "Computer Vision", "ANN Structure"]
  },
  {
    category: "Generative AI",
    iconName: "auto_awesome",
    skills: ["LLMs", "Prompt Engineering", "NLP Theory", "Retrieval-Augmented Gen", "Tokenizers"]
  },
  {
    category: "Developer Tools",
    iconName: "build",
    skills: ["Git & GitHub", "Streamlit", "Google Colab", "Vite & Node.js", "Docker basics"]
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Intersection Observer to highlight active navigation link automatically on scroll
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: "-80px 0px -20% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => {
      sections.forEach((s) => observer.unobserve(s));
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("baluvasanth0609@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Venkata_Vasanth_Sunkara_AI_Engineer_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="app-root-container" className="bg-[#051424] text-[#d4e4fa] font-sans selection:bg-primary/30 min-h-screen relative overflow-x-hidden">
      
      {/* 1. Dynamic WebGL Shader Space Canvas background */}
      <ShaderBackground />

      {/* 2. Responsive Header Navigation */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-28 px-6 md:px-12 max-w-7xl mx-auto"
        >
          <div className="grid md:grid-cols-12 gap-12 items-center w-full">
            
            {/* Visual Intro Pillar left */}
            <div className="md:col-span-7 space-y-6 animate-fade-in-up">
              
              {/* Opportunities active badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for Opportunities
              </div>

              {/* Bold Headline title */}
              <h1 className="font-display-lg text-4xl md:text-6xl font-bold tracking-tight text-on-surface leading-tight">
                Building Intelligent <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI Applications</span> with ML &amp; Generative AI
              </h1>
              
              <p className="text-[#c2c6d6] text-lg leading-relaxed max-w-xl">
                AI Engineer | Generative AI | Machine Learning | B.Tech AI &amp; ML Student.
                Crafting robust models, advanced LLM workflows, and intuitive conversational experiences.
              </p>

              {/* Direct call to action buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => handleNavigate("projects")}
                  className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all active:scale-95 text-xs uppercase cursor-pointer"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDownloadResume}
                  className="bg-surface-container border border-outline-variant hover:border-primary/50 text-on-surface px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-white/5 transition-all active:scale-95 text-xs uppercase cursor-pointer"
                >
                  <Download className="w-4 h-4 text-primary" />
                  Download Resume
                </button>
              </div>
            </div>

            {/* Glowing portrait panel right */}
            <div className="md:col-span-5 flex justify-center items-center">
              <div className="relative group">
                {/* Visual purple/blue halo background glow */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500"></div>
                
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/35 p-2 bg-surface-container/30 backdrop-blur-md hover:border-primary transition-all">
                  <img
                    className="w-full h-full object-cover rounded-full referrer-policy-no-referrer"
                    src="https://avatars.githubusercontent.com/u/168413563?s=400&u=ce16ed5a76cef719a9818ed6a2b5e35fffbfc42f&v=4"
                    alt="Venkata Vasanth - AI Engineer Portrait"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section
          id="about"
          className="py-24 px-6 md:px-12 max-w-7xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 rounded-[24px] max-w-4xl mx-auto bg-surface/30 backdrop-blur-md border border-white/10 shadow-xl relative overflow-hidden">
            
            {/* Visual ambient gradient patch inside cards */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-3xl rounded-full" />
            
            <h2 className="font-display-lg text-3xl font-bold text-primary mb-6 flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-primary" />
              About Me
            </h2>
            
            <p className="text-[#c2c6d6] text-lg leading-relaxed font-normal">
              Hi, I'm <span className="text-on-surface font-semibold text-white">Venkata Vasanth Sunkara</span>, an aspiring AI Engineer passionate about Machine Learning, Deep Learning, NLP, and Generative AI. I enjoy building intelligent applications and exploring cutting-edge LLMs and conversational architectures. My journey is driven by the professional challenge of turning complex data streams into actionable intelligence and designing seamless, delightful human-AI interactions.
            </p>

            {/* Informational matrix metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 border-t border-white/5 pt-8">
              <div className="space-y-1">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">Education</p>
                <p className="text-base font-semibold text-white flex items-center gap-1.5 mt-0.5">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  B.Tech AI &amp; ML
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">Core Role</p>
                <p className="text-base font-semibold text-white flex items-center gap-1.5 mt-0.5">
                  <Cpu className="w-4 h-4 text-primary" />
                  AI Engineer
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">Focus</p>
                <p className="text-base font-semibold text-white flex items-center gap-1.5 mt-0.5">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Generative AI
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">Location</p>
                <p className="text-base font-semibold text-white flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-4 h-4 text-primary" />
                  India
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* FEATURED PROJECTS SECTION */}
        <section
          id="projects"
          className="py-24 px-6 md:px-12 max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-primary font-mono text-xs uppercase tracking-widest mb-1.5">Selected Works</p>
              <h2 className="font-display-lg text-3xl font-bold text-white tracking-tight">Featured Projects</h2>
            </div>
            <p className="text-[#c2c6d6]/95 text-sm max-w-md leading-relaxed">
              A collection of research-driven, production-ready, and application-focused AI projects leveraging state-of-the-art architectures.
            </p>
          </div>

          {/* Catalog grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REFINED_PROJECTS.map((project) => (
              <div
                key={project.title}
                className="glass-card p-6 md:p-8 rounded-[24px] bg-gradient-to-br from-surface-container/60 to-surface-container-low/20 border border-white/5 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-primary/45 hover:-translate-y-1.5 hover:shadow-[0_12px_45px_rgba(173,198,255,0.15)] group"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-primary transition-colors flex items-center gap-2">
                    {project.title}
                  </h3>
                  <p className="text-[#c2c6d6]/90 text-sm md:text-base leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                  
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono bg-white/5 hover:bg-primary/10 text-[#adc6ff] border border-white/10 hover:border-primary/30 px-3 py-1 rounded-lg transition-colors duration-250 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Links separated by a thin divider */}
                <div className="pt-4 border-t border-white/5 mt-auto flex flex-wrap gap-4 items-center justify-start text-xs font-mono font-medium">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#adc6ff] hover:text-[#5ea2ff] transition-colors relative group/link flex items-center gap-1"
                  >
                    <span className="relative">
                      GitHub Repository
                      <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#5ea2ff] transition-all duration-300 group-hover/link:w-full" />
                    </span>
                    <span className="text-sm">→</span>
                  </a>

                  {project.live && (
                    <>
                      <span className="text-white/20 select-none">|</span>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5ea2ff] hover:text-white transition-colors relative group/link flex items-center gap-1"
                      >
                        <span className="relative">
                          Live Demo
                          <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover/link:w-full" />
                        </span>
                        <span className="text-sm">→</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE HISTORY SECTION */}
        <section
          id="experience"
          className="py-28 px-6 md:px-12 max-w-5xl mx-auto relative"
        >
          {/* Section Header */}
          <div className="text-center space-y-4 mb-20">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Career Path
            </div>
            <h2 className="font-display-lg text-4xl md:text-5xl font-bold text-white tracking-tight">
              Experience
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-normal">
              My journey building AI systems, LLM applications, and production-ready solutions.
            </p>
          </div>

          <div className="relative pl-8 md:pl-16">
            {/* premium glowing vertical timeline line */}
            <div className="absolute left-2 md:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-secondary-container to-transparent shadow-[0_0_8px_rgba(173,198,255,0.3)]" />

            <div className="space-y-16">
              {EXPERIENCE_DATA.map((exp) => {
                return (
                  <div
                    key={exp.id}
                    className="relative group animate-fade-in-up"
                  >
                    {/* Spinal glowing joint node */}
                    <div className="absolute left-[-31px] md:left-[-47px] top-6 w-4 h-4 rounded-full bg-primary border-4 border-[#051424] shadow-[0_0_15px_#adc6ff] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_20px_#d8e2ff] z-10" />

                    {/* Vercel/Linear CSS Styled Glass Card */}
                    <div className="glass-card p-6 md:p-8 rounded-[24px] bg-gradient-to-br from-surface-container/70 to-surface-container-low/20 border border-white/10 shadow-2xl relative transition-all duration-500 hover:border-primary/45 hover:shadow-[0_0_35px_rgba(173,198,255,0.18)] hover:-translate-y-1">
                      
                      {/* Top Row with Title, Company & Date */}
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-6">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors flex items-center gap-2">
                            {exp.role}
                          </h3>
                          <p className="text-primary-fixed text-base md:text-lg font-semibold mt-1">
                            {exp.company}
                          </p>
                        </div>
                        
                        <div className="text-left md:text-right">
                          <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high/80 border border-white/5 text-xs text-on-surface-variant font-mono font-medium">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Brief overview */}
                      <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6 font-normal">
                        {exp.description}
                      </p>

                      {/* Precise Detailed Bullet Points */}
                      {exp.descriptionPoints && (
                        <ul className="space-y-3 mb-8 pl-1">
                          {exp.descriptionPoints.map((point, index) => (
                            <li key={index} className="text-sm font-normal leading-relaxed text-[#c2c6d6]/90 flex items-start gap-3">
                              <span className="w-1.5 h-1.5 bg-primary/70 rounded-full mt-2 flex-shrink-0 animate-pulse" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech stack tags */}
                      <div className="pt-5 border-t border-white/5">
                        <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-3">
                          Technologies Deployed
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs font-mono bg-white/5 hover:bg-primary/10 text-primary-fixed-dim border border-white/10 hover:border-primary/30 px-3 py-1 rounded-lg transition-colors duration-250 cursor-default"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TECHNICAL ARSENAL SECTION */}
        <section
          id="skills"
          className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface-container-lowest/15 rounded-3xl border border-white/5 relative overflow-hidden"
        >
          {/* Subtle decoration elements */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 blur-3xl rounded-full" />
          
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display-lg text-3xl font-bold text-on-surface mb-12 tracking-tight">
              Technical Arsenal
            </h2>

            {/* Visual modular bento boxes representing categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKILLS_DATA.map((cat) => (
                <div
                  key={cat.category}
                  className="glass-card p-6 rounded-xl border border-white/10 group bg-surface/30 backdrop-blur-md hover:border-primary/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    {/* Header line */}
                    <div className="flex items-center gap-3 mb-4 text-primary">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Terminal className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg text-white tracking-tight">{cat.category}</h3>
                    </div>

                    {/* Skill labels matrix list */}
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs transition-colors bg-surface-container-high hover:bg-primary/25 hover:text-white border border-white/5 px-3 py-1.5 rounded-lg text-on-surface-variant flex items-center gap-1 cursor-default font-mono"
                        >
                          <ChevronRight className="w-3 h-3 text-primary" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION ("LET'S CONNECT") */}
        <section
          id="contact"
          className="py-28 px-6 md:px-12 max-w-5xl mx-auto relative animate-fade-in"
        >
          {/* Section Header */}
          <div className="text-center space-y-4 mb-20">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Get In Touch
            </div>
            <h2 className="font-display-lg text-4xl md:text-5xl font-bold text-white tracking-tight">
              Let's Connect
            </h2>
            <p className="text-[#c2c6d6]/90 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-normal">
              I'm always open to discussing AI, Machine Learning, internships, and exciting opportunities.
            </p>
          </div>

          {/* Three Glassmorphism Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* GitHub Card */}
            <div className="glass-card p-8 rounded-[24px] bg-gradient-to-br from-surface-container/60 to-surface-container-low/20 border border-white/5 hover:border-primary/45 shadow-xl flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(173,198,255,0.18)] hover:-translate-y-1.5 group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 mb-6">
                  <Github className="w-5 h-5 text-[#adc6ff]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                  GitHub
                </h3>
                <div className="space-y-1 mb-8">
                  <p className="text-xs text-[#c2c6d6]/40 uppercase tracking-widest font-mono">Username</p>
                  <p className="text-sm font-medium text-white/90">Venkata-Vasanth</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <a
                  href="https://github.com/Venkata-Vasanth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#adc6ff] hover:text-[#5ea2ff] text-xs font-mono font-medium tracking-wide transition-colors relative group/link inline-flex items-center gap-1.5"
                >
                  <span className="relative">
                    View GitHub Profile
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#5ea2ff] transition-all duration-300 group-hover/link:w-full" />
                  </span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="glass-card p-8 rounded-[24px] bg-gradient-to-br from-surface-container/60 to-surface-container-low/20 border border-white/5 hover:border-primary/45 shadow-xl flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(173,198,255,0.18)] hover:-translate-y-1.5 group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 mb-6">
                  <Linkedin className="w-5 h-5 text-[#adc6ff]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                  LinkedIn
                </h3>
                <div className="space-y-1 mb-8">
                  <p className="text-xs text-[#c2c6d6]/40 uppercase tracking-widest font-mono">Name</p>
                  <p className="text-sm font-medium text-white/90">Venkata Vasanth Sunkara</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <a
                  href="https://www.linkedin.com/in/venkata-vasanth-sunkara-a961352a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#adc6ff] hover:text-[#5ea2ff] text-xs font-mono font-medium tracking-wide transition-colors relative group/link inline-flex items-center gap-1.5"
                >
                  <span className="relative">
                    Connect on LinkedIn
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#5ea2ff] transition-all duration-300 group-hover/link:w-full" />
                  </span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="glass-card p-8 rounded-[24px] bg-gradient-to-br from-surface-container/60 to-surface-container-low/20 border border-white/5 hover:border-primary/45 shadow-xl flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(173,198,255,0.18)] hover:-translate-y-1.5 group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 mb-6">
                  <Mail className="w-5 h-5 text-[#adc6ff]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                  Email
                </h3>
                <div className="space-y-1 mb-8">
                  <p className="text-xs text-[#c2c6d6]/40 uppercase tracking-widest font-mono">Address</p>
                  <p className="text-sm font-medium text-white/90 truncate">baluvasanth0609@gmail.com</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <a
                  href="mailto:baluvasanth0609@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#adc6ff] hover:text-[#5ea2ff] text-xs font-mono font-medium tracking-wide transition-colors relative group/link inline-flex items-center gap-1.5"
                >
                  <span className="relative">
                    Send Email
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#5ea2ff] transition-all duration-300 group-hover/link:w-full" />
                  </span>
                  <span>→</span>
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full py-16 bg-surface-container-lowest border-t border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <span className="font-bold text-white text-lg tracking-tight">Venkata Vasanth Sunkara</span>
            </div>
            <p className="text-[#c2c6d6]/95 text-sm font-normal">
              Designed and Built by <span className="text-white font-medium">Venkata Vasanth Sunkara</span>
            </p>
            <p className="text-[10px] text-[#c2c6d6]/50 tracking-wider uppercase font-mono">
              AI Engineer | Machine Learning | Generative AI
            </p>
          </div>

          <div className="space-y-2 md:text-right">
            <p className="text-[#c2c6d6]/80 text-xs italic font-medium">
              "Building intelligent systems, one model at a time."
            </p>
            <p className="text-[11px] text-[#c2c6d6]/40 font-mono">
              &copy; 2026 All Rights Reserved
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
