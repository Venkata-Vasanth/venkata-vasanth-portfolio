import { useState, useEffect } from "react";
import { Menu, X, Terminal, BrainCircuit } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-surface/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Brand */}
        <button
          onClick={() => handleItemClick("home")}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:scale-105 transition-transform duration-200">
            <BrainCircuit className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display-lg text-lg md:text-xl font-bold tracking-tight text-on-surface hover:text-primary transition-colors">
            Venkata Vasanth
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-sm font-medium tracking-wide transition-all uppercase duration-200 cursor-pointer text-xs ${
                activeSection === item.id
                  ? "text-primary border-b-2 border-primary pb-1 font-bold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
          
          {/* Resume link button */}
          <button
            onClick={() => handleItemClick("contact")}
            className="bg-primary text-on-primary font-bold px-5 py-2.5 rounded-xl hover:shadow-[0_0_15px_rgba(173,198,255,0.45)] hover:opacity-95 text-xs active:scale-95 transition-all cursor-pointer"
          >
            Hire Venkata
          </button>
        </div>

        {/* Mobile menu triggers */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-primary hover:bg-white/5 rounded-lg active:scale-95 transition-all"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-surface-container/95 border-b border-white/10 backdrop-blur-xl animate-fade-in z-40">
          <div className="flex flex-col gap-4 p-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-left text-sm font-medium py-2.5 border-b border-white/5 uppercase transition-colors ${
                  activeSection === item.id ? "text-primary font-bold" : "text-on-surface-variant"
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={() => handleItemClick("contact")}
              className="bg-primary text-on-primary font-bold py-3 px-4 rounded-xl text-center text-xs active:scale-95 transition-all mt-2"
            >
              Hire Venkata Sunkara
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
