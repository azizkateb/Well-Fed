import type { CSSProperties } from "react";
import Logo from "./Logo";
import LeadForm from "./LeadForm";
import SplitReveal from "./SplitReveal";
import {
  StethoscopeIcon,
  ShieldLockIcon,
  CalendarIcon,
  StarIcon,
  GlobeIcon,
} from "./icons";

const FEATURES = [
  {
    icon: <StethoscopeIcon className="h-8 w-8" />,
    title: "أطباء متخصصون",
    subtitle: "رعاية طبية متكاملة",
  },
  {
    icon: <CalendarIcon className="h-8 w-8" />,
    title: "مواعيد مرنة",
    subtitle: "احجز في الوقت المناسب",
  },
  {
    icon: <StarIcon className="h-8 w-8" />,
    title: "جودة عالية",
    subtitle: "أعلى معايير الجودة",
  },
];

const bgImageStyle: CSSProperties = {
  maskImage:
    "radial-gradient(120% 80% at 50% 30%, #000 30%, transparent 85%)",
  WebkitMaskImage:
    "radial-gradient(120% 80% at 50% 30%, #000 30%, transparent 85%)",
};

/** نسخة الجوال / التابلت — تظهر تحت lg. */
export default function MobileLayout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-white lg:hidden">
      {/* خلفية العيادة الخفيفة */}
      <img
        src="/clinic-mobile.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        style={bgImageStyle}
      />

      {/* المحتوى */}
      <div className="relative z-10 flex flex-1 flex-col items-center px-5 pt-9">
        <div className="flex justify-center">
          <Logo size="md" />
        </div>

        <SplitReveal as="h1" className="mt-8 text-center text-5xl font-extrabold text-brand-dark">
          صحتك تبدأ من هنا
        </SplitReveal>
        <SplitReveal as="p" delay={0.3} className="mt-3 text-center text-xl font-bold text-gray-800">
          احجز استشارتك الآن في عيادات إرادة
        </SplitReveal>
        <SplitReveal as="p" delay={0.6} className="mb-7 mt-1 text-center text-base text-gray-500">
          نخبة من الأطباء لخدمتكم بأعلى معايير الجودة
        </SplitReveal>

        <div className="w-full max-w-md">
          <LeadForm intro />
        </div>

        <div className="mt-4 flex items-center gap-2 text-center text-xs text-gray-500">
          <ShieldLockIcon className="h-4 w-4 shrink-0 text-brand" />
          <span>بياناتك محمية ولن يتم مشاركتها مع أي جهة خارجية</span>
        </div>

        <div className="mb-10 mt-9 grid w-full max-w-md grid-cols-3 gap-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center">
              <span className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/[0.07]">
                {f.icon}
              </span>
              <SplitReveal as="p" delay={1} stagger={0.04} className="text-sm font-bold text-brand-dark">{f.title}</SplitReveal>
              <SplitReveal as="p" delay={1.2} stagger={0.04} className="mt-0.5 text-xs text-gray-500">{f.subtitle}</SplitReveal>
            </div>
          ))}
        </div>
      </div>

      {/* التذييل */}
      <footer className="relative z-10 bg-brand py-5 text-center text-cream-light">
        <SplitReveal as="p" delay={1.6} stagger={0.06} className="text-sm opacity-90">ثقتكم هي إرادتنا</SplitReveal>
        <p className="mt-1 flex items-center justify-center gap-2 text-sm font-semibold tracking-widest">
          <GlobeIcon className="h-4 w-4" />
          ERC.MED.SA
        </p>
      </footer>
    </div>
  );
}