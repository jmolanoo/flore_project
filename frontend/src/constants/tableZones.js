export const TABLE_ZONE_OPTIONS = [
  { value: "vip", label: "Zona VIP" },
  { value: "terraza", label: "Terraza" },
  { value: "principal", label: "Zona Principal" },
];

export const TABLE_ZONE_LABELS = Object.fromEntries(
  TABLE_ZONE_OPTIONS.map((option) => [option.value, option.label])
);
