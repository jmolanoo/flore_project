import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { getMyOrdersRequest } from "../../api/orders.api";
import {
  cancelMyReservationRequest,
  getMyReservationsRequest,
} from "../../api/reservations.api";
import { extractApiError } from "../../api/client";
import { ORDER_STATUS } from "../../constants/orderStatus";
import { RESERVATION_STATUS } from "../../constants/reservationStatus";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useCartUI } from "../../context/CartUIContext";
import { formatCurrency } from "../../utils/format";
import { isValidAddress, isValidWhatsApp } from "../../utils/validators";

export default function AccountPage() {
  const { t, i18n } = useTranslation("common");
  const lang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];

  const { user, updateProfile } = useAuth();
  const { addToCart } = useCart();
  const { openCart } = useCartUI();

  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profileForm, setProfileForm] = useState({
    username: "",
    phone: "",
    address: "",
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileForm({
        username: user.username || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
  }, [user]);

  const loadAccountData = useCallback(async () => {
    try {
      setLoading(true);
      const [ordersRes, reservationsRes] = await Promise.all([
        getMyOrdersRequest(),
        getMyReservationsRequest(),
      ]);
      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      setReservations(Array.isArray(reservationsRes.data) ? reservationsRes.data : []);
    } catch {
      // Handled with empty states
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAccountData();
  }, [loadAccountData]);

  const handleRepeatOrder = (order) => {
    for (const item of order.items) {
      addToCart(
        {
          dishId: item.dishId,
          title: item.title,
          price: item.price,
          image: item.image || "",
        },
        item.quantity
      );
    }

    Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: "success",
      title: t("account.repeatedToast"),
      showConfirmButton: false,
      timer: 1600,
    });
    openCart();
  };

  const handleCancelReservation = async (reservationId) => {
    const confirmation = await Swal.fire({
      icon: "warning",
      title: t("account.cancelConfirmTitle"),
      text: t("account.cancelConfirmText"),
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: t("account.cancelReservation"),
      cancelButtonText: t("reserveTable.modal.cancel"),
    });

    if (!confirmation.isConfirmed) return;

    try {
      const res = await cancelMyReservationRequest(reservationId);
      setReservations((prev) =>
        prev.map((item) => (item._id === reservationId ? res.data : item))
      );
      Swal.fire({
        icon: "success",
        title: t("account.cancelSuccess"),
        confirmButtonColor: "#9C7696",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: extractApiError(error),
      });
    }
  };

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
    if (profileErrors[name]) {
      setProfileErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (profileForm.username.trim().length < 3) {
      nextErrors.username = t("auth.errors.usernameMin");
    }
    if (profileForm.phone.trim() && !isValidWhatsApp(profileForm.phone)) {
      nextErrors.phone = t("auth.errors.whatsappInvalid");
    }
    if (profileForm.address.trim() && !isValidAddress(profileForm.address)) {
      nextErrors.address = t("auth.errors.addressInvalid");
    }

    setProfileErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSavingProfile(true);
    const res = await updateProfile({
      username: profileForm.username.trim(),
      phone: profileForm.phone.trim(),
      address: profileForm.address.trim(),
    });
    setSavingProfile(false);

    if (res.success) {
      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: t("account.profileSaved"),
        showConfirmButton: false,
        timer: 2000,
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error,
        confirmButtonColor: "#9C7696",
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="rounded-3xl bg-[#FFF9F7] p-6 sm:p-8 shadow-sm mb-8 border border-[#EAD9D5]">
        <h1 className="section-title mb-2">{t("account.title")}</h1>
        <p className="text-gray-600">
          {t("account.welcome")}{" "}
          <span className="font-semibold text-[#9C7696]">{user?.username}</span> ({user?.email})
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === "orders"
              ? "bg-[#9C7696] text-white shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {t("account.ordersTab")} ({orders.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reservations")}
          className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === "reservations"
              ? "bg-[#9C7696] text-white shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {t("account.reservationsTab")} ({reservations.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === "profile"
              ? "bg-[#9C7696] text-white shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {t("account.profileTab")}
        </button>
      </div>

      {activeTab === "profile" ? (
        <div className="rounded-3xl border border-[#EAD9D5] bg-white p-6 sm:p-8 shadow-sm max-w-xl">
          <h2 className="text-xl font-bold text-[#9C7696] mb-1">
            {t("account.profileTitle")}
          </h2>
          <p className="text-sm text-gray-500 mb-6">{t("account.profileSubtitle")}</p>

          <form onSubmit={handleSaveProfile} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t("account.nameLabel")}
              </label>
              <input
                type="text"
                name="username"
                value={profileForm.username}
                onChange={handleProfileChange}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                  profileErrors.username ? "border-red-400 bg-red-50/40" : "border-gray-300"
                }`}
              />
              {profileErrors.username && (
                <p className="text-red-500 text-xs mt-1">{profileErrors.username}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t("account.whatsappLabel")}
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="300 123 4567"
                value={profileForm.phone}
                onChange={handleProfileChange}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                  profileErrors.phone ? "border-red-400 bg-red-50/40" : "border-gray-300"
                }`}
              />
              <p className="text-[11px] text-slate-500 mt-1">{t("account.whatsappHint")}</p>
              {profileErrors.phone && (
                <p className="text-red-500 text-xs mt-0.5">{profileErrors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t("account.addressLabel")}
              </label>
              <input
                type="text"
                name="address"
                placeholder="Calle / Carrera # ..."
                value={profileForm.address}
                onChange={handleProfileChange}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                  profileErrors.address ? "border-red-400 bg-red-50/40" : "border-gray-300"
                }`}
              />
              {profileErrors.address && (
                <p className="text-red-500 text-xs mt-1">{profileErrors.address}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="cursor-pointer rounded-xl bg-[#9C7696] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#865d7f] disabled:opacity-60 transition"
            >
              {savingProfile ? t("account.savingProfile") : t("account.saveProfile")}
            </button>
          </form>
        </div>
      ) : loading ? (
        <div className="py-16 flex justify-center text-[#9C7696]">
          <span className="loading loading-spinner loading-lg" />
        </div>
      ) : activeTab === "orders" ? (
        orders.length === 0 ? (
          <p className="text-gray-500 py-10">{t("account.noOrders")}</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const statusMeta = ORDER_STATUS[order.status] || {
                label: order.status,
                color: "bg-gray-100 text-gray-700",
              };

              return (
                <div
                  key={order._id}
                  className="rounded-2xl border border-[#EAD9D5] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="font-bold text-[#9C7696]">
                        {t("account.orderNumber")} {order.orderNumber || `#${order._id.slice(-6)}`}
                      </span>
                      <span className="ml-3 text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusMeta.color}`}>
                      {statusMeta.label}
                    </span>
                  </div>

                  <ul className="space-y-1 text-sm text-gray-700 mb-4">
                    {order.items.map((item, idx) => (
                      <li key={`${item.dishId}-${idx}`} className="flex justify-between">
                        <span>{item.title} × {item.quantity}</span>
                        <span>{formatCurrency(item.price * item.quantity, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                    <span className="font-bold text-slate-800">
                      {t("cart.total")}: {formatCurrency(order.total, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRepeatOrder(order)}
                      className="cursor-pointer rounded-lg bg-[#9C7696] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#865d7f]"
                    >
                      {t("account.repeatOrder")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : reservations.length === 0 ? (
        <p className="text-gray-500 py-10">{t("account.noReservations")}</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((reservation) => {
            const statusMeta = RESERVATION_STATUS[reservation.estado] || {
              label: reservation.estado,
              color: "bg-gray-100 text-gray-700",
            };
            const canCancel = reservation.estado !== "cancelada";

            return (
              <div
                key={reservation._id}
                className="rounded-2xl border border-[#EAD9D5] bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4"
              >
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#9C7696]">
                      {t("account.confirmationCode")}:{" "}
                      {reservation.confirmationCode || reservation._id.slice(-6)}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusMeta.color}`}>
                      {statusMeta.label}
                    </span>
                  </div>
                  <p className="text-gray-700">
                    {new Date(reservation.fecha).toLocaleDateString()} • {reservation.horaInicio} -{" "}
                    {reservation.horaFin}
                  </p>
                  <p className="text-gray-600">
                    {t("account.table")} #{reservation.mesa?.number ?? "-"} • {t("account.guests")}:{" "}
                    {reservation.guestCount ?? reservation.mesa?.capacity ?? "-"}
                  </p>
                </div>

                {canCancel && (
                  <button
                    type="button"
                    onClick={() => handleCancelReservation(reservation._id)}
                    className="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    {t("account.cancelReservation")}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
