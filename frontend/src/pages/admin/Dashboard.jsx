// src/pages/Dashboard.jsx
import { useTranslation } from 'react-i18next';
import Header from '../../components/store/common/Header';
import OrderStats from '../../components/admin/OrderStats';
import OrderTable from '../../components/admin/OrderTable';
import SpawnAnimation from '../../components/store/common/SpawnAnimation';
import deliveryImg from '../../assets/img/delivery/delivery.png';

export default function Dashboard() {
  const { t } = useTranslation('common');

  return (
    <>
      <div className='mt-5'></div>
      <Header
        imgSrc={deliveryImg}
        description="Admin Dashboard"
      />
      <SpawnAnimation><OrderStats /></SpawnAnimation>
      <SpawnAnimation><OrderTable /></SpawnAnimation>
    </>
  );
}