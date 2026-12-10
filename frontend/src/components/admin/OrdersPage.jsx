// OrdersPage.jsx
import Header from '../store/common/Header';
import OrderTable from './OrderTable';
import SpawnAnimation from '../store/common/SpawnAnimation';
import deliveryImg from '../../assets/img/delivery/delivery.png';

export default function OrdersPage() {
  return (
    <>
      <div className='mt-5'></div>
      <Header imgSrc={deliveryImg} description="Gestión de órdenes activas y completadas" />
      <SpawnAnimation>
        <OrderTable />
      </SpawnAnimation>
    </>
  );
}
