import notebook from "../assets/notebook.png";
import stamp from "../assets/stamp.png";
import flowers from "../assets/flowers.png";
import camera from "../assets/camera.png";
import Crop, { BOX } from "./Crop";

const skills = [
  { id: 1, name: "HTML & CSS" },
  { id: 2, name: "Tailwind CSS" },
  { id: 3, name: "JavaScript" },
  { id: 4, name: "React" },
  { id: 5, name: "Git & GitHub" },
];

export default function About() {
  return (
    <section id="about" className="@container relative mx-auto mt-[17vw] w-[92%]">
      <Crop src={notebook} box={BOX.notebook} className="relative w-full" />

      {/* left page */}
      <div className="absolute left-[7.5%] top-[7%] w-[38%] text-black">
        <h2 className="font-body text-[3.1cqw] font-extrabold leading-tight">
          Alliana Perono
        </h2>

        <p className="mt-[1cqw] text-justify font-book text-[2.3cqw] leading-[1.25]">
          I enjoy discovering new things that challenge my creativity.
          <br />I studied WEBPROG, where I learned to build responsive,
          accessible sites with React.
        </p>

        <hr className="mt-[2.4cqw] border-t-[0.35cqw] border-black" />
        <hr className="mt-[1.6cqw] border-t-[0.35cqw] border-black" />

        <h3 className="mt-[2cqw] pl-[1cqw] font-script text-[5.2cqw] leading-none">
          Skills
        </h3>

        <ul className="blob-list mt-[1.8cqw] space-y-[1.4cqw] pl-[2cqw] text-[2.6cqw]">
          {skills.map((skill) => (
            <li key={skill.id}>{skill.name}</li>
          ))}
        </ul>
      </div>

      {/* stamp */}
      <Crop
        src={stamp}
        box={BOX.stamp}
        alt="Portrait of Alliana"
        className="absolute left-[57.5%] top-[8%] w-[29%]"
      />

      <Crop
        src={flowers}
        box={BOX.flowers}
        className="pointer-events-none absolute -left-[10%] -top-[13%] w-[17%] dark:brightness-[0.7] dark:saturate-[0.85] dark:hue-rotate-[-25deg]"
      />
      <Crop
        src={camera}
        box={BOX.camera}
        className="pointer-events-none absolute -bottom-[7%] -left-[6%] w-[22%] dark:brightness-[0.6] dark:contrast-[1.05]"
      />
      <h2 className="sticker absolute -bottom-[4%] -right-[2%] -rotate-[32deg] text-right text-[9.5cqw] uppercase text-bubblegum [--stroke:#3b1d4f] dark:text-[#d9b8ff] dark:[--stroke:#1b0d2e]">
        about
        <br />
        me
      </h2>
    </section>
  );
}