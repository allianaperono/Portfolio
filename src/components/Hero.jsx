import { Link } from "react-router-dom";
import blanket from "../assets/blanket.png";
import basket from "../assets/basket.png";
import stars from "../assets/stars.png";
import Crop, { BOX } from "./Crop";

const doodleStyle = {
  fill: "none",
  stroke: "#2a1245",
  strokeWidth: 7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Doodles() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g style={doodleStyle}>
        <path d="M176 120 c-30 -22 -2 -58 28 -42 c30 18 12 62 -24 58 c-34 -4 -42 -44 -14 -64" />
        <path d="M70 262 c-18 -16 6 -40 24 -26 c20 16 4 44 -18 40 c-24 -4 -26 -32 -8 -44" />
        <path d="M118 678 c-22 -18 2 -46 24 -30 c24 18 6 52 -20 46 c-26 -6 -30 -36 -10 -50" />
        <path d="M82 420 v70 M48 456 h68 M62 432 l40 48 M102 432 l-40 48" />
        <path d="M232 20 l22 26 M254 20 l-22 26" />
        <path d="M922 640 l20 24 M942 640 l-20 24" />
        <path d="M940 150 c-14 -14 4 -32 18 -22 c14 12 2 34 -14 30" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="@container relative">
      <Crop src={blanket} box={BOX.blanket} className="relative w-full" />
      <Doodles />

      <h1 className="absolute left-1/2 top-[4%] w-[80%] -translate-x-1/2">
        <svg
          viewBox="0 0 600 420"
          className="w-full overflow-visible"
          role="img"
          aria-label="Yanna portfolio. Imagine. Learn. Achieve."
        >
          <defs>
            <path id="curve-tagline" d="M 110 95 Q 300 15 490 100" />
            <path id="curve-name" d="M 30 235 Q 300 215 570 245" />
            <path id="curve-portfolio" d="M 40 365 Q 290 335 560 352" />
          </defs>

          <text
            fontSize="28"
            fontWeight="800"
            fill="#1b0d2e"
            textAnchor="middle"
            className="font-body"
          >
            <textPath href="#curve-tagline" startOffset="50%">
              “Imagine. Learn. Achieve.”
            </textPath>
          </text>

          <text
            fontSize="170"
            letterSpacing="4"
            fill="#b886d6"
            stroke="#6b0048"
            strokeWidth="38"
            strokeLinejoin="round"
            paintOrder="stroke"
            textAnchor="middle"
            className="font-display"
          >
            <textPath href="#curve-name" startOffset="50%">
              yanna
            </textPath>
          </text>

          <text
            fontSize="100"
            letterSpacing="3"
            fill="#f4939f"
            stroke="#6b0048"
            strokeWidth="20"
            strokeLinejoin="round"
            paintOrder="stroke"
            textAnchor="middle"
            className="font-display"
          >
            <textPath href="#curve-portfolio" startOffset="50%">
              portfolio
            </textPath>
          </text>
        </svg>
      </h1>


      <div className="absolute inset-x-0 bottom-[12%] flex flex-col items-center text-center">

        <Link
          to="/projects"
          className="mt-[1.2cqw] rounded-[3cqw] border-[0.45cqw] border-plum bg-cream px-[4.5cqw] py-[1.4cqw] text-[2.8cqw] font-black uppercase text-black [text-shadow:0_0.15cqw_0.2cqw_rgba(0,0,0,0.35)]"
        >
          View my works
        </Link>
      </div>

      <Crop
        src={basket}
        box={BOX.basket}
        className="pointer-events-none absolute -bottom-[14%] -left-[4%] w-[36%]"
      />
      <Crop
        src={stars}
        box={BOX.stars}
        className="pointer-events-none absolute bottom-[30%] right-[3%] w-[12%]"
      />
    </section>
  );
}