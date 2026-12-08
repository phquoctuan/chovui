import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";

export const COMPUTER_CLASSIFY_OPTIONS: SelectOption[] = [
  { label: "Linh kiện máy tính", value: "computer" },
  { label: "Linh kiện điện thoại", value: "phone" },
  { label: "Khác", value: "other" },
];

export const electronicsComputerAttributesSchema: CategoryTemplateConfig = {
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
      name: "computer_classify",
      label: "Loại linh kiện",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: COMPUTER_CLASSIFY_OPTIONS,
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
