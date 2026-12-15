// Miniaturas ilustradas das fotos do carro que a IA manda na conversa do hero.

function Lateral({ id, ceu, chao, espelhar }) {
  return (
    <svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ceu[0]} />
          <stop offset="1" stopColor={ceu[1]} />
        </linearGradient>
      </defs>
      <rect width="120" height="90" fill={`url(#${id})`} />
      <rect y="66" width="120" height="24" fill={chao} />
      <g transform={espelhar ? "translate(120 0) scale(-1 1)" : undefined}>
        <ellipse cx="61" cy="73" rx="54" ry="3.5" fill="#000" opacity=".4" />
        <path d="M8 64V54c0-4 3-7 8-8l21-3 12-11c3-3 6-4 11-4h19c5 0 8 2 12 6l9 9c7 1 12 3 13 8v13z" fill="#dfe3e8" />
        <path d="M41 44l10-9c2-2 4-3 7-3h10v12z" fill="#2f3a48" />
        <path d="M71 32h8c3 0 5 1 7 3l8 9H71z" fill="#2f3a48" />
        <path d="M10 55h103" stroke="#a9b0b9" strokeWidth="1" />
        <rect x="107" y="49" width="6" height="3" rx="1" fill="#ffe2b8" />
        <circle cx="29" cy="64" r="9" fill="#1a1c1f" />
        <circle cx="29" cy="64" r="4.5" fill="#a3aab3" />
        <circle cx="93" cy="64" r="9" fill="#1a1c1f" />
        <circle cx="93" cy="64" r="4.5" fill="#a3aab3" />
      </g>
    </svg>
  );
}

function Interior() {
  return (
    <svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="foto-vidro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb1c4" />
          <stop offset="1" stopColor="#5d6d7e" />
        </linearGradient>
      </defs>
      <rect width="120" height="90" fill="url(#foto-vidro)" />
      <path d="M0 40c20-7 40-10 60-10s40 3 60 10v50H0z" fill="#2d3136" />
      <rect x="76" y="46" width="30" height="18" rx="3" fill="#121417" />
      <rect x="79" y="49" width="24" height="12" rx="1.5" fill="#2e5577" />
      <circle cx="42" cy="64" r="19" fill="none" stroke="#141619" strokeWidth="6" />
      <path d="M25 66h34M42 64v19" stroke="#141619" strokeWidth="5" />
      <circle cx="42" cy="64" r="6" fill="#141619" />
    </svg>
  );
}

export default function FotosCarro() {
  return (
    <div className="fotos" aria-hidden="true">
      <span>
        <Lateral id="foto-ceu-1" ceu={["#8792a0", "#4b535e"]} chao="#2a2e33" />
      </span>
      <span>
        <Lateral id="foto-ceu-2" ceu={["#a08572", "#544238"]} chao="#3a3531" espelhar />
      </span>
      <span>
        <Interior />
        <em className="mais">+5</em>
      </span>
    </div>
  );
}
