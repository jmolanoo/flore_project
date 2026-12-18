import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import OrderStats from "../../components/admin/OrderStats";
import SalesAnalytics from "../../components/admin/SalesAnalytics";
import OrderTable from "../../components/admin/OrderTable";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

export default function DashboardPage() {
  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Admin Dashboard" />
      <SpawnAnimation>
        <OrderStats />
      </SpawnAnimation>
      <SpawnAnimation>
        <SalesAnalytics />
      </SpawnAnimation>
      <SpawnAnimation>
        <OrderTable />
      </SpawnAnimation>
    </>
  );
}
