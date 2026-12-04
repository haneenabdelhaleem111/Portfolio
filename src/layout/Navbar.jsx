import Button from "../components/Button";
import { Menu, X, Github, Linkedin, Instagram } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#achievements", label: "Achievements" },
  { href: "#activity", label: "Activity" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact Me" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      } z-50`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-2xl font-bold tracking-tight hover:text-[#AD5D4E]"
        >
          HA<span className="text-[#AD5D4E]">.</span>
        </a>
        {/*Desktop Nav*/}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 items-center flex gap-1 ">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="px-4 py-2 text-sm text-[#92969a] hover:text-[#ad5d4e] rounded-full "
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {/*CTA Button*/}
        <div className="hidden md:block">
          {/* <Button size="sm">Contact Me</Button> */}
          <div className="flex items-center gap-4  ">
            {[
              {
                icon: Github,
                href: "https://github.com/haneenabdelhaleem111",
              },
              {
                icon: Linkedin,
                href: "https://www.linkedin.com/in/haneen-abdulhaleem20306/",
              },
              {
                icon: Instagram,
                href: "https://www.instagram.com/haneen_abdelhaleem01/",
              },
              // { icon: Instagram, href: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="p-2 rounded-full glass hover:text-[#AD5D4E] transition-all duration-300"
              >
                {<social.icon className="w-5 h-5" />}
              </a>
            ))}
          </div>
        </div>

        {/*Mobile menu button */}
        <button
          className="md:hidden p-2 text-[#f0f2f5] cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {/*Mobile menu*/}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4 ">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg text-[#92969a] hover:text-[#eef0f2] py-2  "
              >
                {link.label}
              </a>
            ))}
            {/* <Button>Contact Me</Button> */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400 ">
              {[
                {
                  icon: Github,
                  href: "https://github.com/haneenabdelhaleem111",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/haneen-abdulhaleem20306/",
                },
                // { icon: Instagram, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  onClick={() => setIsMobileMenuOpen(false)}
                  href={social.href}
                  className="p-2 rounded-full glass hover:text-[#AD5D4E] transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
