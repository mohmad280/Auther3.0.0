import { useState } from "react";
import manbarLogo from "../../assets/manbar_logo.png";

import apiClient from "../../services/apiClient";
import TermsSection from "../../components/register/TermsSection";
import PersonalInfoForm from "../../components/register/PersonalInfoForm";
import AcademicInfoForm from "../../components/register/AcademicInfoForm";
import ContactInfoForm from "../../components/register/ContactInfoForm";
import ExperienceForm from "../../components/register/ExperienceForm";
import UploadFilesForm from "../../components/register/UploadFilesForm";
import StepButtons from "../../components/register/StepButtons";

const EMPTY_FORM = {
  arFirstName: "", arFatherName: "", arLastName: "",
  enFirstName: "", enFatherName: "", enLastName: "",
  nationality: "", nationalId: "", gender: "", dob: "",
  nameOfUniversity: "", specialization: "", theAcademicYear: "", academicLevel: "",
  phone: "", email: "", password: "", location: "",
  experienceLevel: "", participatedBefore: "", participationReason: "", howDidYouKnow: "",
  imageUrl: "", universityIdUrl: "", videoUrl: "",
};

function validateStep(step, formData) {
  const errs = {};

  if (step === 1) {
    if (!formData.arFirstName.trim()) errs.arFirstName = "الاسم الأول بالعربية مطلوب";
    else if (formData.arFirstName.trim().length < 2) errs.arFirstName = "يجب أن يكون حرفين على الأقل";
    if (!formData.arFatherName.trim()) errs.arFatherName = "اسم الأب بالعربية مطلوب";
    else if (formData.arFatherName.trim().length < 2) errs.arFatherName = "يجب أن يكون حرفين على الأقل";
    if (!formData.arLastName.trim()) errs.arLastName = "اسم العائلة بالعربية مطلوب";
    else if (formData.arLastName.trim().length < 2) errs.arLastName = "يجب أن يكون حرفين على الأقل";

    if (!formData.enFirstName.trim()) errs.enFirstName = "First name is required";
    else if (formData.enFirstName.trim().length < 2) errs.enFirstName = "At least 2 characters";
    if (!formData.enFatherName.trim()) errs.enFatherName = "Father name is required";
    else if (formData.enFatherName.trim().length < 2) errs.enFatherName = "At least 2 characters";
    if (!formData.enLastName.trim()) errs.enLastName = "Last name is required";
    else if (formData.enLastName.trim().length < 2) errs.enLastName = "At least 2 characters";

    if (!formData.nationality) errs.nationality = "يرجى اختيار الجنسية";
    if (formData.nationality === "أخرى") {
      if (!formData.nationalId.trim()) errs.nationalId = "رقم الوثيقة أو جواز السفر مطلوب";
      else if (formData.nationalId.trim().length < 5) errs.nationalId = "يجب أن يكون 5 أحرف/أرقام على الأقل";
    } else {
      if (!formData.nationalId.trim()) errs.nationalId = "الرقم الوطني مطلوب";
      else if (!/^[0-9]{10}$/.test(formData.nationalId.trim())) errs.nationalId = "يجب أن يتكون من 10 أرقام فقط";
    }
    if (!formData.dob) {
      errs.dob = "تاريخ الميلاد مطلوب";
    } else {
      const birth = new Date(formData.dob);
      const minDate = new Date();
      minDate.setFullYear(minDate.getFullYear() - 18);
      if (birth > minDate) errs.dob = "يجب أن يكون عمرك 18 سنة أو أكثر للمشاركة";
    }
    if (!formData.gender) errs.gender = "يرجى تحديد الجنس";
  }

  if (step === 2) {
    if (!formData.nameOfUniversity.trim()) errs.nameOfUniversity = "اسم الجامعة مطلوب";
    else if (formData.nameOfUniversity.trim().length < 4) errs.nameOfUniversity = "يجب أن يكون 4 أحرف على الأقل";
    if (!formData.specialization.trim()) errs.specialization = "التخصص مطلوب";
    if (!formData.theAcademicYear) errs.theAcademicYear = "يرجى اختيار السنة الأكاديمية";
  }

  if (step === 3) {
    if (!formData.phone.trim()) errs.phone = "رقم الهاتف مطلوب";
    else if (!/^[0-9]{9,15}$/.test(formData.phone.trim())) errs.phone = "أرقام فقط بدون مسافات أو رموز (9-15 رقم)";
    if (!formData.email.trim()) errs.email = "البريد الإلكتروني مطلوب";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errs.email = "صيغة البريد الإلكتروني غير صحيحة (مثال: name@email.com)";
    if (!formData.password) errs.password = "كلمة المرور مطلوبة";
    else if (formData.password.length < 6) errs.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    if (!formData.location.trim()) errs.location = "المحافظة / اللواء مطلوب";
  }

  if (step === 4) {
    if (!formData.experienceLevel) errs.experienceLevel = "يرجى اختيار مستوى الخبرة";
    if (!formData.participatedBefore) errs.participatedBefore = "يرجى الإجابة على هذا السؤال";
    if (!formData.participationReason.trim()) errs.participationReason = "يرجى كتابة سبب مشاركتك";
    if (!formData.howDidYouKnow.trim()) errs.howDidYouKnow = "يرجى الإجابة على هذا السؤال";
  }

  if (step === 5) {
    if (!formData.imageUrl.trim()) errs.imageUrl = "رابط الصورة الشخصية مطلوب";
    else if (!formData.imageUrl.startsWith("http")) errs.imageUrl = "يجب أن يبدأ الرابط بـ http أو https";
    if (!formData.universityIdUrl.trim()) errs.universityIdUrl = "رابط إثبات الهوية الجامعية مطلوب";
    else if (!formData.universityIdUrl.startsWith("http")) errs.universityIdUrl = "يجب أن يبدأ الرابط بـ http أو https";
    if (!formData.videoUrl.trim()) errs.videoUrl = "رابط الفيديو التعريفي مطلوب";
    else if (!formData.videoUrl.startsWith("http")) errs.videoUrl = "يجب أن يبدأ الرابط بـ http أو https";
  }

  return errs;
}

function ProgressBar({ step, total }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        {Array.from({ length: total }, (_, i) => i + 1).map((s) => (
          <div key={s} className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black transition ${
            s < step ? "bg-[#2fa2c4] text-white" : s === step ? "bg-[#d8a42b] text-white ring-2 ring-[#d8a42b]/30" : "bg-gray-100 text-gray-400"
          }`}>
            {s < step ? "✓" : s}
          </div>
        ))}
      </div>
      <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-l from-[#d8a42b] to-[#2fa2c4] transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function SuccessScreen({ onHome }) {
  return (
    <div className="flex flex-col items-center gap-6 py-12 text-center" dir="rtl">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f0fdf4] border-2 border-[#2fa2c4]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#2fa2c4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h2 className="text-3xl font-black text-[#0f4357]">تم استلام طلبك بنجاح!</h2>
        <p className="mt-3 text-base text-gray-500 max-w-md mx-auto">
          شكراً لتسجيلك في مسابقة منبر 2026. تم استلام بياناتك ومرفقاتك بنجاح.
        </p>
        <p className="mt-2 text-base text-gray-500 max-w-md mx-auto">
          سيقوم فريقنا بمراجعة طلبك والتواصل معك قريباً عبر الواتساب على الرقم الذي أدخلته لتأكيد المشاركة والخطوات التالية.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-2 text-sm font-bold text-amber-700">
          ⏳ حالة الطلب: قيد الانتظار
        </div>
      </div>
      <button
        onClick={onHome}
        className="mt-4 rounded-full bg-[#d8a42b] px-10 py-3 font-black text-white hover:bg-[#c49322] transition cursor-pointer"
      >
        العودة إلى الصفحة الرئيسية
      </button>
    </div>
  );
}

const STEP_TITLES = ["", "المعلومات الشخصية", "المعلومات الأكاديمية", "بيانات التواصل", "الخبرة والمشاركة", "المرفقات المطلوبة"];
const TOTAL_STEPS = 5;

function Register({ onBack }) {
  
  const [step, setStep] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    }
  };

  const tryNextStep = () => {
    const errs = validateStep(step, formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const prevStep = () => {
    setErrors({});
    setStep((s) => s - 1);
  };

  const buildPayload = () => ({
    firstName: formData.enFirstName.trim(),
    middleName: formData.enFatherName.trim(),
    lastName: formData.enLastName.trim(),
    firstNameArabic: formData.arFirstName.trim(),
    middleNameArabic: formData.arFatherName.trim(),
    lastNameArabic: formData.arLastName.trim(),
    nationality: formData.nationality,
    nationalNumber: formData.nationalId.trim(),
    nameOfUniversity: formData.nameOfUniversity.trim(),
    gender: formData.gender === "أنثى" ? "FEMALE" : "MALE",
    berthOfDate: formData.dob,
    specialization: formData.specialization.trim(),
    theAcademicYear: Number(formData.theAcademicYear),
    phone: formData.phone.trim(),
    email: formData.email.trim(),
    password: formData.password,
    location: formData.location.trim(),
    imageUrl: formData.imageUrl.trim(),
    universityIdUrl: formData.universityIdUrl.trim(),
    videoUrl: formData.videoUrl.trim(),
    experienceLevel: formData.experienceLevel,
    participatedBefore: formData.participatedBefore === "نعم",
    participationReason: formData.participationReason.trim(),
    howDidYouKnow: formData.howDidYouKnow.trim(),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateStep(5, formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);
    setServerError("");
    try {
      await apiClient.post("/api/users", buildPayload());
      setSubmitted(true);
    } catch (error) {
      const data = error.response?.data;
      if (data?.errors && typeof data.errors === "object") {
        const backendErrs = {};
        Object.entries(data.errors).forEach(([k, v]) => { backendErrs[k] = v; });
        setErrors(backendErrs);
        setServerError("يوجد أخطاء في البيانات المدخلة، يرجى مراجعتها.");
      } else if (data?.message) {
        if (data.message.toLowerCase().includes("email")) {
          setServerError("هذا البريد الإلكتروني مسجل مسبقاً. يرجى استخدام بريد آخر أو تسجيل الدخول.");
        } else if (data.message.toLowerCase().includes("national")) {
          setServerError("هذا الرقم الوطني مسجل مسبقاً.");
        } else {
          setServerError(data.message);
        }
      } else {
        setServerError("حدث خطأ أثناء إرسال الطلب. يرجى التحقق من اتصالك بالإنترنت والمحاولة مجدداً.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const goHome = () => {
    if (onBack) onBack();
    
  };

  if (submitted) {
    return (
      <section className="min-h-screen bg-[#fbfaf7] px-4 py-24">
        <div className="mx-auto max-w-xl rounded-[32px] border border-[#e9e0c7] bg-white p-8 shadow-2xl shadow-[#0f4357]/10">
          <SuccessScreen onHome={goHome} />
        </div>
      </section>
    );
  }

  const steps = [
    { title: "المعلومات الشخصية", component: <PersonalInfoForm formData={formData} handleInputChange={handleInputChange} errors={errors} /> },
    { title: "المعلومات الأكاديمية", component: <AcademicInfoForm formData={formData} handleInputChange={handleInputChange} errors={errors} /> },
    { title: "بيانات التواصل", component: <ContactInfoForm formData={formData} handleInputChange={handleInputChange} errors={errors} /> },
    { title: "الخبرة والمشاركة", component: <ExperienceForm formData={formData} handleInputChange={handleInputChange} errors={errors} /> },
    { title: "المرفقات المطلوبة", component: <UploadFilesForm formData={formData} handleInputChange={handleInputChange} errors={errors} /> },
  ];

  return (
    <section className="scroll-mt-32 min-h-screen bg-[#fbfaf7] px-4 py-24" dir="rtl">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-[#e9e0c7] bg-white p-6 shadow-2xl shadow-[#0f4357]/10 md:p-10">
        {onBack && (
          <button onClick={onBack} className="mb-6 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-[#0f4357] hover:bg-gray-50 cursor-pointer">
            ← العودة
          </button>
        )}

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center">
            <img src={manbarLogo} alt="منبر" className="h-14 w-auto object-contain" />
          </div>
          <h1 className="text-3xl font-black text-[#0f4357]">إنشاء حساب مشارك</h1>
          <p className="mt-2 text-sm text-gray-400">منبر 2026 — مسابقة فن الخطابة</p>
        </div>

        {step === 0 ? (
          <TermsSection agreedToTerms={agreedToTerms} setAgreedToTerms={setAgreedToTerms} nextStep={() => setStep(1)} />
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <ProgressBar step={step} total={TOTAL_STEPS} />

            <div className="mb-6 flex items-center gap-3 rounded-xl bg-[#f8f9fa] px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d8a42b] font-black text-sm text-white shrink-0">
                {step}
              </div>
              <div>
                <h2 className="text-base font-black text-[#0f4357]">{STEP_TITLES[step]}</h2>
                <p className="text-xs text-gray-400">الخطوة {step} من {TOTAL_STEPS}</p>
              </div>
            </div>

            {serverError && (
              <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 font-semibold">
                ⚠ {serverError}
              </div>
            )}

            <div className="min-h-[300px]">
              {steps[step - 1].component}
            </div>

            <div className="mt-8">
              <StepButtons
                step={step}
                prevStep={prevStep}
                nextStep={tryNextStep}
                isLastStep={step === TOTAL_STEPS}
                isSubmitting={isSubmitting}
                canGoNext={true}
              />
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default Register;
