import { useState } from "react";

function ContactInfoForm({ formData, handleInputChange, errors }) {
  const [showPw, setShowPw] = useState(false);

  const inputCls = (f) =>
    `w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-1 ${
      errors[f]
        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-300 bg-rose-50"
        : "border-[#ddd] focus:border-[#d8a42b] focus:ring-[#d8a42b]"
    }`;

  return (
    <div className="space-y-8" dir="rtl">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">رقم الهاتف <span className="text-rose-500">*</span></label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="07XXXXXXXX" className={inputCls("phone")} dir="ltr" />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">⚠ {errors.phone}</p>}
          <p className="mt-1 text-xs text-gray-400">أرقام فقط، بدون مسافات أو رموز (07...)</p>
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">البريد الإلكتروني <span className="text-rose-500">*</span></label>
          <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="example@email.com" className={inputCls("email")} dir="ltr" />
          {errors.email && <p className="mt-1 text-xs text-rose-600">⚠ {errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">كلمة المرور <span className="text-rose-500">*</span></label>
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="6 أحرف على الأقل"
              className={inputCls("password") + " pl-10"}
              dir="ltr"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0f4357] cursor-pointer"
              tabIndex={-1}
            >
              {showPw ? "🙈" : "👁"}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-rose-600">⚠ {errors.password}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">المحافظة / اللواء <span className="text-rose-500">*</span></label>
          <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="مثال: عمان" className={inputCls("location")} />
          {errors.location && <p className="mt-1 text-xs text-rose-600">⚠ {errors.location}</p>}
        </div>
      </div>
    </div>
  );
}

export default ContactInfoForm;
