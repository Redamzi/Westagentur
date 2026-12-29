/**
 * Coiled telephone cord as one line. `radius` and `sag` describe the size of the
 * loops and the height of the cord at a position between 0 and 1.
 */
export const cordPath = (width: number, loops: number, radius: (t: number) => number, sag: (t: number) => number) => {
  const steps = loops * 9;
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const angle = t * loops * Math.PI * 2;
    return [t * width - radius(t) * 0.62 * Math.sin(angle), sag(t) - radius(t) * Math.cos(angle)];
  });
  // Smooth curve: through the middle between two points, bent by the points.
  return points.slice(1).reduce((path, [x, y], i) => {
    const [px, py] = points[i];
    return `${path}Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + x) / 2).toFixed(1)} ${((py + y) / 2).toFixed(1)}`;
  }, `M${points[0].map((n) => n.toFixed(1)).join(' ')}`);
};
