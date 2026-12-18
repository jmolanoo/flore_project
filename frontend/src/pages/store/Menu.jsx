import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import MenuSection from "../../components/store/menu/MenuSection";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import useMenuData from "../../hooks/store/useMenuData";

const Menu = () => {
  const { t } = useTranslation("common");
  const { menuData, categories, loading, error } = useMenuData();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    return menuData
      .filter((section) => selectedCategory === "all" || section.title === selectedCategory)
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            !query ||
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [menuData, search, selectedCategory]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-[#9C7696]">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  return (
    <div className="pb-12">
      <div className="max-w-5xl mx-auto px-4 pt-10">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("menuPage.searchPlaceholder")}
            className="w-full md:w-80 rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#9C7696] text-white"
                  : "bg-purple-50 text-gray-700 hover:bg-purple-100"
              }`}
            >
              {t("menuPage.allCategories")}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  selectedCategory === cat
                    ? "bg-[#9C7696] text-white"
                    : "bg-purple-50 text-gray-700 hover:bg-purple-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <div className="text-center py-20 px-4">
          <p className="text-gray-600 mb-4">{t("menuPage.emptySearch")}</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="cursor-pointer rounded-lg bg-[#9C7696] px-4 py-2 text-sm font-medium text-white hover:bg-[#865d7f]"
          >
            {t("menuPage.clearFilters")}
          </button>
        </div>
      ) : (
        filteredSections.map((section) => (
          <section key={section.title}>
            <SpawnAnimation>
              <MenuSection title={section.title} items={section.items} />
            </SpawnAnimation>
          </section>
        ))
      )}
    </div>
  );
};

export default Menu;
