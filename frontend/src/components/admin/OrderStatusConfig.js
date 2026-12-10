export const STATUS = {
  pending:   { label: "Pending",   color: "bg-[#FBEFEF] text-[#BF7E81]" },
  accepted:  { label: "Accepted",  color: "bg-[#E8F1FF] text-[#5B7DB1]" },
  preparing: { label: "Preparing", color: "bg-[#FFF7E6] text-[#C58B2E]" },
  delivering:{ label: "Delivering",color: "bg-[#E6F7FF] text-[#2C82A0]" },
  completed: { label: "Completed", color: "bg-[#E7D4E5] text-[#9C7696]" },
  canceled:  { label: "Canceled",  color: "bg-gray-200 text-gray-600" },
};

export const STATUS_OPTIONS = Object.keys(STATUS);