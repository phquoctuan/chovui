import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";

export const CAMERA_CLASSIFY_OPTIONS: SelectOption[] = [
  { label: "Máy ảnh", value: "camera" },
  { label: "Máy Quay", value: "camcorder" },
  { label: "Ống kính", value: "lens" },
  { label: "Khác", value: "other" },
];

export const electronicsCamerasAttributesSchema: CategoryTemplateConfig = {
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
      name: "camera_classify",
      label: "Thiết bị",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      //   defaultValue: "housing",
      options: CAMERA_CLASSIFY_OPTIONS,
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
