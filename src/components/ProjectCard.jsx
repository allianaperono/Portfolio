import { Link } from "react-router-dom";

export default function ProjectCard({ id, title, category }) {
  return (
    <Link
      to={`/projects/${id}`}
      className="flex aspect-[7/8] w-[29%] flex-col items-center justify-center rounded-[1.2cqw] bg-plum p-[1%] text-center"
    >
      <span className="font-bold text-white">{title}</span>
      <span className="text-sm text-bubblegum">{category}</span>
    </Link>
  );
}