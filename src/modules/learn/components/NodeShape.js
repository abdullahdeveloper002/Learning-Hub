// A circle or a rounded box with a name inside it: one node of a tree or a graph.
export const shape = (marked) => (marked ? "fill-brand-soft stroke-brand" : "fill-surface stroke-border-strong");
export const ink = (marked) => (marked ? "fill-brand-fg" : "fill-foreground");

export default function Node({ x, y, width, label, marked, round }) {
  return (
    <>
      <rect x={x - width / 2} y={y - 17} width={width} height={34} rx={round ? 17 : 8} className={shape(marked)} />
      <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={14} className={ink(marked)}>
        {label}
      </text>
    </>
  );
}
