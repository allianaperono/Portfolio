import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { Sparkles, Flowers, Butterfly } from "./ProjectDecor";


const thumbs = import.meta.glob("../assets/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});
function thumbFor(id) {
  const key = Object.keys(thumbs).find(
    (k) => k.split("/").pop().replace(/\.\w+$/, "") === id
  );
  return key ? thumbs[key] : null;
}


export const projects = [
  {
    id: "yanarchives",
    title: "Yanarchives",
    category: "Design",
    description: "A cozy personal archive site with a retro TV theme.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://allianaperono.github.io/Yanarchives/",
  },
  {
    id: "journal",
    title: "Journal",
    category: "Design",
    description: "A journal-style layout for my stories and photos.",
    tags: ["HTML", "CSS"],
    link: "https://allianaperono.github.io/Weekend-Journal/",
  },
  {
    id: "profile",
    title: "Profile",
    category: "React",
    description: "A profile page built with React and Tailwind.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://allianaperono.github.io/activity-2-perono/",
  },
  {
    id: "tracker",
    title: "Tracker",
    category: "React",
    description: "An expense tracker that adds up what you spend.",
    tags: ["HTML", "JavaScript", "CSS"],
    link: "https://allianaperono.github.io/Tracker-Expense/",
  },
  {
    id: "jelly-aid",
    title: "Jelly-aid",
    category: "React",
    description: "A sign language learning app with quizzes and levels.",
    tags: ["React", "Vite", "Tailwind CSS"],
    link: "https://allianaperono.github.io/Jelly_aid/",
  },
];

const categories = ["All", "Design", "React"];

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");


  const filtered = projects.filter((project) => {
    const matchCategory = category === "All" || project.category === category;
    const matchSearch = project.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section id="projects" className="@container relative">
      <h2 className="sticker text-[12cqw] text-[#f8b3b9] [--stroke:#4a2a5e] dark:text-[#d9b8ff] dark:[--stroke:#1b0d2e]">
        Projects
      </h2>
      <Sparkles className="absolute left-[40%] top-[-6%] w-[14%] dark:brightness-90" />

      <div className="mt-[1.5cqw] flex flex-wrap items-center justify-between gap-[1.5cqw]">
        <div className="flex gap-[1.2cqw]">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              className={`rounded-full border-[0.3cqw] border-[#4a2a5e] px-[2.5cqw] py-[0.6cqw] font-display text-[1.8cqw] uppercase dark:border-[#b886d6] ${
                category === name
                  ? "bg-[#f8b3b9] text-black dark:bg-[#b886d6] dark:text-[#1b0d2e]"
                  : "bg-[#d1d7cc] text-black dark:bg-[#2b1b3d] dark:text-white"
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
          className="w-[28cqw] rounded-[1.2cqw] border-[0.3cqw] border-[#4a2a5e] bg-[#d1d7cc] px-[1.5cqw] py-[0.8cqw] font-display text-[1.8cqw] text-black placeholder:text-black/60 dark:border-[#b886d6] dark:bg-[#2b1b3d] dark:text-white dark:placeholder:text-white/60"
        />
      </div>

      <div className="relative mt-[2.5cqw]">
        <div className="min-h-[20cqw] rounded-[3cqw] border-[0.5cqw] border-[#ffa500] bg-[#fff2a7] p-[3cqw] dark:border-[#b886d6] dark:bg-[#2b1b3d]">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-3 gap-[2.4cqw]">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  image={thumbFor(project.id)}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-[2cqw] font-bold text-black dark:text-white">
              No projects found.
            </p>
          )}
        </div>

        <Butterfly className="absolute -bottom-[6%] -left-[2%] w-[13%] dark:brightness-75" />
        <Flowers className="absolute -bottom-[10%] right-[1%] w-[21%] dark:brightness-75" />
      </div>
    </section>
  );
}