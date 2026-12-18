import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logoImg from "../../../assets/img/common/logo.webp";
import useNavbarAnimation from "../../../hooks/store/useNavbarAnimation";
import { useCart } from "../../../context/CartContext";
import { useCartUI } from "../../../context/CartUIContext";
import { useAuth } from "../../../context/AuthContext";
import Cart from "../common/Cart";
import LoginModal from "../common/LoginModal";
import RegisterModal from "../common/RegisterModal";

const NAV_LINKS = [
  { to: "/", key: "navbar.home" },
  { to: "/us", key: "navbar.us" },
  { to: "/menu", key: "navbar.menu" },
  { to: "/reservation", key: "navbar.reservation" },
  { to: "/delivery", key: "navbar.delivery" },
];

const Navbar = () => {
  const showNavbar = useNavbarAnimation();
  const navRef = useRef(null);
  const location = useLocation();
  const { t, i18n } = useTranslation("common");
  const { totalItems } = useCart();
  const { isCartOpen, openCart, closeCart } = useCartUI();
  const { user, isAuthenticated, logout } = useAuth();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "es" ? "en" : "es");
  };

  const openLogin = () => {
    setIsMobileMenuOpen(false);
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const openRegister = () => {
    setIsMobileMenuOpen(false);
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (navRef.current) {
      const height = navRef.current.offsetHeight;
      document.documentElement.style.setProperty("--navbar-height", `${height}px`);
    }
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`sticky top-0 z-30 px-4 sm:px-6 bg-white shadow-sm transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center w-full gap-4 h-24 sm:h-26">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden cursor-pointer p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              aria-label={t("navbar.openMenu")}
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <Link to="/" className="shrink-0">
              <img src={logoImg} alt="Floré Logo" className="w-24 h-24 sm:w-28 sm:h-28 object-contain" />
            </Link>
          </div>

          <ul className="hidden md:flex gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link className="navbar-text" to={item.to}>
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="cursor-pointer rounded-full border border-[#9C7696]/40 px-2.5 py-1 text-xs font-semibold text-[#9C7696] hover:bg-[#9C7696] hover:text-white transition"
              title="ES / EN"
            >
              {currentLang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative cursor-pointer"
              aria-label={t("navbar.openCart")}
            >
              <svg
                className="h-6 w-6 text-gray-600 hover:text-[#9C7696]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 3h12.5M7 13V6h13"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#9C7696] text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  to="/account"
                  className="rounded-lg border border-[#9C7696]/40 px-2.5 py-1.5 text-xs font-semibold text-[#9C7696] hover:bg-[#9C7696]/10 transition"
                >
                  {t("navbar.account")}
                </Link>
                {user.role === "employee" && (
                  <Link
                    to="/dashboard"
                    className="rounded-lg bg-[#9C7696] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#865d7f] transition"
                  >
                    {t("navbar.panel")}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="cursor-pointer rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 transition"
                  title={user.username}
                >
                  {t("navbar.logout")}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="focus:outline-none cursor-pointer"
                title={t("navbar.login")}
                aria-label={t("navbar.login")}
              >
                <svg
                  className="h-6 w-6 text-gray-700 hover:text-[#9C7696] transition-colors"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 12c-4.418 0-8 2.239-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.761-3.582-5-8-5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 pb-4 pt-2">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-base font-medium transition ${
                      location.pathname === item.to
                        ? "bg-[#9C7696]/10 text-[#9C7696]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
              {isAuthenticated && (
                <li>
                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-base font-medium transition ${
                      location.pathname === "/account"
                        ? "bg-[#9C7696]/10 text-[#9C7696]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {t("navbar.account")}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>

      <Cart isOpen={isCartOpen} onClose={closeCart} />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        openRegister={openRegister}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onOpenLogin={openLogin}
      />
    </>
  );
};

export default Navbar;
