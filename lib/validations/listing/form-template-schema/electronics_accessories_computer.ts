import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { ACCESSORY_CLASSIFY_OPTIONS } from "./electronics_accessories";

export const COMPUTER_ACCESSORY_OPTIONS: SelectOption[] = [
  { label: "Bàn phím", value: "keyboard" },
  { label: "Cáp chuyền, cáp nối", value: "cables_adapters" },
  { label: "Chuột", value: "mouse" },
  { label: "Đế tản nhiệt", value: "cooling_pad" },
  { label: "Giá đỡ", value: "stand_holder" },
  { label: "Hub - Bộ chuyển đổi", value: "hub_adapter" },
  { label: "Lót chuột", value: "mouse_pad" },
  { label: "Màn hình", value: "monitor" },
  { label: "Túi chống sốc", value: "sleeve_bag" },
  { label: "Khác", value: "other" },
];

export const electronicsAccessoriesComputerAttributesSchema: CategoryTemplateConfig = {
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
      name: "computer_accessory",
      label: "Thiết bị",
      type: "selectLookup",
      required: true,
      options: COMPUTER_ACCESSORY_OPTIONS,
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
