function ExperienceForm({ formData, handleInputChange, errors }) {
  const inputCls = (f) =>
    `w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-1 ${
      errors[f]
        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-300 bg-rose-50"
        : "border-[#ddd] focus:border-[#d8a42b] focus:ring-[#d8a42b]"
    }`;

  return (
    <div className="space-y-8" dir="rtl">
      <div>
        <label className="mb-2 block text-sm font-black text-[#0f4357]">مستوى الخبرة في الخطابة <span className="text-rose-500">*</span></label>
        <select name="experienceLevel" value={formData.experienceLevel} onChange={handleInputChange} className={inputCls("experienceLevel")}>
          <option value="">اختر المستوى</option>
          <option value="مبتدئ">مبتدئ – لا تجربة سابقة تقريباً</option>
          <option value="متوسط">متوسط – بعض التجارب</option>
          <option value="متقدم">متقدم – مشاركات عدة</option>
        </select>
        {errors.experienceLevel && <p className="mt-1 text-xs text-rose-600">⚠ {errors.experienceLevel}</p>}
      </div>

      <div>
        <label className="mb-3 block text-sm font-black text-[#0f4357]">هل شاركت في مسابقات خطابة من قبل؟ <span className="text-rose-500">*</span></label>
        <div className="flex gap-8">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0f4357]">
            <input type="radio" name="participatedBefore" value="نعم" checked={formData.participatedBefore === "نعم"} onChange={handleInputChange} className="h-4 w-4 cursor-pointer accent-[#d8a42b]" />
            نعم
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0f4357]">
            <input type="radio" name="participatedBefore" value="لا" checked={formData.participatedBefore === "لا"} onChange={handleInputChange} className="h-4 w-4 cursor-pointer accent-[#d8a42b]" />
            لا
          </label>
        </div>
        {errors.participatedBefore && <p className="mt-1 text-xs text-rose-600">⚠ {errors.participatedBefore}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-black text-[#0f4357]">
          لماذا تريد المشاركة في منبر؟ <span className="text-rose-500">*</span>
        </label>
        <textarea name="participationReason" value={formData.participationReason} onChange={handleInputChange} rows="4" placeholder="اكتب سببك في المشاركة..." className={inputCls("participationReason")} />
        {errors.participationReason && <p className="mt-1 text-xs text-rose-600">⚠ {errors.participationReason}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-black text-[#0f4357]">كيف علمت عن منبر؟ <span className="text-rose-500">*</span></label>
        <textarea name="howDidYouKnow" value={formData.howDidYouKnow} onChange={handleInputChange} rows="3" placeholder="مثال: من خلال وسائل التواصل الاجتماعي، صديق، ..." className={inputCls("howDidYouKnow")} />
        {errors.howDidYouKnow && <p className="mt-1 text-xs text-rose-600">⚠ {errors.howDidYouKnow}</p>}
      </div>
    </div>
  );
}

export default ExperienceForm;
