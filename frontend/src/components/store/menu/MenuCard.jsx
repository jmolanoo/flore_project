import { useState } from "react";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { useCart } from "../../../context/CartContext";
import { formatCurrency } from "../../../utils/format";

const MenuCard = ({ id, slug, title, description, price, image, label }) => {
  const { cartItems, addToCart } = useCart();
  const { t, i18n } = useTranslation("common");
  const lang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];

  const [quantity, setQuantity] = useState(1);

  const dishKey = slug || id || title;
  const itemInCart = cartItems.find(
    (item) => (item.dishId || item.id || item.title) === dishKey
  );

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => Math.min(20, prev + 1));

  const handleAdd = () => {
    addToCart(
      {
        dishId: dishKey,
        title,
        description,
        price,
        image,
      },
      quantity
    );

    Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: "success",
      title: `${quantity}× ${title} ${t("cart.addedToast")}`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });

    setQuantity(1);
  };

  return (
    <div className="card min-h-68 bg-white shadow-lg flex flex-col sm:flex-row hover-animate overflow-hidden">
      <div className="relative h-48 sm:h-auto w-full sm:w-1/2 overflow-hidden shrink-0">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="object-cover w-full h-full"
        />
        {label && (
          <span className="absolute top-2 left-2 bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-md shadow">
            {label}
          </span>
        )}
        {itemInCart && (
          <span className="absolute bottom-2 left-2 bg-[#9C7696] text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
            {t("menuPage.inCart")}: {itemInCart.quantity}
          </span>
        )}
      </div>

      <div className="w-full sm:w-1/2 p-4 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-lg font-bold text-gray-700 leading-relaxed mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">{description}</p>
        </div>

        <div className="mt-auto space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-gray-800 font-bold text-base">
              {formatCurrency(price, lang)}
            </span>

            <div className="flex items-center rounded-lg border border-gray-200 bg-[#FFF9F7]">
              <button
                type="button"
                onClick={handleDecrease}
                className="cursor-pointer px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-200/70 rounded-l-lg transition"
                aria-label="Reducir cantidad"
              >
                -
              </button>
              <span className="px-2.5 text-sm font-semibold text-gray-800 min-w-6 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                className="cursor-pointer px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-200/70 rounded-r-lg transition"
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full cursor-pointer rounded-xl bg-[#9C7696] hover:bg-[#8a5c84] text-white py-2 px-3 text-sm font-semibold flex items-center justify-center gap-2 transition shadow-xs"
            aria-label={`${t("menuPage.addToCart")} ${quantity} ${title}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007.5 17h9a1 1 0 00.9-1.45L17 13M7 13V6a1 1 0 011-1h3m4 0h2a1 1 0 011 1v7"
              />
            </svg>
            <span>{t("menuPage.addToCart")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
