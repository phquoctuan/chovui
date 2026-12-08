import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { CAMERA_CLASSIFY_OPTIONS } from "./electronics_cameras";

export const CAMCORDER_BRAND_OPTIONS: SelectOption[] = [
  { label: "Canon", value: "canon" },
  { label: "Sony", value: "sony" },
  { label: "Fly", value: "fly" },
  { label: "JJRC", value: "jjrc" },
  { label: "Bugs", value: "bugs" },
  { label: "DJI", value: "dji" },
  { label: "Gitup", value: "gitup" },
  { label: "Xiaomi", value: "xiaomi" },
  { label: "Ezviz", value: "ezviz" },
  { label: "Vava", value: "vava" },
  { label: "ThiEYE", value: "thieye" },
  { label: "Remax", value: "remax" },
  { label: "Qihoo", value: "qihoo" },
  { label: "Eken", value: "eken" },
  { label: "Transcend", value: "transcend" },
  { label: "SJCAM", value: "sjcam" },
  { label: "GoPro", value: "gopro" },
  { label: "VietMap", value: "vietmap" },
  { label: "Yoosee", value: "yoosee" },
  { label: "Insta360", value: "insta360" },
  { label: "Samsung", value: "samsung" },
  { label: "Panasonic", value: "panasonic" },
  { label: "Khác", value: "other" },
];

export const electronicsCamerasCamcorderAttributesSchema: CategoryTemplateConfig = {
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
      name: "camcorder_brand",
      label: "Hãng máy quay",
      type: "selectLookup",
      required: true,
      options: CAMCORDER_BRAND_OPTIONS,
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
