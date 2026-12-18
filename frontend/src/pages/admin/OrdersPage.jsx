import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import OrderTable from "../../components/admin/OrderTable";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

export default function OrdersPage() {
  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Gestión de órdenes activas y completadas" />
      <SpawnAnimation>
        <OrderTable />
      </SpawnAnimation>
    </>
  );
}
