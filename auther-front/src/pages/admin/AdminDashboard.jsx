import { useState, useEffect, useCallback } from "react";
import manbar from "../../assets/manbar_logo.png";
import { getAllUsers, updateUserStatus, getRegistrationSettings, saveRegistrationSettings } from "../../services/adminService";
import { logout as authLogout } from "../../services/authService";

const STATUS_OPTIONS = [
  { value: "PENDING",   label: "1. قيد المراجعة والتدقيق" },
  { value: "INTERVIEW", label: "2. المقابلات الشخصية والاختيار" },
  { value: "TRAINING",  label: "3. المرحلة التدريبية والورشات" },
  { value: "FINAL",     label: "4. المرحلة الختامية والوقوف على المسرح" },
];

const STATUS_DISPLAY = {
  PENDING:   "1. قيد المراجعة والتدقيق",
  INTERVIEW: "2. المقابلات الشخصية والاختيار",
  TRAINING:  "3. المرحلة التدريبية والورشات",
  FINAL:     "4. المرحلة الختامية والوقوف على المسرح",
  FAIL:      "مرفوض",
  SUCCESS:   "ناجح",
};

const GENDER_DISPLAY = { MALE: "ذكر", FEMALE: "أنثى" };

export default function AdminDashboard({ user, onLogout }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("contestants");
  const [selectedUser, setSelectedUser] = useState(null);
  const [pendingStatuses, setPendingStatuses] = useState({});
  const [saving, setSaving] = useState({});
  const [saved, setSaved] = useState({});

  // Registration settings state
  const [regSettings, setRegSettings] = useState({ message: "", startDate: "", endDate: "" });
  const [regSaving, setRegSaving] = useState(false);
  const [regSaved, setRegSaved] = useState(false);
  const [regError, setRegError] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      const data = await getAllUsers(0, 200);
      const contestants = (data.content || []).filter(u => u.role !== "ADMIN");
      setUsers(contestants);
    } catch {
      setError("فشل تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  useEffect(() => {
    getRegistrationSettings().then(data => {
      setRegSettings({
        message:   data.message  || "",
        startDate: data.startDate ? data.startDate.slice(0, 16) : "",
        endDate:   data.endDate   ? data.endDate.slice(0, 16)   : "",
      });
    }).catch(() => {});
  }, []);

  const handleRegSave = async () => {
    setRegSaving(true);
    setRegError("");
    setRegSaved(false);
    try {
      await saveRegistrationSettings({
        message:   regSettings.message   || null,
        startDate: regSettings.startDate ? regSettings.startDate + ":00" : null,
        endDate:   regSettings.endDate   ? regSettings.endDate   + ":00" : null,
      });
      setRegSaved(true);
      setTimeout(() => setRegSaved(false), 3000);
    } catch {
      setRegError("فشل حفظ الإعدادات، يرجى المحاولة مجدداً.");
    } finally {
      setRegSaving(false);
    }
  };

  const handleLogout = () => { authLogout(); onLogout(); };

  const stats = {
    total:    users.length,
    pending:  users.filter(u => u.status === "PENDING").length,
    accepted: users.filter(u => u.status === "INTERVIEW" || u.status === "TRAINING" || u.status === "FINAL").length,
    messages: 0,
  };

  const getStatusForUser = (u) =>
    pendingStatuses[u.id] !== undefined ? pendingStatuses[u.id] : (u.status || "PENDING");

  const handleStatusChange = (id, val) => {
    setPendingStatuses(prev => ({ ...prev, [id]: val }));
    setSaved(prev => ({ ...prev, [id]: false }));
  };

  const handleSave = async (id) => {
    const newStatus = pendingStatuses[id];
    if (!newStatus) return;
    setSaving(prev => ({ ...prev, [id]: true }));
    try {
      await updateUserStatus(id, newStatus);
      setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u));
      setPendingStatuses(prev => { const n = { ...prev }; delete n[id]; return n; });
      setSaved(prev => ({ ...prev, [id]: true }));
      setTimeout(() => setSaved(prev => ({ ...prev, [id]: false })), 2000);
    } catch {
      alert("فشل حفظ التغييرات");
    } finally {
      setSaving(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf7]" dir="rtl">

      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 px-3 pt-3">
        <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-lg px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#0f4357] text-sm">
              أدمن: <span className="text-[#d8a42b]">{user?.firstName || "Admin"}</span>
            </span>
            <button
              onClick={handleLogout}
              className="border border-[#d8a42b] text-[#d8a42b] px-4 py-1.5 rounded-full text-sm font-bold hover:bg-[#d8a42b] hover:text-white transition cursor-pointer"
            >
              تسجيل الخروج
            </button>
          </div>
          <img src={manbar} alt="manbar" className="h-10" />
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 pt-28 pb-12">

        {/* Title */}
        <div className="text-right mb-8">
          <p className="text-[#d8a42b] font-bold text-sm mb-1">منبر 2026</p>
          <h1 className="text-4xl font-black text-[#0f4357]">لوحة تحكم الأدمن</h1>
          <p className="text-gray-400 mt-1 text-sm">إدارة المتسابقين. رسائل التواصل.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "إجمالي المتقدمين",      value: stats.total },
            { label: "قيد المراجعة",           value: stats.pending },
            { label: "المقبولون للمقابلات",    value: stats.accepted },
            { label: "رسائل التواصل",           value: stats.messages },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-5 text-center">
              <p className="text-3xl font-black text-[#0f4357]">{s.value}</p>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex justify-end gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setTab("messages")}
            className={`px-6 py-2 rounded-full font-bold text-sm transition cursor-pointer ${
              tab === "messages"
                ? "bg-[#d8a42b] text-white"
                : "bg-white text-[#0f4357] shadow-sm hover:shadow"
            }`}
          >
            رسائل التواصل
          </button>
          <button
            onClick={() => setTab("contestants")}
            className={`px-6 py-2 rounded-full font-bold text-sm transition cursor-pointer ${
              tab === "contestants"
                ? "bg-[#d8a42b] text-white"
                : "bg-white text-[#0f4357] shadow-sm hover:shadow"
            }`}
          >
            المتسابقون
          </button>
          <button
            onClick={() => setTab("settings")}
            className={`px-6 py-2 rounded-full font-bold text-sm transition cursor-pointer ${
              tab === "settings"
                ? "bg-[#2fa2c4] text-white"
                : "bg-white text-[#0f4357] shadow-sm hover:shadow"
            }`}
          >
            ⚙ إعدادات التسجيل
          </button>
        </div>

        {/* Table */}
        {tab === "contestants" && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-12 text-center text-gray-400 font-bold">جارٍ التحميل...</div>
            ) : error ? (
              <div className="p-12 text-center text-red-400 font-bold">{error}</div>
            ) : users.length === 0 ? (
              <div className="p-12 text-center text-gray-400 font-bold">لا يوجد متسابقون حتى الآن</div>
            ) : (
              <table className="w-full text-right text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 text-xs">
                    <th className="px-4 py-3 font-bold">#</th>
                    <th className="px-4 py-3 font-bold">الاسم الكامل</th>
                    <th className="px-4 py-3 font-bold hidden md:table-cell">الجامعة</th>
                    <th className="px-4 py-3 font-bold hidden md:table-cell">الهاتف / واتساب</th>
                    <th className="px-4 py-3 font-bold hidden lg:table-cell">تاريخ التسجيل</th>
                    <th className="px-4 py-3 font-bold">الحالة الحالية</th>
                    <th className="px-4 py-3 font-bold">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                      <td className="px-4 py-4 text-gray-400 font-bold">{i + 1}</td>
                      <td className="px-4 py-4">
                        <div className="font-black text-[#0f4357]">
                          {u.firstNameArabic} {u.middleNameArabic} {u.lastNameArabic}
                        </div>
                        <div className="text-gray-400 text-xs">{u.firstName} {u.lastName}</div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <div className="text-[#0f4357] font-bold">{u.NameOfUniversity}</div>
                        <div className="text-gray-400 text-xs">{u.specialization}</div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell text-[#0f4357]">{u.phone}</td>
                      <td className="px-4 py-4 hidden lg:table-cell text-gray-400">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString("en-CA") : "—"}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-2">
                          <select
                            value={getStatusForUser(u)}
                            onChange={e => handleStatusChange(u.id, e.target.value)}
                            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-[#0f4357] font-bold bg-white outline-none focus:border-[#d8a42b] cursor-pointer min-w-[200px]"
                          >
                            {STATUS_OPTIONS.map(opt => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                          {pendingStatuses[u.id] !== undefined && (
                            <button
                              onClick={() => handleSave(u.id)}
                              disabled={saving[u.id]}
                              className="bg-[#d8a42b] text-white rounded-lg px-3 py-1.5 text-xs font-bold hover:bg-[#c49322] transition disabled:opacity-60 cursor-pointer"
                            >
                              {saving[u.id] ? "جارٍ الحفظ..." : saved[u.id] ? "✓ تم الحفظ" : "تأكيد وحفظ التغييرات"}
                            </button>
                          )}
                          {saved[u.id] && pendingStatuses[u.id] === undefined && (
                            <span className="text-green-500 text-xs font-bold">✓ تم الحفظ</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="text-[#2fa2c4] underline text-sm font-bold hover:text-[#d8a42b] transition cursor-pointer whitespace-nowrap"
                        >
                          مراجعة الطلب والمرفقات
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "messages" && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center text-gray-400 font-bold">
            لا توجد رسائل حتى الآن
          </div>
        )}

        {tab === "settings" && (
          <div className="bg-white rounded-2xl shadow-sm p-8 max-w-xl" dir="rtl">
            <h2 className="text-xl font-black text-[#0f4357] mb-2">إعدادات باب التسجيل</h2>
            <p className="text-sm text-gray-400 mb-6">
              حدد متى يفتح ومتى يغلق باب التسجيل. اترك الحقل فارغاً إذا لا تريد تقييد الوقت.
            </p>

            {/* Status preview */}
            {(() => {
              const now   = new Date();
              const start = regSettings.startDate ? new Date(regSettings.startDate) : null;
              const end   = regSettings.endDate   ? new Date(regSettings.endDate)   : null;
              let status = "open", label = "التسجيل مفتوح حالياً", color = "bg-green-50 border-green-200 text-green-700";
              if (start && now < start) { status = "before"; label = "التسجيل لم يفتح بعد"; color = "bg-blue-50 border-blue-200 text-blue-700"; }
              if (end   && now > end)   { status = "closed"; label = "التسجيل مغلق";        color = "bg-red-50 border-red-200 text-red-700"; }
              return (
                <div className={`mb-6 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold ${color}`}>
                  <span>{status === "open" ? "✅" : status === "before" ? "🕐" : "🔒"}</span>
                  <span>الحالة الحالية: {label}</span>
                </div>
              );
            })()}

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-black text-[#0f4357] mb-1">
                  الرسالة المعروضة للزوار <span className="text-gray-400 font-normal">(تظهر في النافذة السفلية)</span>
                </label>
                <input
                  type="text"
                  value={regSettings.message}
                  onChange={e => setRegSettings(p => ({ ...p, message: e.target.value }))}
                  placeholder="مثال: فتح باب التسجيل"
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#2fa2c4] focus:ring-1 focus:ring-[#2fa2c4]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-black text-[#0f4357] mb-1">
                    🟢 تاريخ ووقت فتح التسجيل
                  </label>
                  <input
                    type="datetime-local"
                    value={regSettings.startDate}
                    onChange={e => setRegSettings(p => ({ ...p, startDate: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#2fa2c4] focus:ring-1 focus:ring-[#2fa2c4]"
                  />
                  <p className="text-xs text-gray-400 mt-1">اتركه فارغاً للفتح الفوري</p>
                </div>
                <div>
                  <label className="block text-sm font-black text-[#0f4357] mb-1">
                    🔴 تاريخ ووقت إغلاق التسجيل
                  </label>
                  <input
                    type="datetime-local"
                    value={regSettings.endDate}
                    onChange={e => setRegSettings(p => ({ ...p, endDate: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#2fa2c4] focus:ring-1 focus:ring-[#2fa2c4]"
                  />
                  <p className="text-xs text-gray-400 mt-1">اتركه فارغاً لعدم التحديد</p>
                </div>
              </div>

              {regError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 font-semibold">
                  ⚠ {regError}
                </div>
              )}

              <button
                onClick={handleRegSave}
                disabled={regSaving}
                className="w-full rounded-xl bg-[#2fa2c4] py-3 font-black text-white hover:bg-[#2591b0] transition disabled:opacity-60 cursor-pointer"
              >
                {regSaving ? "جارٍ الحفظ..." : regSaved ? "✓ تم الحفظ بنجاح" : "حفظ الإعدادات"}
              </button>
            </div>
          </div>
        )}

      </main>

      {/* User Detail Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold cursor-pointer"
              >×</button>
              <h2 className="text-lg font-black text-[#0f4357]">مراجعة طلب المتسابق</h2>
            </div>
            <div className="p-6 grid grid-cols-2 gap-x-8 gap-y-4 text-sm" dir="rtl">
              <Field label="الاسم بالعربي"
                value={`${selectedUser.firstNameArabic} ${selectedUser.middleNameArabic} ${selectedUser.lastNameArabic}`} />
              <Field label="Name In English"
                value={`${selectedUser.firstName} ${selectedUser.middleName} ${selectedUser.lastName}`} />
              <Field label="الجنسية"       value={selectedUser.Nationality} />
              <Field label="الرقم الوطني / التوثيق" value={selectedUser.nationalNumber} />
              <Field label="الجنس"         value={GENDER_DISPLAY[selectedUser.gender] || selectedUser.gender} />
              <Field label="تاريخ الميلاد" value={selectedUser.berthOfDate} />
              <Field label="الجامعة / التخصص"
                value={`${selectedUser.NameOfUniversity} - ${selectedUser.specialization}`} />
              <Field label="السنة الدراسية" value={selectedUser.theAcademicYear === 0 ? "خريج" : `السنة ${selectedUser.theAcademicYear}`} />
              <Field label="المحافظة / اللواء" value={selectedUser.location} />
              <Field label="الهاتف / البريد" value={`${selectedUser.phone} / ${selectedUser.email}`} />
              <div className="col-span-2">
                <p className="text-gray-400 text-xs mb-1">الحالة الحالية</p>
                <span className="inline-block bg-[#d8a42b]/10 text-[#d8a42b] rounded-full px-4 py-1 font-bold text-xs">
                  {STATUS_DISPLAY[selectedUser.status] || selectedUser.status || "—"}
                </span>
              </div>

              {/* Submitted Links */}
              {(selectedUser.imageUrl || selectedUser.universityIdUrl || selectedUser.videoUrl) && (
                <div className="col-span-2 mt-2">
                  <p className="text-gray-400 text-xs mb-3 font-bold">الروابط المقدّمة</p>
                  <div className="flex flex-col gap-2">
                    {selectedUser.imageUrl && (
                      <AdminLinkRow label="الصورة الشخصية" url={selectedUser.imageUrl} icon="🖼️" />
                    )}
                    {selectedUser.universityIdUrl && (
                      <AdminLinkRow label="إثبات الهوية الجامعية" url={selectedUser.universityIdUrl} icon="🪪" />
                    )}
                    {selectedUser.videoUrl && (
                      <AdminLinkRow label="الفيديو التعريفي" url={selectedUser.videoUrl} icon="🎥" />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-gray-400 text-xs mb-0.5">{label}</p>
      <p className="font-bold text-[#0f4357]">{value || "—"}</p>
    </div>
  );
}

function AdminLinkRow({ label, url, icon }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#fbfaf7] px-4 py-2.5 hover:border-[#d8a42b] hover:bg-amber-50 transition group"
    >
      <span className="text-base">{icon}</span>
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
