import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";

export const ACCESSORY_CLASSIFY_OPTIONS: SelectOption[] = [
        { label: "Phụ kiện máy tính", value: "computer" },
        { label: "Phụ kiện điện thoại", value: "phone" },
        { label: "Khác", value: "other" },
];

export const electronicsAccessoriesAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết phụ kiện",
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
