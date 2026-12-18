import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";
import { createOrderRequest } from "../../../api/orders.api";
import { extractApiError } from "../../../api/client";
import { formatCurrency } from "../../../utils/format";
import { isValidAddress, isValidWhatsApp } from "../../../utils/validators";
import ModalBase from "../../common/ModalBase";

const INITIAL_FORM = {
  name: "",
  address: "",
  phone: "",
  details: "",
};

const OrderModal = ({ isOpen, onClose, clearCart }) => {
  const { t, i18n } = useTranslation("common");
  const lang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];
  const { cartItems, totalPrice } = useCart();
  const { user, isAuthenticated, updateProfile } = useAuth();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [saveToProfile, setSaveToProfile] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setErrors({});
      if (user) {
        setFormData({
          name: user.username || "",
          address: user.address || "",
          phone: user.phone || "",
          details: "",
        });
        setSaveToProfile(!user.address || !user.phone);
      } else {
        setFormData(INITIAL_FORM);
        setSaveToProfile(false);
      }
    }
  }, [isOpen, user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 3) {
      nextErrors.name = t("orderNow.modal.errors.nameMin");
    }
    if (!isValidAddress(formData.address)) {
      nextErrors.address = t("orderNow.modal.errors.addressMin");
    }
    if (!isValidWhatsApp(formData.phone)) {
      nextErrors.phone = t("orderNow.modal.errors.whatsappInvalid");
    }
    if (formData.details.trim().length > 300) {
      nextErrors.details = t("orderNow.modal.errors.detailsMax");
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      Swal.fire({
        icon: "warning",
        title: t("reserveTable.modal.warningTitle"),
        text: t("orderNow.modal.error"),
        confirmButtonColor: "#9C7696",
      });
      return;
    }

    const payload = {
      customer: {
        name: formData.name.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        description: formData.details.trim() || undefined,
      },
      items: cartItems.map((item) => ({
        dishId: String(
          item.dishId || item.slug || item.id || item.title.toLowerCase().replace(/\s+/g, "_")
        ),
        title: item.title,
        quantity: item.quantity,
      })),
    };

    try {
      setSubmitting(true);
      const res = await createOrderRequest(payload);

      if (isAuthenticated && saveToProfile) {
        await updateProfile({
          username: formData.name.trim(),
          address: formData.address.trim(),
          phone: formData.phone.trim(),
        });
      }

      const orderNumber = res.data?.order?.orderNumber;
      Swal.fire({
        icon: "success",
        title: t("orderNow.modal.successTitle"),
        text: orderNumber
          ? `${t("orderNow.modal.successMsg")} (${orderNumber})`
          : t("orderNow.modal.successMsg"),
        confirmButtonColor: "#9C7696",
      });

      clearCart();
      setFormData(INITIAL_FORM);
      onClose();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: extractApiError(error, "No se pudo registrar el pedido."),
        confirmButtonColor: "#9C7696",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <ModalBase
      onClose={onClose}
      maxWidthClass="max-w-lg"
      title={t("orderNow.modal.title")}
      subtitle={t("orderNow.modal.subtitle")}
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007.5 17h9a1 1 0 00.9-1.45L17 13" />
        </svg>
      }
    >
      <div className="mb-4 rounded-2xl bg-[#FFF9F7] border border-[#EAD9D5] px-4 py-3 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-600">
          {cartItems.reduce((sum, item) => sum + item.quantity, 0)} platos
        </span>
        <span className="text-base font-bold text-[#9C7696]">
          {t("cart.total")}: {formatCurrency(totalPrice, lang)}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
        <div>
          <label className="text-sm font-medium text-slate-700">{t("orderNow.modal.name")}</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.name ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">{t("orderNow.modal.address")}</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Calle / Carrera # ..."
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.address ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">{t("orderNow.modal.whatsapp")}</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="300 123 4567"
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.phone ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          <p className="text-[11px] text-slate-500 mt-1">{t("orderNow.modal.whatsappHint")}</p>
          {errors.phone && <p className="text-red-500 text-xs mt-0.5">{errors.phone}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">{t("orderNow.modal.details")}</label>
          <textarea
            name="details"
            rows={2}
            value={formData.details}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.details ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.details && <p className="text-red-500 text-xs mt-1">{errors.details}</p>}
        </div>

        {isAuthenticated && (
          <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={saveToProfile}
              onChange={(event) => setSaveToProfile(event.target.checked)}
              className="accent-[#9C7696]"
            />
            <span>{t("orderNow.modal.saveProfileCheckbox")}</span>
          </label>
        )}

        <div className="flex justify-end gap-3 mt-3 pt-3 border-t border-[#EAD9D5]/60">
          <button
            type="button"
            className="cursor-pointer px-4 py-2.5 bg-gray-100 text-slate-700 rounded-xl hover:bg-gray-200 text-sm font-medium transition"
            onClick={onClose}
            disabled={submitting}
          >
            {t("orderNow.modal.cancel")}
          </button>

          <button
            type="submit"
            className="cursor-pointer px-5 py-2.5 bg-[#9C7696] text-white rounded-xl hover:bg-[#87627f] disabled:opacity-60 text-sm font-semibold shadow-sm transition"
            disabled={submitting}
          >
            {submitting ? t("orderNow.modal.sending") : t("orderNow.modal.confirm")}
          </button>
        </div>
      </form>
    </ModalBase>
  );
};

export default OrderModal;
