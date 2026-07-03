import type { CSSProperties } from "react";
import Logo from "./Logo";
import LeadForm from "./LeadForm";
import SplitReveal from "./SplitReveal";
import ImageReveal from "./ImageReveal";
import {
  StethoscopeIcon,
  ShieldLockIcon,
  CalendarIcon,
  StarIcon,
  GlobeIcon,
} from "./icons";

type Feature = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
};

const FEATURES: Feature[] = [
  {
    icon: <StethoscopeIcon className="h-10 w-10" />,
    title: "أطباء متخصصون",
    subtitle: "رعاية طبية متكاملة",
  },
  {
    icon: <CalendarIcon className="h-10 w-10" />,
    title: "مواعيد مرنة",
    subtitle: "احجز في الوقت المناسب",
  },
  {
    icon: <StarIcon className="h-10 w-10" />,
    title: "جودة عالية",
    subtitle: "أعلى معايير الجودة",
  },
];

const clinicImageMask =
  "radial-gradient(ellipse 78% 92% at 82% 50%, #000 65%, rgba(0,0,0,0.4) 78%, transparent 92%)";

const clinicImageStyle: CSSProperties = {
  maskImage: clinicImageMask,
  WebkitMaskImage: clinicImageMask,
};

/** نسخة سطح المكتب — تطابق التصميم المرجعي. تظهر من lg وما فوق. */
export default function DesktopLayout() {
  return (
    <div className="relative hidden min-h-screen flex-col overflow-hidden bg-white lg:flex">
      {/* شريط علوي: الشعار يساراً، وملاحظة الخصوصية يميناً */}
      <header
        dir="ltr"
        className="relative z-20 flex items-center justify-between px-12 py-6"
      >
        <Logo size="md" />
        <div className="flex items-center gap-2 text-sm font-medium text-brand">
          <ShieldLockIcon className="h-5 w-5" />
          <span>بياناتك محمية بالكامل</span>
        </div>
      </header>

      {/* البطل: النص + الفورم يساراً، الصورة يميناً */}
      <div dir="ltr" className="relative z-10 grid flex-1 grid-cols-2 items-center">
        {/* العمود الأيسر: النص والفورم (متوسّط) */}
        <div dir="rtl" className="px-10 xl:px-16">
          <div className="mx-auto max-w-xl text-center">
            <SplitReveal as="h1" className="mb-5 text-8xl font-extrabold leading-[1.1] text-brand-dark">
              صحتك تبدأ من هنا
            </SplitReveal>
            <SplitReveal as="p" delay={0.3} className="mb-4 text-3xl font-bold text-gray-800">
              احجز استشارتك الآن في عيادات إرادة
            </SplitReveal>
            <SplitReveal as="p" delay={0.6} className="mb-8 text-lg leading-relaxed text-gray-500">
              نخبة من الأطباء المتخصصين لتقديم
              <br />
              أفضل رعاية طبية بمعايير عالمية
            </SplitReveal>
            <div className="mx-auto max-w-lg">
              <LeadForm />
            </div>
          </div>
        </div>

        {/* العمود الأيمن: صورة العيادة تذوب بنعومة في الخلفية البيضاء */}
        <div className="relative h-full self-stretch">
          <ImageReveal
            src="/clinic-desktop.png"
            alt="استقبال عيادات إرادة"
            className="h-full w-full object-cover"
            style={clinicImageStyle}
          />
        </div>
      </div>

      {/* المميزات: صف كامل العرض، أكبر */}
      <div className="relative z-10 px-16 py-12 xl:px-28">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <span className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl bg-brand/[0.07]">
                {f.icon}
              </span>
              <div className="text-right">
                <SplitReveal as="p" delay={1} stagger={0.04} className="text-2xl font-bold text-brand-dark">{f.title}</SplitReveal>
                <SplitReveal as="p" delay={1.2} stagger={0.04} className="mt-0.5 text-lg text-gray-500">{f.subtitle}</SplitReveal>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* التذييل مع حافة منحنية */}
      <footer className="relative">
        <svg
          className="block h-12 w-full text-brand"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,80 L0,40 C240,0 480,0 720,30 C960,60 1200,70 1440,30 L1440,80 Z"
          />
        </svg>
        <div className="bg-brand pb-6 pt-1 text-center text-cream-light">
          <SplitReveal as="p" delay={1.6} stagger={0.06} className="text-sm opacity-90">نفتخر بخدمتكم في إرادتنا</SplitReveal>
          <p className="mt-1 flex items-center justify-center gap-2 text-sm font-semibold tracking-widest">
            <GlobeIcon className="h-4 w-4" />
            ERC.MED.SA
          </p>
        </div>
      </footer>
    </div>
  );
}