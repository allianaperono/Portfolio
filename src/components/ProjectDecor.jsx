
import { useEffect, useState } from "react";

const pics = import.meta.glob("../assets/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
});
function pic(name) {
  const key = Object.keys(pics).find(
    (k) => k.split("/").pop().replace(/\.\w+$/, "") === name
  );
  return key ? pics[key] : null;
}

// cuts away the empty transparent margin around a picture (so sizes and
// positions don't depend on how much empty space your PNG has)
function useTrimmed(src) {
  const [out, setOut] = useState(src);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
        let x0 = width, y0 = height, x1 = -1, y1 = -1;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            if (data[(y * width + x) * 4 + 3] > 10) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        if (x1 < 0) return;
        const w = x1 - x0 + 1;
        const h = y1 - y0 + 1;
        const t = document.createElement("canvas");
        t.width = w;
        t.height = h;
        t.getContext("2d").drawImage(c, x0, y0, w, h, 0, 0, w, h);
        setOut(t.toDataURL());
      } catch {
        /* keep the original picture */
      }
    };
    img.src = src;
  }, [src]);

  return out;
}

function Pic({ name, className }) {
  const src = useTrimmed(pic(name));
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`pointer-events-none ${className}`}
    />
  );
}

const sparkle = "M0 -50 C4 -16 16 -4 50 0 C16 4 4 16 0 50 C-4 16 -16 4 -50 0 C-16 -4 -4 -16 0 -50Z";

export function Sparkles({ className = "" }) {
  if (pic("doodle"))
    return <Pic name="doodle" className={`${className} dark:brightness-90`} />;
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <g fill="#ffd84a" stroke="#f5a000" strokeWidth="3" strokeLinejoin="round">
        <path d={sparkle} transform="translate(100 60) scale(1.15)" />
        <path d={sparkle} transform="translate(46 112) scale(0.6)" />
        <path d={sparkle} transform="translate(128 124) scale(0.38)" />
      </g>
    </svg>
  );
}

function Flower({ x, y, s = 1 }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {petals.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-17"
          rx="12"
          ry="17"
          transform={`rotate(${a})`}
          fill="#ffc83a"
          stroke="#f59e0b"
          strokeWidth="2.5"
        />
      ))}
      <circle r="9" fill="#f08a1c" />
    </g>
  );
}

export function Flowers({ className = "" }) {
  if (pic("lily"))
    return (
      <Pic
        name="flowers"
        className={`${className} dark:brightness-[0.7] dark:saturate-[0.85] dark:hue-rotate-[-25deg]`}
      />
    );
  return (
    <svg viewBox="0 0 220 260" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <g fill="none" stroke="#7aa05a" strokeWidth="5" strokeLinecap="round">
        <path d="M110 260 C108 200 100 160 70 110" />
        <path d="M120 260 C126 190 150 150 168 90" />
        <path d="M112 260 C116 210 128 190 120 150" />
      </g>
      <g fill="#8fb36b" stroke="#6f9450" strokeWidth="2">
        <path d="M104 215 C70 205 55 215 48 235 C80 238 98 230 104 215Z" />
        <path d="M122 205 C152 190 172 198 182 216 C150 224 130 220 122 205Z" />
      </g>
      <Flower x="70" y="100" s="1.05" />
      <Flower x="168" y="82" s="0.9" />
      <Flower x="122" y="140" s="0.8" />
    </svg>
  );
}

export function Butterfly({ className = "" }) {
  if (pic("butterfly"))
    return <Pic name="butterfly" className={`${className} dark:brightness-[0.7]`} />;
  return (
    <svg viewBox="0 0 160 140" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <g fill="#3f8cff" stroke="#1d3d91" strokeWidth="5" strokeLinejoin="round">
        <path d="M80 70 C60 20 14 14 12 52 C10 84 50 96 80 70Z" />
        <path d="M80 72 C60 96 30 130 52 134 C76 138 84 100 80 72Z" />
        <path d="M80 70 C100 20 146 14 148 52 C150 84 110 96 80 70Z" />
        <path d="M80 72 C100 96 130 130 108 134 C84 138 76 100 80 72Z" />
      </g>
      <g fill="#bfe0ff">
        <circle cx="40" cy="52" r="8" />
        <circle cx="120" cy="52" r="8" />
      </g>
      <path d="M80 60 V104" stroke="#1d3d91" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}