import { useState } from 'react';
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../../context/cartContext';
import { useOrders } from '../../../context/OrderContext';

const OrderModal = ({ isOpen, onClose, clearCart }) => {
  const { t } = useTranslation('common');
  const { cartItems } = useCart();
  const { createOrder } = useOrders();

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    details: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.address || !formData.phone) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Por favor, completa todos los campos requeridos.'
      });
      return;
    }

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const payload = {
      customer: {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        description: formData.details
      },
      items: cartItems.map(item => ({
        dishId: item.id || item.dishId || item.title.toLowerCase().replace(/\s+/g, "_"),
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      total
    };

    const res = await createOrder(payload);

    if (!res.success) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: res.error
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: '¡Pedido Realizado!',
      text: 'Tu pedido ha sido registrado con éxito.'
    });

    clearCart();
    setFormData({ name: '', address: '', phone: '', details: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center h-screen bg-black/30">
      <div className="bg-white p-6 rounded-md shadow-lg w-full max-w-md">
        <h3 className="text-xl font-semibold text-[#9C7696] mb-4">{t('orderNow.modal.title')}</h3>

        <form className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium">Nombre</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Dirección</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Teléfono</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Detalles</label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
            />
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              onClick={onClose}
            >
              cancelar
            </button>

            <button
              type="button"
              className="px-4 py-2 bg-[#9C7696] text-white rounded-md hover:bg-[#87627f]"
              onClick={handleSubmit}
            >
              {t('orderNow.modal.confirm')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;

