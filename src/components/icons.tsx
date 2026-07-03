type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

/* ---------- أيقونات الحقول / الرأس / التذييل (خطية) ---------- */

export function UserIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

export function ShieldLockIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 2.714l7.5 3v5.786c0 4.5-3 8.357-7.5 9.786-4.5-1.429-7.5-5.286-7.5-9.786V5.714l7.5-3z" />
      <path d="M12 11v3M9.75 11.25a2.25 2.25 0 114.5 0v.25h-4.5v-.25z" />
    </svg>
  );
}

export function GlobeIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 000 18M12 3a13.5 13.5 0 010 18" />
    </svg>
  );
}

/* متوافق مع الإصدار السابق (درع + صح) */
export function ShieldCheckIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M9 12.75L11.25 15 15 9.75M12 2.714l7.5 3v5.786c0 4.5-3 8.357-7.5 9.786-4.5-1.429-7.5-5.286-7.5-9.786V5.714l7.5-3z" />
    </svg>
  );
}

/* ---------- أيقونات المميزات (ثنائية اللون واقعية، viewBox 48) ---------- */

const TEAL = "#0f504d";
const GOLD = "#b08d52";

/** أطباء متخصصون — سمّاعة طبية */
export function StethoscopeIcon({ className = "h-9 w-9" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 8v8a9 9 0 0018 0V8"
        stroke={TEAL}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="8" r="2.6" fill={TEAL} />
      <circle cx="32" cy="8" r="2.6" fill={TEAL} />
      <path
        d="M23 24v5a9 9 0 0018 0v-3"
        stroke={TEAL}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="41" cy="24" r="4.2" fill={GOLD} />
      <circle cx="41" cy="24" r="1.6" fill="#fff" />
    </svg>
  );
}

/** مواعيد مرنة — تقويم مع ساعة */
export function CalendarIcon({ className = "h-9 w-9" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="10" width="34" height="31" rx="5" stroke={TEAL} strokeWidth="2.8" />
      <path d="M7 18h34" stroke={TEAL} strokeWidth="2.8" />
      <path d="M15 6v8M33 6v8" stroke={TEAL} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="24" cy="30" r="7" fill="#fff" stroke={GOLD} strokeWidth="2.4" />
      <path
        d="M24 27v3.4l2.4 1.6"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** جودة عالية — نجمة ذهبية ممتلئة */
export function StarIcon({ className = "h-9 w-9" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 5.5l5.3 10.74 11.85 1.72-8.575 8.36 2.025 11.8L24 32.5l-10.6 5.62 2.025-11.8L6.85 17.96 18.7 16.24 24 5.5z"
        fill={GOLD}
        stroke={TEAL}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
