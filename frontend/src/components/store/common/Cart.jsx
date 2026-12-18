import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "../../../context/CartContext";
import { formatCurrency } from "../../../utils/format";
import OrderModal from "./OrderModal";

const Cart = ({ isOpen, onClose }) => {
  const { cartItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const { t, i18n } = useTranslation("common");
  const lang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];
  const [isOrderModalOpen, setOrderModalOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none h-screen">
        {isOpen && (
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 pointer-events-auto"
            onClick={onClose}
          />
        )}

        <div
          className={`absolute top-0 right-0 h-screen w-full max-w-[460px] bg-white shadow-2xl transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          } pointer-events-auto flex flex-col`}
        >
          <div className="px-6 py-5 bg-[#FFF9F7] border-b border-[#EAD9D5] flex justify-between items-center">
            <h2 className="text-2xl font-bold text-[#9C7696]">{t("cart.title")}</h2>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white border border-[#EAD9D5] text-gray-500 hover:text-[#9C7696] flex items-center justify-center cursor-pointer transition"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>

          <div className="p-6 flex flex-col flex-1 min-h-0">
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
                <p className="text-base">{t("cart.empty")}</p>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {cartItems.map((item) => {
                    const itemKey = item.dishId || item.id || item.title;
                    return (
                      <li
                        key={itemKey}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFF9F7]/70 border border-[#EAD9D5]/70"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-16 h-16 rounded-xl object-cover ring-1 ring-[#EAD9D5] shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-[#9C7696]/15 text-[#9C7696] flex items-center justify-center font-bold text-lg shrink-0">
                            {item.title?.slice(0, 1) || "F"}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-gray-800 truncate">{item.title}</h3>
                          <p className="text-xs text-gray-500">
                            {formatCurrency(item.price, lang)} {t("cart.each")}
                          </p>
                          <p className="text-sm font-bold text-[#9C7696] mt-0.5">
                            {formatCurrency(Number(item.price) * item.quantity, lang)}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(itemKey, -1)}
                              className="w-7 h-7 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 font-bold cursor-pointer"
                              aria-label="-"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(itemKey, 1)}
                              className="w-7 h-7 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 font-bold cursor-pointer"
                              aria-label="+"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(itemKey)}
                            className="text-red-500 text-xs cursor-pointer hover:underline"
                          >
                            {t("cart.remove")}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 border-t border-[#EAD9D5] pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-base font-bold text-gray-700">{t("cart.total")}:</span>
                    <span className="text-xl font-bold text-[#9C7696]">
                      {formatCurrency(totalPrice, lang)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderModalOpen(true);
                      onClose();
                    }}
                    className="w-full bg-[#9C7696] hover:bg-[#8a5c84] text-white font-semibold py-2.5 rounded-xl cursor-pointer mb-2 shadow-sm transition"
                  >
                    {t("cart.checkout")}
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2 rounded-xl cursor-pointer text-sm transition"
                  >
                    {t("cart.clear")}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        clearCart={clearCart}
      />
    </>
  );
};

export default Cart;
