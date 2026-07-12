import { useState, useEffect } from "react";
import manbar from "../../assets/manbar_logo.png";
import athar from "../../assets/athar_logo.png";
import { getCurrentUser } from "../../services/userService";
import { logout as authLogout } from "../../services/authService";

const STAGES = [
  { key: "PENDING",   label: "قيد المراجعة والتدقيق",           icon: "🔍" },
  { key: "INTERVIEW", label: "المقابلات الشخصية والاختيار",       icon: "🤝" },
  { key: "TRAINING",  label: "المرحلة التدريبية والورشات",         icon: "📚" },
  { key: "FINAL",     label: "المرحلة الختامية والوقوف على المسرح", icon: "🏆" },
];

const STATUS_INDEX = { PENDING: 0, INTERVIEW: 1, TRAINING: 2, FINAL: 3 };

function StatusBadge({ status }) {
  if (status === "FAIL") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 border border-red-200 px-4 py-1.5 text-sm font-bold text-red-600">
        ✗ لم يتم القبول في هذه الدورة
      </span>
    );
  }
  if (status === "SUCCESS") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-4 py-1.5 text-sm font-bold text-green-700">
        ✓ مبروك! تم قبولك في المسابقة
      </span>
    );
  }
  return null;
}

function StageBar({ status }) {
  const idx = STATUS_INDEX[status] ?? 0;
  const isTerminal = status === "FAIL" || status === "SUCCESS";

  return (
    <div className="w-full mt-6">
      <div className="relative flex items-start justify-between" dir="rtl">
        {/* connecting line */}
        <div className="absolute top-5 right-5 left-5 h-0.5 bg-gray-200 z-0" />
        <div
          className="absolute top-5 right-5 h-0.5 bg-gradient-to-l from-[#d8a42b] to-[#2fa2c4] z-0 transition-all duration-700"
          style={{
            width: isTerminal
              ? "calc(100% - 40px)"
              : `calc(${(idx / (STAGES.length - 1)) * 100}% * (100% - 40px) / 100%)`,
            maxWidth: "calc(100% - 40px)",
          }}
        />

        {STAGES.map((stage, i) => {
          const done    = !isTerminal && i < idx;
          const active  = !isTerminal && i === idx;
          const pending = !isTerminal && i > idx;

          return (
            <div key={stage.key} className="relative z-10 flex flex-col items-center gap-2 flex-1">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-base transition-all duration-300 ${
                  done
                    ? "bg-[#2fa2c4] text-white shadow-md"
                    : active
                    ? "bg-[#d8a42b] text-white shadow-lg ring-4 ring-[#d8a42b]/30"
                    : isTerminal
                    ? "bg-[#0f4357] text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? "✓" : stage.icon}
              </div>
              <p
                className={`text-center text-xs font-bold leading-snug max-w-[80px] ${
                  active ? "text-[#d8a42b]" : done ? "text-[#2fa2c4]" : isTerminal ? "text-[#0f4357]" : "text-gray-400"
                }`}
              >
                {stage.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function UserDashboard({ user: initUser, onLogout, onHome }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => { authLogout(); onLogout(); };

  const data = profile || initUser || {};
  const status = data.status || "PENDING";
  const nameAr = [data.firstNameArabic, data.middleNameArabic, data.lastNameArabic].filter(Boolean).join(" ");
  const nameEn = [data.firstName, data.middleName, data.lastName].filter(Boolean).join(" ");

  const statusMessages = {
    PENDING:   { title: "طلبك قيد المراجعة",         body: "يقوم فريق منبر بمراجعة طلبك بعناية. ستصلك رسالة على الواتساب عند الانتهاء من المراجعة." },
    INTERVIEW: { title: "أُهنئك! تأهّلت للمقابلة",    body: "تم اختيارك للمرحلة الثانية. انتظر تواصل الفريق معك لتحديد موعد المقابلة الشخصية." },
    TRAINING:  { title: "أُهنئك! أنت في المرحلة التدريبية", body: "لقد اجتزت المقابلة بنجاح. ستصلك تفاصيل ورشات التدريب قريباً." },
    FINAL:     { title: "🏆 المرحلة الختامية",         body: "وصلت إلى النهائيات! استعد للوقوف على خشبة المسرح أمام الجمهور." },
    FAIL:      { title: "شكراً لمشاركتك",              body: "نشكرك على تقديمك. للأسف لم يكن بإمكاننا قبولك في هذه الدورة، ونتمنى لك التوفيق ونرحب بمشاركتك في الدورات القادمة." },
    SUCCESS:   { title: "🎉 مبروك الفوز!",             body: "تهانينا على إنجازك الرائع في مسابقة منبر 2026!" },
  };

  const msg = statusMessages[status] || statusMessages.PENDING;

  return (
    <div className="min-h-screen bg-[#fbfaf7]" dir="rtl">

      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 px-3 pt-3">
        <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-lg px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onHome}
              className="text-[#0f4357] hover:text-[#d8a42b] transition text-sm font-bold cursor-pointer"
            >
              الرئيسية
            </button>
            <button
              onClick={handleLogout}
              className="border border-[#d8a42b] text-[#d8a42b] px-4 py-1.5 rounded-full text-sm font-bold hover:bg-[#d8a42b] hover:text-white transition cursor-pointer"
            >
              تسجيل الخروج
            </button>
          </div>
          <div className="flex items-center gap-3">
            <img src={athar} alt="athar" className="h-8 opacity-80" />
            <img src={manbar} alt="manbar" className="h-10" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-28 pb-16">

        {/* Welcome header */}
        <div className="text-right mb-8">
          <p className="text-[#d8a42b] font-bold text-sm mb-1">منبر 2026</p>
          <h1 className="text-3xl font-black text-[#0f4357]">
            أهلاً{nameAr ? `، ${nameAr.split(" ")[0]}` : ""}!
          </h1>
          <p className="text-gray-400 text-sm mt-1">{nameEn}</p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#d8a42b] border-t-transparent" />
            <p className="mt-4 text-gray-400 font-bold">جارٍ تحميل بياناتك...</p>
          </div>
        ) : (
          <>
            {/* Status card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-5">
              <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
                <div>
                  <h2 className="text-lg font-black text-[#0f4357]">{msg.title}</h2>
                  <p className="text-gray-500 text-sm mt-1 max-w-md leading-relaxed">{msg.body}</p>
                </div>
                <StatusBadge status={status} />
              </div>

              {/* Progress stages */}
              {status !== "FAIL" && status !== "SUCCESS" && (
                <StageBar status={status} />
              )}
              {(status === "FAIL" || status === "SUCCESS") && (
                <div className="mt-4">
                  <StageBar status={status} />
                </div>
              )}
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <InfoCard label="الجامعة" value={data.nameOfUniversity || data.NameOfUniversity} icon="" />
              <InfoCard label="التخصص" value={data.specialization} icon="" />
              <InfoCard label="المحافظة" value={data.location} icon="" />
              <InfoCard
                label="السنة الدراسية"
                value={data.theAcademicYear === 0 ? "خريج" : data.theAcademicYear ? `السنة ${data.theAcademicYear}` : null}
                icon=""
              />
            </div>

            {/* Links card */}
            {(data.imageUrl || data.universityIdUrl || data.videoUrl) && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-black text-[#0f4357] text-sm mb-4">المرفقات المقدّمة</h3>
                <div className="flex flex-col gap-3">
                  {data.imageUrl && (
                    <LinkRow label="الصورة الشخصية" url={data.imageUrl} icon="" />
                  )}
                  {data.universityIdUrl && (
                    <LinkRow label="إثبات الهوية الجامعية" url={data.universityIdUrl} icon="" />
                  )}
                  {data.videoUrl && (
                    <LinkRow label="الفيديو التعريفي" url={data.videoUrl} icon="" />
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function InfoCard({ label, value, icon }) {
  if (!value) return null;
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 font-bold">{label}</p>
        <p className="text-[#0f4357] font-black text-sm">{value}</p>
      </div>
    </div>
  );
}

function LinkRow({ label, url, icon }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#fbfaf7] px-4 py-3 hover:border-[#d8a42b] hover:bg-amber-50 transition group"
    >
      <span className="text-xl">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-bold">{label}</p>
        <p className="text-[#2fa2c4] text-xs truncate group-hover:text-[#d8a42b] transition">{url}</p>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300 group-hover:text-[#d8a42b] transition shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}
