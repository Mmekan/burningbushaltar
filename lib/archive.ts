export type Point = { text: string; scripture?: string };

// Blank-text points exist in the source data; they must never render or be selectable.
export function filterPoints(points: Point[], query: string): Point[] {
  const q = query.trim().toLowerCase();
  return points.filter(
    (p) => p.text.trim() !== "" && (!q || p.text.toLowerCase().includes(q))
  );
}
