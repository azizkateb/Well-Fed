"use client";

import { GlobeIcon } from "./icons";

type Props = {
  open: boolean;
  officialSiteUrl: string;
  onClose: () => void;
};

export default function ThankYouModal({ open, officialSiteUrl, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thankyou-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[1.75rem] bg-white p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
          <svg
            className="h-9 w-9 text-brand"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 id="thankyou-title" className="mb-2 text-2xl font-extrabold text-brand-dark">
          شكراً لك!
        </h2>
        <p className="mb-1 leading-relaxed text-gray-600">
          وصلت بياناتك بنجاح، وسيتواصل معك فريق عيادات إرادة في أقرب وقت.
        </p>
        <p className="mb-6 text-gray-600">صحتك تبدأ من هنا — تعرّف علينا أكثر.</p>

        <a
          href={officialSiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-lg font-bold text-white transition hover:bg-brand-dark"
        >
          <GlobeIcon className="h-5 w-5" />
          زيارة موقعنا الرسمي
        </a>

        <button
          onClick={onClose}
          className="mt-3 w-full rounded-xl py-2 text-sm text-gray-400 transition hover:text-gray-600"
        >
          إغلاق
        </button>
      </div>
    </div>
  );
}
