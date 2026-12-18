import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../context/AuthContext";
import { EMAIL_REGEX } from "../../../utils/validators";
import ModalBase from "../../common/ModalBase";

const LoginModal = ({ isOpen, onClose, openRegister }) => {
  const { t } = useTranslation("common");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: formErrors },
  } = useForm();

  const { login, loginErrors } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const onSubmit = handleSubmit(async (data) => {
    setSubmitting(true);
    const result = await login(data);
    setSubmitting(false);

    if (result.success) {
      reset();
      onClose();
      navigate(result.user?.role === "employee" ? "/dashboard" : "/");
    }
  });

  if (!isOpen) return null;

  return (
    <ModalBase
      onClose={onClose}
      maxWidthClass="max-w-md"
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      icon={
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 12c-4.418 0-8 2.239-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.761-3.582-5-8-5Z"
            clipRule="evenodd"
          />
        </svg>
      }
    >
      {loginErrors.length > 0 && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-center p-2.5 mb-4 rounded-xl text-sm">
          {loginErrors[0]}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            {t("auth.email")}
          </label>
          <input
            type="email"
            {...register("email", {
              required: t("auth.errors.emailRequired"),
              pattern: {
                value: EMAIL_REGEX,
                message: t("auth.errors.emailInvalid"),
              },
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
            {t("auth.password")}
          </label>
          <input
            type="password"
            {...register("password", {
              required: t("auth.errors.passwordRequired"),
              minLength: {
                value: 6,
                message: t("auth.errors.passwordMin"),
              },
            })}
            className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              formErrors.password ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {formErrors.password && (
            <p className="text-red-500 text-xs mt-1">{formErrors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="cursor-pointer mt-1 bg-[#9C7696] text-white rounded-xl py-2.5 font-semibold hover:bg-[#865d7f] disabled:opacity-60 shadow-sm transition"
        >
          {submitting ? t("auth.entering") : t("auth.enter")}
        </button>
      </form>

      <p className="text-sm text-gray-500 text-center mt-5 pt-4 border-t border-[#EAD9D5]/60">
        {t("auth.noAccount")}{" "}
        <button
          type="button"
          onClick={() => {
            onClose();
            openRegister();
          }}
          className="cursor-pointer text-[#9C7696] font-semibold hover:underline"
        >
          {t("auth.registerHere")}
        </button>
      </p>
    </ModalBase>
  );
};

export default LoginModal;
