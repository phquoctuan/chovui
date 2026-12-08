import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { CAMERA_CLASSIFY_OPTIONS } from "./electronics_cameras";

export const CAMERA_BRAND_OPTIONS: SelectOption[] = [
  { label: "Canon", value: "canon" },
  { label: "Fujifilm", value: "fujifilm" },
  { label: "Sony", value: "sony" },
  { label: "Nikon", value: "nikon" },
  { label: "Olympus", value: "olympus" },
  { label: "Lomography", value: "lomography" },
  { label: "Panasonic", value: "panasonic" },
  { label: "Ricoh", value: "ricoh" },
  { label: "Pentax", value: "pentax" },
  { label: "Leica", value: "leica" },
  { label: "Samsung", value: "samsung" },
  { label: "Kodak", value: "kodak" },
  { label: "CLUBLU", value: "clublu" },
  { label: "Insta360", value: "insta360" },
  { label: "Polaroid", value: "polaroid" },
  { label: "OM System", value: "om_system" },
  { label: "Casio", value: "casio" },
  { label: "Khác", value: "other" },
];

export const electronicsCamerasCameraAttributesSchema: CategoryTemplateConfig = {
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
      name: "camera_brand",
      label: "Hãng máy ảnh",
      type: "selectLookup",
      required: true,
      options: CAMERA_BRAND_OPTIONS,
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
