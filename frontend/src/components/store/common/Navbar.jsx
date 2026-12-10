import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logoImg from '../../../assets/img/common/logo.png';
import useNavbarAnimation from '../../../hooks/store/useNavbarAnimation'; 
import { useCart } from '../../../context/cartContext'; 
import Cart from '../common/Cart';
import LoginModal from '../common/LoginModal';
import RegisterModal from '../common/RegisterModal'; // <-- FALTABA IMPORT
import { useCartUI } from '../../../context/cartUIContext';

const Navbar = () => {
  const showNavbar = useNavbarAnimation();
  const navRef = useRef(null);
  const { t } = useTranslation('common');
  const { cartItems } = useCart();
  const { isCartOpen, openCart, closeCart } = useCartUI();

  // --------------------------
  // MODALES USUARIO
  // --------------------------
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const openLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const openRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const closeLogin = () => setIsLoginOpen(false);
  const closeRegister = () => setIsRegisterOpen(false);

  useEffect(() => {
    if (navRef.current) {
      const height = navRef.current.offsetHeight;
      document.documentElement.style.setProperty('--navbar-height', `${height}px`);
    }
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`sticky top-0 z-30 px-6 flex justify-between items-center bg-white shadow-sm transition-transform duration-300 h-26 ${
          showNavbar ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center w-full">

          {/* Logo */}
          <Link to="/">
            <img src={logoImg} alt="Logo" className="w-32 h-32" />
          </Link>

          {/* Links */}
          <ul className="flex gap-6">
            <li><Link className="navbar-text" to="/">{t('navbar.home')}</Link></li>
            <li><Link className="navbar-text" to="/us">{t('navbar.us')}</Link></li>
            <li><Link className="navbar-text" to="/menu">{t('navbar.menu')}</Link></li>
            <li><Link className="navbar-text" to="/reservation">{t('navbar.reservation')}</Link></li>
            <li><Link className="navbar-text" to="/delivery">{t('navbar.delivery')}</Link></li>
          </ul>

          {/* Carrito + Usuario */}
          <div className="flex items-center gap-4">
            <button onClick={openCart} className="relative cursor-pointer">
              <svg className="h-6 w-6 text-gray-600 hover:text-[#9C7696]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 3h12.5M7 13V6h13"/>
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#9C7696] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* Usuario */}
            <button
              onClick={openLogin}
              className="focus:outline-none cursor-pointer"
              title="Iniciar sesión"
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
          </div>
        </div>
      </nav>

      {/* MODALES */}
      <Cart isOpen={isCartOpen} onClose={closeCart} />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={closeLogin}
        openRegister={openRegister}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={closeRegister}
        onOpenLogin={openLogin}
      />
    </>
  );
};

export default Navbar;
