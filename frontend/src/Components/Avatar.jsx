const illustrations = {
  campusnews: (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#fbbc04" />
      <path d="M16 100 C16 74 32 66 50 66 C68 66 84 74 84 100 Z" fill="#34a853" />
      <circle cx="50" cy="48" r="16" fill="#f1c9a5" />
      <circle cx="44" cy="50" r="2" fill="#202124" />
      <circle cx="56" cy="50" r="2" fill="#202124" />
      <path d="M44 56 Q50 61 56 56" fill="none" stroke="#202124" strokeWidth="2" strokeLinecap="round" />
      <path d="M34 34 V40 C34 44 66 44 66 40 V34 L50 41 Z" fill="#303134" />
      <polygon points="50,12 86,27 50,42 14,27" fill="#202124" />
      <line x1="80" y1="29" x2="80" y2="46" stroke="#ea4335" strokeWidth="2.5" />
      <circle cx="80" cy="48" r="3.5" fill="#ea4335" />
    </svg>
  ),
  techclub: (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#4285f4" />
      <path d="M24 100 C24 82 36 76 50 76 C64 76 76 82 76 100 Z" fill="#34a853" />
      <rect x="44" y="68" width="12" height="9" fill="#bdc1c6" />
      <line x1="50" y1="14" x2="50" y2="28" stroke="#ffffff" strokeWidth="3" />
      <circle cx="50" cy="12" r="5" fill="#fbbc04" />
      <rect x="14" y="42" width="10" height="18" rx="5" fill="#bdc1c6" />
      <rect x="76" y="42" width="10" height="18" rx="5" fill="#bdc1c6" />
      <rect x="22" y="26" width="56" height="44" rx="14" fill="#e8eaed" />
      <circle cx="39" cy="46" r="7" fill="#202124" />
      <circle cx="61" cy="46" r="7" fill="#202124" />
      <circle cx="41" cy="44" r="2.5" fill="#ffffff" />
      <circle cx="63" cy="44" r="2.5" fill="#ffffff" />
      <rect x="40" y="58" width="20" height="5" rx="2.5" fill="#202124" />
    </svg>
  ),
  rudupatel2: (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#a142f4" />
      <path d="M14 100 C14 76 30 68 50 68 C70 68 86 76 86 100 Z" fill="#34a853" />
      <path d="M40 68 Q50 78 60 68" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="44" y="60" width="12" height="10" fill="#d9a77c" />
      <ellipse cx="50" cy="46" rx="17" ry="19" fill="#e0b088" />
      <path d="M32 44 C30 22 70 22 68 44 C64 34 56 30 50 30 C44 30 36 34 32 44 Z" fill="#202124" />
      <circle cx="43" cy="48" r="2.2" fill="#202124" />
      <circle cx="57" cy="48" r="2.2" fill="#202124" />
      <path d="M44 56 Q50 61 56 56" fill="none" stroke="#202124" strokeWidth="2" strokeLinecap="round" />
      <path d="M29 48 C26 20 74 20 71 48" fill="none" stroke="#fbbc04" strokeWidth="4" strokeLinecap="round" />
      <rect x="24" y="44" width="8" height="14" rx="4" fill="#fbbc04" />
      <rect x="68" y="44" width="8" height="14" rx="4" fill="#fbbc04" />
    </svg>
  ),
  demoaccount: (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#ff7a00" />
      <path d="M14 100 C14 76 30 68 50 68 C70 68 86 76 86 100 Z" fill="#4285f4" />
      <rect x="44" y="60" width="12" height="10" fill="#d9a77c" />
      <ellipse cx="50" cy="46" rx="17" ry="19" fill="#f1c9a5" />
      <path d="M33 40 C34 24 66 24 67 40 C60 33 40 33 33 40 Z" fill="#6b3f1d" />
      <rect x="35" y="43" width="13" height="9" rx="4" fill="#202124" />
      <rect x="52" y="43" width="13" height="9" rx="4" fill="#202124" />
      <line x1="48" y1="47" x2="52" y2="47" stroke="#202124" strokeWidth="2" />
      <path d="M42 58 Q50 65 58 58" fill="none" stroke="#202124" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
};

function Avatar({ name, handle, big }) {
  const art = illustrations[handle];
  return (
    <div
      className={big ? 'avatar big' : 'avatar'}
      style={art ? { padding: 0, overflow: 'hidden' } : undefined}
    >
      {art || name[0].toUpperCase()}
    </div>
  );
}

export default Avatar;