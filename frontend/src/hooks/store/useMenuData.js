import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { getDishesRequest } from "../../api/dishes.api";

let cachedDishes = null;

export const invalidateMenuCache = () => {
  cachedDishes = null;
};

const useMenuData = () => {
  const { t, i18n } = useTranslation("common");
  const lang = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0];

  const [dishes, setDishes] = useState(() => cachedDishes || []);
  const [loading, setLoading] = useState(() => !cachedDishes);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedDishes) return undefined;

    let isMounted = true;

    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await getDishesRequest();
        const loadedDishes = Array.isArray(res.data) ? res.data : [];
        cachedDishes = loadedDishes;
        if (isMounted) {
          setDishes(loadedDishes);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError(t("menuPage.loadError"));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();
    return () => {
      isMounted = false;
    };
  }, [t]);

  const { menuData, featuredItems, categories } = useMemo(() => {
    const localized = dishes.map((item) => ({
      ...item,
      id: item.slug || item._id,
      title: item[`title_${lang}`] || item.title_es,
      description: item[`description_${lang}`] || item.description_es,
      label: item[`label_${lang}`] || item.label_es,
    }));

    const grouped = localized.reduce((acc, item) => {
      const category = item.category || "Otros";
      if (!acc[category]) acc[category] = [];
      acc[category].push(item);
      return acc;
    }, {});

    const sections = Object.entries(grouped).map(([title, items]) => ({
      title,
      items,
    }));

    const featured = localized.filter(
      (item) => item.featured || (item.label && item.label.trim() !== "")
    );

    return {
      menuData: sections,
      featuredItems: featured,
      categories: Object.keys(grouped),
    };
  }, [dishes, lang]);

  return { menuData, featuredItems, categories, loading, error };
};

export default useMenuData;
