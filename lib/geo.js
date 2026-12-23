import { TX_TOWNS, TX_GEO } from "@/lib/texasTowns";
// Rough town-to-town distance, only used to order nearby places. Never show distances on the site.
export const milesBetween = (a, b) => { const [x, y] = [TX_GEO[a], TX_GEO[b]]; return a === b ? 0 : x && y ? Math.hypot((x[0] - y[0]) * 69, (x[1] - y[1]) * 60) : 999; };
export const cityPageFor = (name) => TX_TOWNS.find((t) => t.name === name);
// The closest towns that have a page of their own.
export const townsNear = (name, n = 5) => TX_TOWNS.filter((t) => t.name !== name).map((t) => [milesBetween(name, t.name), t]).filter(([m]) => m < 110).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, t]) => t);
