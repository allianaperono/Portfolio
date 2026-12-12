export default function Crop({ src, box, size = [1366, 863], className = "", alt = "" }) {
  const [W, H] = size;
  const [l, t, r, b] = box;
  const w = r - l;
  const h = b - t;

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <img
        src={src}
        alt={alt}
        draggable="false"
        className="absolute max-w-none"
        style={{
          width: `${(W / w) * 100}%`,
          left: `${(-l / w) * 100}%`,
          top: `${(-t / h) * 100}%`,
        }}
      />
    </div>
  );
}

export const BOX = {
  blanket: [143, 28, 1227, 820],
  basket: [359, 150, 1020, 705],
  stars: [373, 156, 880, 712],
  notebook: [201, 43, 1237, 820],
  stamp: [388, 62, 1006, 833],
  flowers: [284, 66, 889, 852],
  camera: [320, 144, 1057, 711],
};