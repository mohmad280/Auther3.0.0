import { useEffect, useState } from "react";
import apiClient from "../services/apiClient";

function computeStatus(settings) {
  const now = new Date();
  const start = settings?.startDate ? new Date(settings.startDate) : null;
  const end   = settings?.endDate   ? new Date(settings.endDate)   : null;
  if (start && now < start) return "before";
  if (end   && now > end)   return "closed";
  return "open";
}

function calcCountdown(target) {
  const diff = new Date(target) - new Date();
  if (diff <= 0) return null;
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return `${days}d : ${hours}h : ${minutes}m`;
}

export default function Countdown() {
  const [settings, setSettings] = useState(null);
  const [tick, setTick]         = useState(0);

  useEffect(() => {
    apiClient.get("/api/registration-settings")
      .then(r => setSettings(r.data))
      .catch(() => {});
    const id = setInterval(() => setTick(t => t + 1), 60000);
    return () => clearInterval(id);
  }, []);

  const status = computeStatus(settings);

  let label = settings?.message || "فتح باب التسجيل";
  let countdown = null;
  let color = "bg-[#2fa2c4]/95";

  if (status === "before") {
    countdown = settings?.startDate ? calcCountdown(settings.startDate) : null;
    color = "bg-[#0f4357]/90";
    label = "التسجيل لم يفتح بعد";
  } else if (status === "open") {
    countdown = settings?.endDate ? calcCountdown(settings.endDate) : null;
    color = "bg-[#2fa2c4]/95";
  } else {
    color = "bg-gray-500/90";
    label = "تم اغلاق التسجيل";
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      <div className={`${color} text-white rounded-2xl shadow-lg px-5 py-3 min-w-[220px]`}>
        <p className="font-black text-sm">{label}</p>
        {countdown && (
          <p className="text-xs mt-1">
            الوقت المتبقي:
            <span className="font-mono font-bold mr-2">{countdown}</span>
          </p>
        )}
        {status === "closed" && (
          <p className="text-xs mt-1 opacity-80">انتهى وقت التسجيل</p>
        )}
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="bg-[#d8a42b] hover:bg-[#f0c266] transition w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-white text-xl"
      >
        ↑
      </button>
    </div>
  );
}
