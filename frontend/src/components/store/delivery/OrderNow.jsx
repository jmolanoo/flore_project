import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import deliveryLogoImg from "../../../assets/img/delivery/delivery_logo.webp";

const OrderNow = () => {
  const { t } = useTranslation("common");

  return (
    <div className="px-4">
      <div className="mt-25 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <img
            className="w-full h-auto object-cover"
            src={deliveryLogoImg}
            alt="Delivery"
          />
        </div>
        <div className="w-full md:w-1/2 text-center md:pl-8">
          <h1 className="section-title mb-6">{t("orderNow.title")}</h1>
          <p className="description">{t("orderNow.description")}</p>
        </div>
      </div>
      <div className="flex justify-center my-8">
        <Link
          to="/menu"
          className="px-6 py-3 bg-[#9C7696] text-white font-bold rounded hover-button-animation cursor-pointer"
        >
          {t("orderNow.button")}
        </Link>
      </div>
    </div>
  );
};

export default OrderNow;
