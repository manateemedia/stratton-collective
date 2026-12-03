// Foil seal used on the apostille pages. Decorative only.
export default function ApxSeal({ className = "apx-seal" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs><path id="apxSealRing" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
      <circle cx="50" cy="50" r="47" fill="#efe4cc" stroke="#a8823a" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="#a8823a" strokeWidth=".8" strokeDasharray="1.5 2.2" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="#a8823a" strokeWidth="1" />
      <text fontSize="7.4" fill="#8a6a2c" fontFamily="Hanken Grotesk, sans-serif" fontWeight="700" letterSpacing="1.6">
        <textPath href="#apxSealRing" textLength="222" lengthAdjust="spacing">CONVENTION DE LA HAYE · 5 OCTOBRE 1961 ·</textPath>
      </text>
      <path d="M50 33 l4.4 9 9.9 1.4 -7.2 7 1.7 9.8 -8.8 -4.6 -8.8 4.6 1.7 -9.8 -7.2 -7 9.9 -1.4z" fill="#a8823a" />
    </svg>
  );
}
