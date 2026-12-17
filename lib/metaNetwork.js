// Is this visitor coming from Meta's own network (Facebook / Instagram servers)?
// When a link is posted on Facebook, Meta opens it from its data centers (Prineville OR, Forest City NC,
// Fort Worth TX, Clonee Ireland and others) in real browsers that pretend to be phones and computers,
// so the user agent check alone does not catch them. Real people never browse from these addresses.
// Ranges are the blocks Meta announces under AS32934 (checked Dec 2026).
const V4 = [
  ["31.13.24.0", 21], ["31.13.64.0", 18], ["45.64.40.0", 22],
  ["57.141.0.0", 16], ["57.142.0.0", 15], ["57.144.0.0", 14], ["57.148.0.0", 15],
  ["66.220.144.0", 20], ["69.63.176.0", 20], ["69.171.224.0", 19], ["74.119.76.0", 22],
  ["102.132.96.0", 20], ["103.4.96.0", 22], ["129.134.0.0", 16], ["157.240.0.0", 16],
  ["163.70.128.0", 17], ["173.252.64.0", 18], ["179.60.192.0", 22], ["185.60.216.0", 22],
  ["185.89.216.0", 22], ["199.201.64.0", 22], ["204.15.20.0", 22],
];
const V6 = /^(2a03:2880:|2620:0:1c[0-9a-f]{2}:|2401:db00:|2c0f:ef78:)/i;

const toInt = (ip) => {
  const p = ip.split(".").map(Number);
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
};

export function isMetaNetwork(rawIp) {
  let ip = String(rawIp || "").split(",")[0].trim().toLowerCase();
  if (!ip) return false;
  if (ip.startsWith("::ffff:") && ip.includes(".")) ip = ip.slice(7);
  if (ip.includes(":")) return V6.test(ip);
  const n = toInt(ip);
  if (n === null) return false;
  return V4.some(([base, bits]) => {
    const mask = (0xffffffff << (32 - bits)) >>> 0;
    return ((n & mask) >>> 0) === ((toInt(base) & mask) >>> 0);
  });
}
