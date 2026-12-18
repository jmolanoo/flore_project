import { useTranslation } from "react-i18next";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import MenuCard from "../menu/MenuCard";
import useMenuData from "../../../hooks/store/useMenuData";

const Outstanding = () => {
  const { t } = useTranslation("common");
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    AutoScroll({ playOnInit: true }),
  ]);

  const { featuredItems } = useMenuData();

  return (
    <>
      <div className="flex flex-col items-center text-center mt-25 px-4">
        <h2 className="section-title mb-6">{t("outStanding.title")}</h2>
        <p className="description mb-12">{t("outStanding.description")}</p>
      </div>
      <div className="embla">
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container py-3">
            {featuredItems.map((item) => (
              <div className="embla__slide" key={item.id || item.title}>
                <MenuCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Outstanding;
