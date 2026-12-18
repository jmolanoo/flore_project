import { useTranslation } from "react-i18next";
import Header from "../../components/common/Header";
import OrderNow from "../../components/store/delivery/OrderNow";
import FindUs from "../../components/store/common/FindUs";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

const Delivery = () => {
  const { t } = useTranslation("common");

  return (
    <>
      <Header
        imgSrc={deliveryImg}
        description={t("deliveryHeaderDescription.description")}
      />
      <SpawnAnimation>
        <OrderNow />
      </SpawnAnimation>
      <SpawnAnimation>
        <FindUs />
      </SpawnAnimation>
    </>
  );
};

export default Delivery;
