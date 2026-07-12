function PersonalInfoForm({ formData, handleInputChange, errors }) {
  const inputCls = (f) =>
    `w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-1 ${
      errors[f]
        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-300 bg-rose-50"
        : "border-[#ddd] focus:border-[#d8a42b] focus:ring-[#d8a42b]"
    }`;

  return (
    <div className="space-y-8" dir="rtl">
      <div>
        <h3 className="mb-3 text-sm font-black text-[#0f4357]">
          الاسم الكامل بالعربي <span className="text-rose-500">*</span>
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <input type="text" name="arFirstName" placeholder="الاسم الأول" value={formData.arFirstName} onChange={handleInputChange} className={inputCls("arFirstName")} />
            {errors.arFirstName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.arFirstName}</p>}
          </div>
          <div>
            <input type="text" name="arFatherName" placeholder="اسم الأب" value={formData.arFatherName} onChange={handleInputChange} className={inputCls("arFatherName")} />
            {errors.arFatherName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.arFatherName}</p>}
          </div>
          <div>
            <input type="text" name="arLastName" placeholder="اسم العائلة" value={formData.arLastName} onChange={handleInputChange} className={inputCls("arLastName")} />
            {errors.arLastName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.arLastName}</p>}
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-black text-[#0f4357]">
          الاسم الكامل بالإنجليزي <span className="text-rose-500">*</span>
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <input type="text" name="enFirstName" placeholder="First Name" value={formData.enFirstName} onChange={handleInputChange} className={inputCls("enFirstName")} dir="ltr" />
            {errors.enFirstName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.enFirstName}</p>}
          </div>
          <div>
            <input type="text" name="enFatherName" placeholder="Father Name" value={formData.enFatherName} onChange={handleInputChange} className={inputCls("enFatherName")} dir="ltr" />
            {errors.enFatherName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.enFatherName}</p>}
          </div>
          <div>
            <input type="text" name="enLastName" placeholder="Last Name" value={formData.enLastName} onChange={handleInputChange} className={inputCls("enLastName")} dir="ltr" />
            {errors.enLastName && <p className="mt-1 text-xs text-rose-600">⚠ {errors.enLastName}</p>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">الجنسية <span className="text-rose-500">*</span></label>
          <select name="nationality" value={formData.nationality} onChange={handleInputChange} className={inputCls("nationality")}>
            <option value="">اختر الجنسية</option>
            <option value="أردني">أردني</option>
            <option value="أخرى">أخرى</option>
          </select>
          {errors.nationality && <p className="mt-1 text-xs text-rose-600">⚠ {errors.nationality}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">
            {formData.nationality === "أخرى" ? "رقم الوثيقة أو جواز السفر" : "الرقم الوطني"} <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="nationalId"
            value={formData.nationalId}
            onChange={handleInputChange}
            placeholder={formData.nationality === "أخرى" ? "رقم الوثيقة أو الجواز" : "10 أرقام"}
            className={inputCls("nationalId")}
            dir="ltr"
            maxLength={formData.nationality === "أخرى" ? 20 : 10}
          />
          {errors.nationalId && <p className="mt-1 text-xs text-rose-600">⚠ {errors.nationalId}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">تاريخ الميلاد <span className="text-rose-500">*</span></label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleInputChange}
            className={inputCls("dob")}
            max={(() => {
              const d = new Date();
              d.setFullYear(d.getFullYear() - 18);
              return d.toISOString().split("T")[0];
            })()}
          />
          {errors.dob && <p className="mt-1 text-xs text-rose-600">⚠ {errors.dob}</p>}
        </div>
      </div>

      <div>
        <label className="mb-3 block text-sm font-black text-[#0f4357]">الجنس <span className="text-rose-500">*</span></label>
        <div className="flex gap-8">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0f4357]">
            <input type="radio" name="gender" value="ذكر" checked={formData.gender === "ذكر"} onChange={handleInputChange} className="h-4 w-4 cursor-pointer accent-[#d8a42b]" />
            ذكر
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0f4357]">
            <input type="radio" name="gender" value="أنثى" checked={formData.gender === "أنثى"} onChange={handleInputChange} className="h-4 w-4 cursor-pointer accent-[#d8a42b]" />
            أنثى
          </label>
        </div>
        {errors.gender && <p className="mt-1 text-xs text-rose-600">⚠ {errors.gender}</p>}
      </div>
    </div>
  );
}

export default PersonalInfoForm;
