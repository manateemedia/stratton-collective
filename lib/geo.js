import { TOWNS } from "@/lib/towns";
// Rough distance, only used to order nearby places. Never show distances on the site.
const at = (n) => TOWNS.find((t) => t.name === n);
export const milesBetween = (a, b) => { const [x, y] = [at(a), at(b)]; return a === b ? 0 : x && y ? Math.hypot((x.lat - y.lat) * 69, (x.lon - y.lon) * 60.5) : 999; };
export const cityPageFor = (name) => at(name);
export const townsNear = (name, n = 5) => TOWNS.filter((t) => t.name !== name).map((t) => [milesBetween(name, t.name), t]).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, t]) => t);
