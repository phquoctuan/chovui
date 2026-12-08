import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const TV_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Samsung", value: "samsung" },
  { label: "Sony", value: "sony" },
  { label: "LG", value: "lg" },
  { label: "Asanzo", value: "asanzo" },
  { label: "Panasonic", value: "panasonic" },
  { label: "TCL", value: "tcl" },
  { label: "Sharp", value: "sharp" },
  { label: "Toshiba", value: "toshiba" },
  { label: "Casper", value: "casper" },
  { label: "Khác", value: "other" },
];
export const TV_TYPE_OPTIONS: SelectOption[] = [
  { label: "LED", value: "led" },
  { label: "Smart/Internet", value: "smart_internet" },
  { label: "OLED/4K", value: "oled_4k" },
  { label: "Khác", value: "other" },
];
export const TV_SIZE_OPTIONS: SelectOption[] = [
  { label: "Dưới 32 inch", value: "lt_32_inch" },
  { label: "32 - 43 inch", value: "32_to_43_inch" },
  { label: "44 - 54 inch", value: "44_to_54_inch" },
  { label: "55 - 64 inch", value: "55_to_64_inch" },
  { label: "Trên 64 inch", value: "gt_64_inch" },
];
export const TV_RESOLUTION_OPTIONS: SelectOption[] = [
  { label: "Ultra HD 8K", value: "ultra_hd_8k" },
  { label: "Ultra HD 4K", value: "ultra_hd_4k" },
  { label: "Full HD", value: "full_hd" },
  { label: "HD", value: "hd" },
  { label: "Khác", value: "other" },
];

export const electronicsTvsAudioTvAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết Tivi",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "select",
      required: true,
      options: ELECTRONICS_CONDITION_OPTIONS,
    },
    {
      name: "tvsaudio_classify",
      label: "Thiết bị",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: TVSAUDIO_CLASSIFY_OPTIONS,
    },
    {
      name: "tv_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: TV_COMPANY_OPTIONS,
    },
    {
      name: "tv_type",
      label: "Loại Tivi",
      required: false,
      type: "select",
      options: TV_TYPE_OPTIONS,
    },
    {
      name: "tv_size",
      label: "Kích thước",
      type: "select",
      required: false,
      options: TV_SIZE_OPTIONS,
    },
    {
      name: "internet_access",
      label: "Kết nối internet",
      type: "button-group",
      required: false,
      options: [
        { label: "Có", value: "yes" },
        { label: "Không", value: "no" },
      ],
    },
    {
      name: "tv_resolution",
      label: "Độ phân giải",
      type: "select",
      required: false,
      options: TV_RESOLUTION_OPTIONS,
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
