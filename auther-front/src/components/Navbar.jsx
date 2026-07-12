import logo from "../assets/athar_logo.png";
import manbar from "../assets/manbar_logo.png";

function Navbar({ 
  onHomeClick, 
  onLoginClick,
  onRegisterClick, 
  onAboutAtharClick,
  onAboutManbarClick,
  onAgendaClick,
  onFaqClick,
  user,
  onLogout,
  regStatus,
}) {

const links = [
  { name: "الرئيسية",        action: onHomeClick },
  { name: "عن أثر",          action: onAboutAtharClick },
  { name: "عن منبر",         action: onAboutManbarClick },
  { name: "أجندة المسابقة",  action: onAgendaClick },
  { name: "الأسئلة المتكررة", action: onFaqClick },
];

return (
<header className="fixed top-0 inset-x-0 z-50 px-3 pt-3">
  <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-lg px-6 py-3 flex items-center justify-between">

    <div className="flex items-center gap-3">
      <button onClick={onHomeClick} className="cursor-pointer">
        <img src={logo} alt="athar" className="h-9" />
      </button>
    </div>

    <nav className="hidden lg:flex gap-2 bg-[#fbfaf7] rounded-full p-2">
      {links.map((link, i) => (
        <button
          key={i}
          onClick={link.action}
          className="nav-link px-4 py-2 rounded-full font-bold transition text-[#0f4357] hover:bg-white"
        >
          {link.name}
        </button>
      ))}
    </nav>

    <div className="flex items-center gap-3">
      {user ? (
        <>
          <span className="hidden md:block text-sm font-bold text-[#0f4357]">
            مرحباً، {user.firstName}
          </span>
          <button
            onClick={onLogout}
            className="hidden md:block border border-[#d8a42b] text-[#d8a42b] px-5 py-2 rounded-full font-bold hover:bg-[#d8a42b] hover:text-white transition cursor-pointer"
          >
            تسجيل الخروج
          </button>
        </>
      ) : (
        <>
          {regStatus !== "closed" && (
            <button
              onClick={onRegisterClick}
              className="hidden md:block bg-[#d8a42b] text-white px-5 py-2 rounded-full font-bold hover:bg-[#c49322] transition cursor-pointer"
            >
              سجل الآن
            </button>
          )}
          <button
            onClick={onLoginClick}
            className="hidden md:block text-[#0f4357] font-bold hover:text-[#d8a42b] transition cursor-pointer"
          >
            تسجيل الدخول
          </button>
        </>
      )}
      <img src={manbar} alt="manbar" className="h-10" />
    </div>

  </div>
</header>
);
}

export default Navbar;
