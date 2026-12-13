import { Link } from "react-router-dom";


export default function ProjectCard({ id, title, image }) {
  return (
    <Link
      to={`/projects/${id}`}
      className="flex flex-col items-center rounded-[1.4cqw] border-[0.35cqw] border-[#f2b9a8] bg-[#f4f0e2] dark:border-[#6b4a8c] dark:bg-[#3a2a4d] p-[1.3cqw] pb-[1cqw] text-center transition hover:border-[#8b3dff] hover:ring-[0.35cqw] hover:ring-[#8b3dff] focus-visible:border-[#8b3dff] focus-visible:ring-[0.35cqw] focus-visible:ring-[#8b3dff] dark:hover:border-[#c9a0ff] dark:hover:ring-[#c9a0ff] dark:focus-visible:border-[#c9a0ff] dark:focus-visible:ring-[#c9a0ff] focus-visible:outline-none"
    >
      <div className="aspect-[9/10] w-full overflow-hidden rounded-[1cqw] bg-gradient-to-br from-[#f8b3b9] to-[#b886d6]">
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center font-display text-[7cqw] text-white/80">
            {title.charAt(0)}
          </span>
        )}
      </div>
      <span className="mt-[1cqw] font-display text-[2.6cqw] leading-tight text-[#ff5757] dark:text-[#ff8a8a]">
        {title}
      </span>
    </Link>
  );
}