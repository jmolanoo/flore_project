import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { getAvailableTablesRequest } from "../../../api/tables.api";
import { createReservationRequest } from "../../../api/reservations.api";
import { extractApiError } from "../../../api/client";
import { TABLE_ZONE_LABELS, TABLE_ZONE_OPTIONS } from "../../../constants/tableZones";
import { useAuth } from "../../../context/AuthContext";
import { isValidEmail, isValidWhatsApp } from "../../../utils/validators";
import ModalBase from "../../common/ModalBase";

const getTodayDateString = () => new Date().toISOString().split("T")[0];

const INITIAL_FORM = {
  cliente: "",
  phone: "",
  email: "",
  guestCount: 2,
  zona: "",
  mesa: "",
  fecha: getTodayDateString(),
  horaInicio: "10:00",
};

const ReserveTable = () => {
  const { t } = useTranslation("common");
  const { user } = useAuth();

  const [availableTables, setAvailableTables] = useState([]);
  const [checkingTables, setCheckingTables] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isModalOpen) {
      setErrors({});
      if (user) {
        setFormData((prev) => ({
          ...prev,
          cliente: prev.cliente || user.username || "",
          email: prev.email || user.email || "",
          phone: prev.phone || user.phone || "",
        }));
      }
    }
  }, [isModalOpen, user]);

  useEffect(() => {
    if (!isModalOpen || !formData.fecha || !formData.horaInicio) return undefined;

    let isMounted = true;
    const fetchAvailability = async () => {
      try {
        setCheckingTables(true);
        const params = {
          fecha: new Date(`${formData.fecha}T00:00:00.000Z`).toISOString(),
          horaInicio: formData.horaInicio,
          guestCount: Number(formData.guestCount) || 1,
        };
        if (formData.zona) params.zona = formData.zona;

        const res = await getAvailableTablesRequest(params);
        if (!isMounted) return;
        const tables = Array.isArray(res.data) ? res.data : [];
        setAvailableTables(tables);
        setFormData((prev) => ({
          ...prev,
          mesa: tables.some((table) => table._id === prev.mesa) ? prev.mesa : "",
        }));
      } catch {
        if (isMounted) setAvailableTables([]);
      } finally {
        if (isMounted) setCheckingTables(false);
      }
    };

    fetchAvailability();
    return () => {
      isMounted = false;
    };
  }, [isModalOpen, formData.fecha, formData.horaInicio, formData.guestCount, formData.zona]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.cliente.trim().length < 3) {
      nextErrors.cliente = t("reserveTable.modal.errors.nameMin");
    }
    if (!isValidWhatsApp(formData.phone)) {
      nextErrors.phone = t("reserveTable.modal.errors.whatsappRequired");
    }
    if (formData.email.trim() && !isValidEmail(formData.email)) {
      nextErrors.email = t("reserveTable.modal.errors.emailInvalid");
    }
    if (!formData.mesa) {
      nextErrors.mesa = t("reserveTable.modal.errors.tableRequired");
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleConfirm = async (event) => {
    event.preventDefault();
    if (!validate()) {
      Swal.fire({
        icon: "warning",
        title: t("reserveTable.modal.warningTitle"),
        text: t("reserveTable.modal.warningText"),
        confirmButtonColor: "#9C7696",
      });
      return;
    }

    const { cliente, phone, email, guestCount, mesa, fecha, horaInicio } = formData;

    try {
      setSubmitting(true);
      const res = await createReservationRequest({
        cliente: cliente.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        guestCount: Number(guestCount) || 2,
        mesa,
        fecha: new Date(`${fecha}T00:00:00.000Z`).toISOString(),
        horaInicio,
      });

      const code = res.data?.confirmationCode;
      Swal.fire({
        icon: "success",
        title: t("reserveTable.modal.successTitle"),
        text: code
          ? `${t("reserveTable.modal.successText")} (${t("reserveTable.modal.codeLabel")}: ${code})`
          : t("reserveTable.modal.successText"),
        confirmButtonColor: "#9C7696",
      });

      setFormData(INITIAL_FORM);
      setIsModalOpen(false);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: t("reserveTable.modal.errorTitle"),
        text: extractApiError(error, "Ocurrió un error inesperado"),
        confirmButtonColor: "#9C7696",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto text-center py-8 mt-25 px-4">
        <h1 className="section-title mb-6">{t("reserveTable.title")}</h1>
        <p className="description mb-8">{t("reserveTable.description")}</p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="btn px-6 py-3 bg-[#9C7696] border-[#9C7696] text-white font-bold hover-button-animation cursor-pointer"
        >
          {t("reserveTable.button")}
        </button>
      </div>

      {isModalOpen && (
        <ModalBase
          onClose={() => setIsModalOpen(false)}
          maxWidthClass="max-w-lg"
          title={t("reserveTable.button")}
          subtitle={t("reserveTable.modal.subtitle")}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          }
        >
          <form onSubmit={handleConfirm} className="flex flex-col gap-3.5" noValidate>
            <div className="rounded-2xl bg-[#FFF9F7] border border-[#EAD9D5]/80 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9C7696] mb-3">
                {t("reserveTable.modal.step1Title")}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-xs font-medium text-slate-700">
                    {t("reserveTable.modal.date")}
                  </label>
                  <input
                    type="date"
                    name="fecha"
                    min={getTodayDateString()}
                    value={formData.fecha}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-300 text-slate-800 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-xs font-medium text-slate-700">
                    {t("reserveTable.modal.time")}
                  </label>
                  <input
                    type="time"
                    name="horaInicio"
                    min="07:00"
                    max="20:30"
                    value={formData.horaInicio}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-300 text-slate-800 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-xs font-medium text-slate-700">
                    {t("reserveTable.modal.guests")}
                  </label>
                  <input
                    type="number"
                    name="guestCount"
                    min={1}
                    max={12}
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-300 text-slate-800 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-xs font-medium text-slate-700">
                    {t("reserveTable.modal.zone")}
                  </label>
                  <select
                    name="zona"
                    value={formData.zona}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-300 text-slate-800 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
                  >
                    <option value="">{t("reserveTable.modal.allZones")}</option>
                    {TABLE_ZONE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-[#9C7696] mt-1">
              {t("reserveTable.modal.step2Title")}
            </p>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-700">
                {t("reserveTable.modal.table")}
              </label>
              {checkingTables ? (
                <p className="text-xs text-[#9C7696] py-2">{t("reserveTable.modal.checkingAvailability")}</p>
              ) : availableTables.length === 0 ? (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  {t("reserveTable.modal.noTablesAvailable")}
                </p>
              ) : (
                <select
                  name="mesa"
                  value={formData.mesa}
                  onChange={handleChange}
                  className={`w-full bg-white border text-slate-800 px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                    errors.mesa ? "border-red-400 bg-red-50/40" : "border-gray-300"
                  }`}
                >
                  <option value="">{t("reserveTable.modal.selectTable")}</option>
                  {availableTables.map((table) => (
                    <option key={table._id} value={table._id}>
                      #{table.number} — {TABLE_ZONE_LABELS[table.zone] || table.zone} ({table.capacity} {t("reserveTable.modal.guests").toLowerCase()})
                    </option>
                  ))}
                </select>
              )}
              {errors.mesa && <p className="text-red-500 text-xs mt-1">{errors.mesa}</p>}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-700">
                {t("reserveTable.modal.clientName")}
              </label>
              <input
                type="text"
                name="cliente"
                value={formData.cliente}
                onChange={handleChange}
                placeholder={t("reserveTable.modal.clientPlaceholder")}
                className={`w-full border text-slate-800 px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                  errors.cliente ? "border-red-400 bg-red-50/40" : "border-gray-300"
                }`}
              />
              {errors.cliente && <p className="text-red-500 text-xs mt-1">{errors.cliente}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-sm font-medium text-slate-700">
                  {t("reserveTable.modal.whatsapp")}
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="300 123 4567"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full border text-slate-800 px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                    errors.phone ? "border-red-400 bg-red-50/40" : "border-gray-300"
                  }`}
                />
                <p className="text-[11px] text-slate-500 mt-1">{t("reserveTable.modal.whatsappHint")}</p>
                {errors.phone && <p className="text-red-500 text-xs mt-0.5">{errors.phone}</p>}
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-slate-700">
                  {t("reserveTable.modal.email")}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full border text-slate-800 px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                    errors.email ? "border-red-400 bg-red-50/40" : "border-gray-300"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-3 pt-3 border-t border-[#EAD9D5]/60">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="cursor-pointer px-4 py-2.5 bg-gray-100 text-slate-700 rounded-xl hover:bg-gray-200 text-sm font-medium transition"
                disabled={submitting}
              >
                {t("reserveTable.modal.cancel")}
              </button>
              <button
                type="submit"
                disabled={submitting || availableTables.length === 0}
                className="cursor-pointer px-5 py-2.5 bg-[#9C7696] text-white rounded-xl hover:bg-[#8a5c84] disabled:opacity-60 text-sm font-semibold shadow-sm transition"
              >
                {submitting ? t("reserveTable.modal.submitting") : t("reserveTable.modal.confirm")}
              </button>
            </div>
          </form>
        </ModalBase>
      )}
    </>
  );
};

export default ReserveTable;
