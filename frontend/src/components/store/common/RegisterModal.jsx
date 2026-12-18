import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../context/AuthContext";
import {
  EMAIL_REGEX,
  PASSWORD_REGEX,
  isValidAddress,
  isValidWhatsApp,
} from "../../../utils/validators";
import ModalBase from "../../common/ModalBase";

const RegisterModal = ({ isOpen, onClose, onOpenLogin }) => {
  const { t } = useTranslation("common");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors: formErrors },
  } = useForm();

  const { signup, registerErrors } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const passwordValue = watch("password", "");

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const onSubmit = handleSubmit(async (data) => {
    setSubmitting(true);
    const result = await signup({
      username: data.username.trim(),
      email: data.email.trim(),
      password: data.password,
      phone: data.phone?.trim() || undefined,
      address: data.address?.trim() || undefined,
    });
    setSubmitting(false);

    if (result.success) {
      reset();
      onClose();
      navigate("/");
    }
  });

  if (!isOpen) return null;

  return (
    <ModalBase
      onClose={onClose}
      maxWidthClass="max-w-lg"
      title={t("auth.registerTitle")}
      subtitle={t("auth.registerSubtitle")}
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      }
    >
      {registerErrors.length > 0 && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-center p-2.5 mb-4 rounded-xl text-sm">
          {registerErrors[0]}
        </div>
      )}

      <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" noValidate>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.username")}
          </label>
          <input
            type="text"
            {...register("username", {
              required: t("auth.errors.usernameMin"),
              minLength: { value: 3, message: t("auth.errors.usernameMin") },
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.username ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {formErrors.username && (
            <p className="text-red-500 text-xs mt-1">{formErrors.username.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.email")}
          </label>
          <input
            type="email"
            {...register("email", {
              required: t("auth.errors.emailRequired"),
              pattern: { value: EMAIL_REGEX, message: t("auth.errors.emailInvalid") },
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.email ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {formErrors.email && (
            <p className="text-red-500 text-xs mt-1">{formErrors.email.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.whatsappOptional")}
          </label>
          <input
            type="tel"
            placeholder="300 123 4567"
            {...register("phone", {
              validate: (value) =>
                !value || isValidWhatsApp(value) || t("auth.errors.whatsappInvalid"),
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.phone ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          <p className="text-[11px] text-slate-500 mt-1">{t("auth.whatsappHint")}</p>
          {formErrors.phone && (
            <p className="text-red-500 text-xs mt-0.5">{formErrors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.addressOptional")}
          </label>
          <input
            type="text"
            placeholder="Calle / Carrera # ..."
            {...register("address", {
              validate: (value) =>
                !value || isValidAddress(value) || t("auth.errors.addressInvalid"),
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.address ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {formErrors.address && (
            <p className="text-red-500 text-xs mt-1">{formErrors.address.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.password")}
          </label>
          <input
            type="password"
            {...register("password", {
              required: t("auth.errors.passwordRequired"),
              pattern: { value: PASSWORD_REGEX, message: t("auth.errors.passwordStrong") },
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.password ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          <p className="text-[11px] text-slate-500 mt-1">{t("auth.passwordHint")}</p>
          {formErrors.password && (
            <p className="text-red-500 text-xs mt-0.5">{formErrors.password.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.confirmPassword")}
          </label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: t("auth.errors.confirmPasswordRequired"),
              validate: (value) =>
                value === passwordValue || t("auth.errors.passwordsMismatch"),
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.confirmPassword ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {formErrors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">{formErrors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="sm:col-span-2 cursor-pointer mt-1 bg-[#9C7696] text-white rounded-xl py-2.5 font-semibold hover:bg-[#865d7f] disabled:opacity-60 shadow-sm transition"
        >
          {submitting ? t("auth.registering") : t("auth.register")}
        </button>
      </form>

      <p className="text-sm text-gray-500 text-center mt-5 pt-4 border-t border-[#EAD9D5]/60">
        {t("auth.hasAccount")}{" "}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenLogin();
          }}
          className="cursor-pointer text-[#9C7696] font-semibold hover:underline"
        >
          {t("auth.loginHere")}
        </button>
      </p>
    </ModalBase>
  );
};

export default RegisterModal;
