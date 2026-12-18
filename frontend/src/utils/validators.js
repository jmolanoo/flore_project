export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

export const cleanDigits = (value = "") => String(value).replace(/[^\d]/g, "");

export const isValidEmail = (value = "") => EMAIL_REGEX.test(String(value).trim());

export const isValidWhatsApp = (value = "") => /^\d{10,15}$/.test(cleanDigits(value));

export const isValidAddress = (value = "") => {
  const trimmed = String(value).trim();
  return trimmed.length >= 6 && trimmed.length <= 160;
};

export const isStrongPassword = (value = "") => PASSWORD_REGEX.test(String(value));
