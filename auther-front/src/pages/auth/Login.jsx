import { useState } from "react";
import logo from "../../assets/athar_logo.png";
import manbar from "../../assets/manbar_logo.png";
import { login } from "../../services/authService";

function Login({ onBack, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      onLoginSuccess(data.user);
    } catch (err) {
      if (err.response?.status === 404 || err.response?.status === 401) {
        setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      } else {
        setError("حدث خطأ، يرجى المحاولة مرة أخرى");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf7] flex flex-col" dir="rtl">

      <header className="fixed top-0 inset-x-0 z-50 px-3 pt-3">
        <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-lg px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="cursor-pointer"
              aria-label="moon"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#0f4357]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
              </svg>
            </button>
            <button onClick={onBack} className="cursor-pointer">
              <img src={logo} alt="athar" className="h-9" />
            </button>
          </div>
          <img src={manbar} alt="manbar" className="h-10" />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-10">
        <div className="w-full max-w-md">

          <div className="text-center mb-6">
            <p className="text-[#d8a42b] font-bold text-sm mb-1">منبر 2026</p>
            <h1 className="text-3xl font-black text-[#0f4357]">حساب المتسابق</h1>
            <p className="text-gray-500 mt-2 text-sm">سجّل دخولك لبدء التسجيل في المسابقة.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-[#0f4357] text-right">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="البريد الإلكتروني"
                  required
                  className="border border-gray-200 rounded-lg px-4 py-2.5 text-right text-sm outline-none focus:border-[#d8a42b] transition bg-[#fbfaf7]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-[#0f4357] text-right">
                  الرقم السري
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="border border-gray-200 rounded-lg px-4 py-2.5 text-right text-sm outline-none focus:border-[#d8a42b] transition bg-[#fbfaf7]"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="bg-[#d8a42b] text-white font-black rounded-full py-3 text-base mt-1 hover:bg-[#c4932200] transition disabled:opacity-60 cursor-pointer"
                style={{ backgroundColor: loading ? undefined : '#d8a42b' }}
              >
                {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
              </button>
            </form>
          </div>

          <div className="text-center mt-5">
            <button
              onClick={onBack}
              className="text-[#0f4357] underline text-sm hover:text-[#d8a42b] transition cursor-pointer"
            >
              العودة إلى الصفحة الرئيسية
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Login;
