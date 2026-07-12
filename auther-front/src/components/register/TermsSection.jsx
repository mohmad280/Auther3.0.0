import { useState } from "react";

const TERMS = [
  "المسابقة مفتوحة لجميع طلبة الجامعات الأردنية أو حديثي التخرج (من كافة التخصصات والدرجات). ويشترط إرفاق إثبات الهوية الجامعية.",
  "يجب ألا تتجاوز مدة الخطاب (7 دقائق) كحد أقصى، ولا يقل عن (4 دقائق).",
  "اختيار موضوع الخطاب بحرية، مع تجنب المواضيع ذات الطابع السياسي أو الديني البحت، أو التي تتضمن خطاب كراهية أو عنصرية، وأن يكون ذو أثر مجتمعي أو فكري هادف.",
  "تقديم الخطاب بشكل فردي، حيث لا تُقبَل المشاركات الجماعية، وأن يكون الخطاب من إعداد المتسابق نفسه دون اقتباس أو نقل مباشر.",
  "تُمنع تضمين أي محتوى مسيء أو متطرف، ويُشترط احترام القيم المجتمعية والأخلاقية.",
  "يتم تقييم المشاركات من قِبل لجنة تحكيم متخصصة وفق معايير واضحة (الأسلوب، الإلقاء، المحتوى، الأثر).",
  "يحق للجهة المنظمة تصوير المشاركات ونشرها عبر منصاتها الرسمية لأغراض إعلامية وترويجية دون أي حقوق مادية.",
  "أي تأخير في المواعيد المحددة لتلقّائنا يُعتبر انسحاباً تلقائياً، وتعبئة النموذج تعني الموافقة الكاملة على الشروط.",
];

function TermsSection({ agreedToTerms, setAgreedToTerms, nextStep }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center gap-6 py-8" dir="rtl">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#2fa2c4] text-[#2fa2c4]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-black text-[#0f4357]">قبل البدء بالتسجيل</h2>
          <p className="mt-2 text-sm text-gray-500">يرجى قراءة الشروط والموافقة عليها للمتابعة إلى نموذج التسجيل.</p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-6 py-4 shadow-sm">
          <input
            id="agree-terms"
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded accent-[#d8a42b]"
          />
          <label htmlFor="agree-terms" className="cursor-pointer text-sm font-bold text-[#0f4357]">
            أوافق على{" "}
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="text-[#2fa2c4] underline hover:text-[#d8a42b] transition"
            >
              الشروط والأحكام
            </button>
          </label>
        </div>

        <button
          type="button"
          onClick={nextStep}
          disabled={!agreedToTerms}
          className="w-full max-w-xs rounded-full bg-[#d8a42b] py-3 text-base font-black text-white transition hover:bg-[#c49322] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          متابعة إلى نموذج التسجيل
        </button>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] overflow-y-auto"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-700 text-2xl font-bold cursor-pointer leading-none"
              >
                ×
              </button>
              <h2 className="text-xl font-black text-[#0f4357]">الشروط والأحكام</h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              {TERMS.map((t, i) => (
                <p key={i} className="text-sm text-[#0f4357] leading-relaxed flex gap-2">
                  <span className="text-[#d8a42b] font-black shrink-0 mt-0.5">•</span>
                  <span>{t}</span>
                </p>
              ))}
              <p className="text-sm font-black text-[#d8a42b] border-t border-[#f0e5c0] pt-4">
                • ملاحظة هامة وبارزة: ينتهي التسجيل يوم السبت 8/8/2026 الساعة العاشرة مساءً.
              </p>
            </div>
            <div className="px-6 pb-6">
              <button
                type="button"
                onClick={() => { setAgreedToTerms(true); setShowModal(false); }}
                className="w-full rounded-full bg-[#d8a42b] py-3 font-black text-white hover:bg-[#c49322] transition cursor-pointer"
              >
                أوافق على الشروط والأحكام
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TermsSection;
