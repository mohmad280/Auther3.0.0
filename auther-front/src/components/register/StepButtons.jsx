function StepButtons({ prevStep, nextStep, isLastStep, isSubmitting }) {
  return (
    <div className="flex flex-col-reverse gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between" dir="rtl">
      <button
        type="button"
        onClick={prevStep}
        className="rounded-full border-2 border-[#d8a42b] px-8 py-3 text-sm font-black text-[#d8a42b] transition hover:bg-[#fff8ec] cursor-pointer"
      >
        ← السابق
      </button>

      <button
        type={isLastStep ? "submit" : "button"}
        onClick={!isLastStep ? nextStep : undefined}
        disabled={isSubmitting}
        className="rounded-full bg-[#d8a42b] px-8 py-3 text-sm font-black text-white transition hover:bg-[#c49322] disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            جاري الإرسال...
          </span>
        ) : isLastStep ? (
          "إرسال الطلب ✓"
        ) : (
          "التالي ←"
        )}
      </button>
    </div>
  );
}

export default StepButtons;
