"use client";

import { useEffect, useState } from "react";
import { getUtmData, type UtmData } from "@/lib/utm";
import ThankYouModal from "./ThankYouModal";
import { UserIcon, PhoneIcon } from "./icons";

const SCRIPT_URL = process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL ?? "";
const OFFICIAL_SITE =
  process.env.NEXT_PUBLIC_OFFICIAL_SITE_URL ?? "https://erc.med.sa";

type Errors = { name?: string; phone?: string };

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

/**
 * بطاقة الفورم الكاملة (الاسم + رقم الجوال + زر الإرسال + نافذة الشكر).
 * intro=true يُظهر أيقونة المستخدم وعنوان "أدخل بياناتك" (نسخة الجوال).
 */
export default function LeadForm({ intro = false }: { intro?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [utm, setUtm] = useState<UtmData | null>(null);

  useEffect(() => {
    setUtm(getUtmData());
  }, []);

  function validate(): boolean {
    const next: Errors = {};
    if (!name.trim()) next.name = "الرجاء إدخال الاسم";
    if (!phone.trim()) {
      next.phone = "الرجاء إدخال رقم الجوال";
    } else if (countDigits(phone) < 10) {
      next.phone = "رقم الجوال يجب أن يكون 10 أرقام على الأقل";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        ...(utm ?? {}),
        submitted_at: new Date().toISOString(),
      };

      if (SCRIPT_URL) {
        await fetch(SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      } else {
        console.warn("NEXT_PUBLIC_SHEETS_WEBHOOK_URL غير مضبوط — البيانات:", payload);
      }

      setDone(true);
      setName("");
      setPhone("");
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full rounded-[2rem] border border-gray-100 bg-white p-8 shadow-[0_30px_70px_-30px_rgba(15,80,77,0.25)] sm:p-9">
      {intro && (
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-brand/[0.07] text-brand">
            <UserIcon className="h-8 w-8" />
          </div>
          <p className="text-xl font-bold text-brand-dark">أدخل بياناتك وسنتواصل معك</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* الاسم */}
        <div className="mb-4">
          <div className="relative">
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">
              <UserIcon className="h-6 w-6" />
            </span>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم الكامل"
              aria-label="الاسم الكامل"
              aria-invalid={!!errors.name}
              className="h-16 w-full rounded-2xl border border-[#e9e3d8] bg-white pr-14 pl-4 text-right text-lg text-gray-800 placeholder-gray-400 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          {errors.name && <p className="mt-1.5 pr-1 text-sm text-red-500">{errors.name}</p>}
        </div>

        {/* رقم الجوال */}
        <div className="mb-4">
          <div className="relative">
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">
              <PhoneIcon className="h-6 w-6" />
            </span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="رقم الجوال"
              aria-label="رقم الجوال"
              aria-invalid={!!errors.phone}
              className="h-16 w-full rounded-2xl border border-[#e9e3d8] bg-white pr-14 pl-4 text-right text-lg text-gray-800 placeholder-gray-400 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          {errors.phone && <p className="mt-1.5 pr-1 text-sm text-red-500">{errors.phone}</p>}
        </div>

        <p className="mb-5 text-center text-base text-gray-400">جميع الحقول مطلوبة</p>

        <button
          type="submit"
          disabled={submitting}
          className="h-16 w-full rounded-2xl bg-brand text-xl font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "جارٍ الإرسال..." : "احجز الآن"}
        </button>
      </form>

      <ThankYouModal
        open={done}
        officialSiteUrl={OFFICIAL_SITE}
        onClose={() => setDone(false)}
      />
    </div>
  );
}
