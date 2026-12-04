import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    image: "/projects/Portfolio.webp",
    description:
      "Personal portfolio showcasing my projects, experience, and contact information.",
    technologies: ["React.js", "Tailwind CSS", "Vite"],
    category: "React",
    github: "https://github.com/yourusername/portfolio",
    live: "https://haneen-abdelhaleem-portfolio.vercel.app/",
    linkedin:
      "https://www.linkedin.com/posts/haneen-abdulhaleem20306_frontenddeveloper-webdevelopment-react-activity-7420078841848647680-r60E?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdGDJ0B_4rcji6cVQtUoRDP0RBxG-GRtM0",
  },

  {
    id: 2,
    title: "Elemshaty Pharmacy Website",
    image: "/projects/emshaty.webp",
    description:
      "Freelance project for Elemshaty Pharmacy, a WordPress-based pharmacy website with product management and offers system.",
    technologies: ["WordPress", "WooCommerce", "Elementor"],
    category: "WordPress",
    github:
      "https://github.com/haneenabdelhaleem111/Elemshaty-Pharmacy-Documentation",
    live: "https://el-emshaty-pharmacy.com",
    linkedin:
      "https://www.linkedin.com/posts/haneen-abdulhaleem20306_freelance-wordpress-webdesign-activity-7384232759071899648-fnfV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdGDJ0B_4rcji6cVQtUoRDP0RBxG-GRtM0",
  },

  {
    id: 3,
    title: "Zan Website",
    image: "/projects/ZAN.png",
    description:
      "Zan, a responsive website for an original perfumes and cosmetics brand, built with WordPress and WooCommerce for product management and SEO optimization.",
    technologies: ["WordPress", "WooCommerce", "SEO"],
    category: "WordPress",
    github: "https://github.com/haneenabdelhaleem111/Zan-Website-Documentation",
    live: "https://zan2026.com",
  },

  {
    id: 4,
    title: "Neurofy Website",
    image: "/projects/Neurofy.webp",
    description:
      "Neurofy, graduation project, a responsive website for an epilepsy monitoring application with modern UI and accessibility features.",
    technologies: ["React", "Tailwind CSS", "Netlify"],
    category: "React",
    github: "https://github.com/haneenabdelhaleem111/neurofy-website",
    live: "https://neurofy-website.netlify.app/",
    linkedin:
      "https://www.linkedin.com/posts/haneen-abdulhaleem20306_neurofy-graduationproject-reactjs-activity-7363275086847426560-AQBc?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdGDJ0B_4rcji6cVQtUoRDP0RBxG-GRtM0",
  },

  {
    id: 5,
    title: "URL Shortening API Challenge",
    image: "/projects/URL-shortenner.webp",
    description:
      "A Frontend Mentor challenge that allows users to shorten long URLs using a RESTful API.",
    technologies: ["React.js", "Tailwind CSS", "APIs"],
    category: "Test Cases",
    github: "https://github.com/haneenabdelhaleem111/URL-Shortening",
    live: "https://shrortly.netlify.app/",
  },

  {
    id: 6,
    title: "El-Whatts Landing Page",
    image: "/projects/El-Whatts.webp",
    description:
      "Arabic responsive landing page for WhatsApp marketing service.",
    technologies: ["HTML5", "Bootstrap CSS", "JavaScript"],
    category: "Test Cases",
    github: "https://github.com/haneenabdelhaleem111/El-Whatts",
    live: "https://haneenabdelhaleem111.github.io/El-Whatts/",
  },

  {
    id: 7,
    title: "The React Quiz",
    image: "/projects/React-Quiz.png",
    description:
      "Interactive quiz app built with React, implementing a timer, dynamic progress bar, updating score after each point and showing the final score at the end.",
    technologies: ["React.js", "Tailwind CSS", "APIs"],
    category: "Test Cases",
    github: "https://github.com/haneenabdelhaleem111/The-React-Quiz/tree/main",
    linkedin:
      "https://www.linkedin.com/posts/haneen-abdulhaleem20306_react-frontenddevelopment-javascript-ugcPost-7448477055585042433-PtpH?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdGDJ0B_4rcji6cVQtUoRDP0RBxG-GRtM0",
  },

  {
    id: 8,
    title: "API Data Synchronization & Validation System",
    image: "/projects/data-sync.webp",
    description:
      "A Python-based automation system that fetches data from external APIs, validates and processes records using Pydantic, and synchronizes them with a SQLite database. Includes automatic retries, error handling, logging, CSV exports, and automated testing.",
    technologies: [
      "Python",
      "REST APIs",
      "Requests",
      "Pydantic",
      "SQLite",
      "Pytest",
      "Tenacity",
      "JSON",
      "CSV",
    ],
    category: "Python Automation",
    github: "https://github.com/haneenabdelhaleem111/api-data-sync",
    linkedin: "https://lnkd.in/p/eqQnAHis",
  },
  {
    id: 9,
    title: "Web Portal Automation Bot",
    image: "/projects/web-portal-bot.webp",
    category: "Python Automation",
    description:
      "A Python-based automation tool that interacts with a web portal, extracts customer records, validates data, and stores new records in SQLite while preventing duplicates.",
    technologies: [
      "Python",
      "Playwright",
      "Pydantic",
      "SQLite",
      "Tenacity",
      "Pytest",
    ],
    github: "https://github.com/haneenabdelhaleem111/web-portal-automation",
  },
];

const filters = [
  "All",
  "Python Automation",
  "React",
  "WordPress",
  "Test Cases",
];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showMore, setShowMore] = useState(false);

  // Sort projects from newest to oldest
  const sortedProjects = [...projects].sort((a, b) => b.id - a.id);

  // Filter projects based on selected category
  const filteredProjects =
    activeFilter === "All"
      ? sortedProjects
      : sortedProjects.filter((project) => project.category === activeFilter);

  // Display only 4 projects initially
  const displayedProjects = showMore
    ? filteredProjects
    : filteredProjects.slice(0, 3);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#ad5d4e] text-sm font-medium tracking-wider uppercase">
            My Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-[#AD5D4E]">
            Featured{" "}
            <span className="font-serif italic font-normal text-white">
              Projects
            </span>
          </h2>

          <p className="text-[#92969a]">
            A selection of projects I've worked on across software engineering,
            automation using Python, frontend development, and WordPress.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setShowMore(false);
              }}
              className={`px-6 py-2 rounded-full border transition-all text-sm font-medium
                ${
                  activeFilter === filter
                    ? "bg-[#ad5d4e] text-white border-[#ad5d4e]"
                    : "border-[#ad5d4e]/30 text-[#ad5d4e] hover:bg-[#ad5d4e]/10"
                }
              `}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-8xl mx-auto">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Show More / Show Less Button */}
        {filteredProjects.length > 3 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowMore(!showMore)}
              className="px-8 py-3 rounded-full bg-[#ad5d4e] text-white font-medium hover:opacity-90 transition-all"
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
