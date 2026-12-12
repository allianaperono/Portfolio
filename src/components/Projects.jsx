import { useState } from "react";
import ProjectCard from "./ProjectCard";
import blanket from "../assets/blanket.png";


export const projects = [
  {
    id: "p1",
    title: "USERDES Redesign",
    category: "Design",
    description: "A usability-focused redesign with a Figma prototype.",
    tags: ["Figma", "UX Research"],
    link: "https://github.com/yourusername/userdes",
  },
  {
    id: "p2",
    title: "WebProg Landing Page",
    category: "React",
    description: "A responsive landing page built with React and Tailwind.",
    tags: ["React", "Tailwind"],
    link: "https://github.com/yourusername/webprog",
  },
  {
    id: "p3",
    title: "Task Basket",
    category: "React",
    description: "A to-do app that remembers your tasks.",
    tags: ["React", "localStorage"],
    link: "https://github.com/yourusername/task-basket",
  },
  {
    id: "p4",
    title: "App Mockup",
    category: "Design",
    description: "Mobile app screens designed in Figma.",
    tags: ["Figma", "UI Design"],
    link: "https://github.com/yourusername/mockup",
  },
  {
    id: "p5",
    title: "Recipe Finder",
    category: "React",
    description: "Search recipes and view their details.",
    tags: ["React", "API"],
    link: "https://github.com/yourusername/recipes",
  },
];

const categories = ["All", "Design", "React"];

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // keep only the projects that match the category and the search
  const filtered = projects.filter((project) => {
    const matchCategory = category === "All" || project.category === category;
    const matchSearch = project.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section id="projects" className="@container">
      <h2 className="sticker text-[9cqw] text-bubblegum [--stroke:#6b0048]">Projects</h2>

      <div className="mt-[1.5cqw] flex flex-wrap items-center justify-between gap-[1.5cqw]">
        <div className="flex gap-[1cqw]">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              className={`rounded-full border-[0.3cqw] border-plum px-[2.5cqw] py-[0.6cqw] text-[1.8cqw] font-extrabold uppercase ${
                category === name
                  ? "bg-plum text-white"
                  : "bg-sage text-black"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          aria-label="Search projects"
          className="w-[28cqw] rounded-[1cqw] border-[0.3cqw] border-plum bg-sage px-[1.5cqw] py-[0.7cqw] text-[1.8cqw] text-black"
        />
      </div>

      <div
        style={{
          backgroundImage: `url(${blanket})`,
          backgroundSize: `${(1366 / 1084) * 100}% ${(863 / 792) * 100}%`,
          backgroundPosition: `${(143 / 282) * 100}% ${(28 / 71) * 100}%`,
          backgroundRepeat: "no-repeat",
        }}
        className="mt-[1cqw] px-[3cqw] py-[5cqw]"
      >
        <div className="min-h-[20cqw] rounded-[3cqw] border-[0.4cqw] border-plum bg-[#f2a7b3] p-[3cqw] dark:bg-[#3b1d4f]">
          {filtered.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-[3cqw]">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  category={project.category}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-[2cqw] font-bold text-black dark:text-white">
              No projects found.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}