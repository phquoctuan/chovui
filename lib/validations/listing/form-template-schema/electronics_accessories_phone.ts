import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { ACCESSORY_CLASSIFY_OPTIONS } from "./electronics_accessories";

export const PHONE_ACCESSORY_OPTIONS: SelectOption[] = [
  { label: "Cáp sạc", value: "charging_cable" },
  { label: "Cục sạc", value: "charger" },
  { label: "Dán màn hình", value: "screen_protector" },
  { label: "Giá đỡ", value: "stand_holder" },
  { label: "Ốp", value: "case" },
  { label: "Pin dự phòng", value: "power_bank" },
  { label: "Khác", value: "other" },
];
export const electronicsAccessoriesPhoneAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "select",
      required: true,
      options: ELECTRONICS_CONDITION_OPTIONS,
    },
    {
      name: "accessory_classify",
      label: "Loại phụ kiện",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: ACCESSORY_CLASSIFY_OPTIONS,
    },
    {
      name: "phone_accessory",
      label: "Thiết bị",
      type: "selectLookup",
      required: true,
      options: PHONE_ACCESSORY_OPTIONS,
    },
    {
      name: "origin",
      label: "Xuất xứ",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: ELECTRONICS_ORIGIN_OPTIONS,
    },
    {
      name: "warranty_policy",
      label: "Chính sách bảo hành",
      type: "select",
      required: false,
      options: ELECTRONICS_WARRANTY_OPTIONS,
    },
  ],
};
