export const ORDER_STATUS = {
  pending: { label: "Pendiente", color: "bg-[#FBEFEF] text-[#BF7E81]" },
  accepted: { label: "Aceptado", color: "bg-[#E8F1FF] text-[#5B7DB1]" },
  preparing: { label: "En preparación", color: "bg-[#FFF7E6] text-[#C58B2E]" },
  delivering: { label: "En camino", color: "bg-[#E6F7FF] text-[#2C82A0]" },
  completed: { label: "Completado", color: "bg-[#E7D4E5] text-[#9C7696]" },
  canceled: { label: "Cancelado", color: "bg-gray-200 text-gray-600" },
};

export const ORDER_STATUS_OPTIONS = Object.keys(ORDER_STATUS);
