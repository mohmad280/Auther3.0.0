function UploadFilesForm({ formData, handleInputChange, errors }) {
  const inputCls = (f) =>
    `w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-1 ${
      errors[f]
        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-300 bg-rose-50"
        : "border-[#ddd] focus:border-[#d8a42b] focus:ring-[#d8a42b]"
    }`;

  const fields = [
    {
      key: "imageUrl",
      label: "صورة شخصية رسمية",
      placeholder: "https://drive.google.com/...",
      hint: "ارفع صورتك الشخصية على Google Drive أو أي خدمة، ثم انسخ الرابط المباشر هنا.",
    },
    {
      key: "universityIdUrl",
      label: "صورة عن الهوية الجامعية (أو إثبات التخرج)",
      placeholder: "https://drive.google.com/...",
      hint: "ارفع صورة هويتك الجامعية أو شهادة التخرج على Google Drive ثم انسخ الرابط هنا.",
    },
    {
      key: "videoUrl",
      label: "الرجاء ارفاق مقطع فيديو تعرض فيه مهاراتك بالتحدث أمام الجمهور (من دقيقة إلى 3 دقائق)",
      placeholder: "https://drive.google.com/...",
      hint: "يجب أن تظهر مهارات التحدث لديك. المدة لا تقل عن دقيقة ولا تزيد عن 3 دقائق.",
    },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <div className="rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-4 text-sm text-[#0369a1]">
        <p className="font-bold mb-1">📎 كيفية إرفاق الملفات</p>
        <p>ارفع الملف على <strong>Google Drive</strong> أو أي خدمة تخزين، ثم انسخ رابط المشاركة (Shareable Link) وضعه في الحقل المناسب.</p>
      </div>

      {fields.map(({ key, label, placeholder, hint }) => (
        <div key={key} className="rounded-xl border-2 border-dashed border-[#d8a42b] bg-[#fffdf5] p-5">
          <label className="mb-2 block text-sm font-black text-[#0f4357]">
            {label} <span className="text-rose-500">*</span>
          </label>
          <input
            type="url"
            name={key}
            value={formData[key]}
            onChange={handleInputChange}
            placeholder={placeholder}
            className={inputCls(key)}
            dir="ltr"
          />
          {errors[key] && <p className="mt-1 text-xs text-rose-600">⚠ {errors[key]}</p>}
          <p className="mt-2 text-xs text-[#0f4357]/60">{hint}</p>
        </div>
      ))}
    </div>
  );
}

export default UploadFilesForm;
