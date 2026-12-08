import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { CAMERA_CLASSIFY_OPTIONS } from "./electronics_cameras";

export const LEN_BRAND_OPTIONS: SelectOption[] = [
  { label: "Panasonic", value: "panasonic" },
  { label: "Tamron", value: "tamron" },
  { label: "Samyang", value: "samyang" },
  { label: "Olympus", value: "olympus" },
  { label: "Fujifilm", value: "fujifilm" },
  { label: "Nikon", value: "nikon" },
  { label: "Sony", value: "sony" },
  { label: "Canon", value: "canon" },
  { label: "Sigma", value: "sigma" },
  { label: "Leica", value: "leica" },
  { label: "Pentax", value: "pentax" },
  { label: "Khác", value: "other" },
];

export const electronicsCamerasLensAttributesSchema: CategoryTemplateConfig = {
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
      name: "len_brand",
      label: "Hãng ống kính",
      type: "selectLookup",
      required: true,
      options: LEN_BRAND_OPTIONS,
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
