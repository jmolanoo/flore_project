import { useTranslation } from "react-i18next";

const OurHistory = () => {
  const { t } = useTranslation("common");

  return (
    <div className="text-center mt-25 mx-auto max-w-5xl px-4">
      <h1 className="section-title mb-6">{t("ourHistory.title")}</h1>
      <div className="description">
        {t("ourHistory.description")
          .split("\n")
          .map((paragraph, index) => (
            <p key={index} className="mb-4">
              {paragraph}
            </p>
          ))}
      </div>
    </div>
  );
};

export default OurHistory;
