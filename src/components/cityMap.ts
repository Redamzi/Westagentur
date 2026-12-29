/** A made-up town as a street grid. Always the same for the same numbers, so server and browser draw the same map. */
export interface Block { c: number; r: number; x: number; y: number; w: number; h: number; houses: string; park: boolean }
export interface CityMap { width: number; height: number; blocks: Block[]; crossing: (c: number, r: number) => [number, number] }

const ROAD = 18;

export const makeCity = (cols: number, rows: number, seed: number): CityMap => {
  let state = seed;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const line = (n: number, min: number, range: number) => {
    const starts = [0];
    for (let i = 0; i < n; i++) starts.push(starts[i] + Math.round(min + random() * range) + ROAD);
    return starts;
  };
  const xs = line(cols, 78, 78);
  const ys = line(rows, 62, 46);
  const blocks: Block[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const [x, y] = [xs[c], ys[r]];
      const [w, h] = [xs[c + 1] - x - ROAD, ys[r + 1] - y - ROAD];
      const park = random() < 0.08;
      let houses = '';
      // Two rows of houses, one on each street, with gardens in between.
      for (const top of [true, false]) {
        let hx = x + 6;
        while (!park && hx < x + w - 14) {
          const hw = Math.min(Math.round(12 + random() * 12), x + w - 6 - hx);
          const hh = Math.round(h * (0.2 + random() * 0.14));
          houses += `M${hx} ${top ? y + 6 : y + h - 6 - hh}h${hw}v${hh}h-${hw}z`;
          hx += hw + 4 + Math.round(random() * 5);
        }
      }
      blocks.push({ c, r, x, y, w, h, houses, park });
    }
  }
  return {
    width: xs[cols] - ROAD,
    height: ys[rows] - ROAD,
    blocks,
    crossing: (c, r) => [xs[c] - ROAD / 2, ys[r] - ROAD / 2],
  };
};

/** Blocks on both sides of a route along the crossings, in the order in which they are reached. */
export const blocksAlong = (city: CityMap, route: [number, number][]): Block[] => {
  const found: Block[] = [];
  const add = (c: number, r: number) => {
    const block = city.blocks.find((b) => b.c === c && b.r === r);
    if (block && !block.park && !found.includes(block)) found.push(block);
  };
  route.slice(1).forEach(([c2, r2], i) => {
    const [c1, r1] = route[i];
    const steps = Math.abs(c2 - c1) + Math.abs(r2 - r1);
    for (let s = 0; s < steps; s++) {
      if (r1 === r2) {
        const c = c2 > c1 ? c1 + s : c1 - s - 1;
        add(c, r1 - 1);
        add(c, r1);
      } else {
        const r = r2 > r1 ? r1 + s : r1 - s - 1;
        add(c1 - 1, r);
        add(c1, r);
      }
    }
  });
  return found;
};

export const routePath = (city: CityMap, route: [number, number][]) => `M${route.map(([c, r]) => city.crossing(c, r).join(' ')).join('L')}`;
