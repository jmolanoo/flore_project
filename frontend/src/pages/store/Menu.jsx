import MenuSection from "../../components/store/menu/MenuSection";
import SpawnAnimation from "../../components/store/common/SpawnAnimation";
import useMenuData from "../../hooks/store/useMenuData";

const Menu = () => {
  const { menuData } = useMenuData();

  return (
    <div>
      {menuData.map((section, index) => (
        <section key={index}>
          <SpawnAnimation>
            <MenuSection title={section.title} items={section.items} />
          </SpawnAnimation>
        </section>
      ))}
    </div>
  );
};

export default Menu;