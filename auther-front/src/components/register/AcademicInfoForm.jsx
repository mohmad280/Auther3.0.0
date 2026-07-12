function AcademicInfoForm({ formData, handleInputChange, errors }) {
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
          <label className="mb-2 block text-sm font-black text-[#0f4357]">اسم الجامعة / الكلية <span className="text-rose-500">*</span></label>
          <input type="text" name="nameOfUniversity" value={formData.nameOfUniversity} onChange={handleInputChange} placeholder="مثال: الجامعة الأردنية" className={inputCls("nameOfUniversity")} />
          {errors.nameOfUniversity && <p className="mt-1 text-xs text-rose-600">⚠ {errors.nameOfUniversity}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">التخصص <span className="text-rose-500">*</span></label>
          <input type="text" name="specialization" value={formData.specialization} onChange={handleInputChange} placeholder="مثال: إدارة أعمال" className={inputCls("specialization")} />
          {errors.specialization && <p className="mt-1 text-xs text-rose-600">⚠ {errors.specialization}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">السنة الأكاديمية <span className="text-rose-500">*</span></label>
          <select name="theAcademicYear" value={formData.theAcademicYear} onChange={handleInputChange} className={inputCls("theAcademicYear")}>
            <option value="">اختر السنة</option>
            <option value="1">الأولى</option>
            <option value="2">الثانية</option>
            <option value="3">الثالثة</option>
            <option value="4">الرابعة</option>
            <option value="5">الخامسة</option>
            <option value="0">خريج / حديث التخرج</option>
          </select>
          {errors.theAcademicYear && <p className="mt-1 text-xs text-rose-600">⚠ {errors.theAcademicYear}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-black text-[#0f4357]">مستوى الأداء الأكاديمي</label>
          <select name="academicLevel" value={formData.academicLevel} onChange={handleInputChange} className={inputCls("academicLevel")}>
            <option value="">اختر</option>
            <option value="ممتاز">ممتاز</option>
            <option value="جيد جدا">جيد جداً</option>
            <option value="جيد">جيد</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default AcademicInfoForm;
