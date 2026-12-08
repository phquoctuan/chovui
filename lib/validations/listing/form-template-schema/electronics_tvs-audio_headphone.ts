import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const HEADPHONE_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Sony", value: "sony" },
  { label: "JBL", value: "jbl" },
  { label: "Bose", value: "bose" },
  { label: "Samsung", value: "samsung" },
  { label: "Sennheiser", value: "sennheiser" },
  { label: "Apple", value: "apple" },
  { label: "Aukey", value: "aukey" },
  { label: "Anker", value: "anker" },
  { label: "Mozard", value: "mozard" },
  { label: "Razer", value: "razer" },
  { label: "Jabra", value: "jabra" },
  { label: "Beats", value: "beats" },
  { label: "Hoco", value: "hoco" },
  { label: "Logitech", value: "logitech" },
  { label: "Khác", value: "other" },
];

export const electronicsTvsAudioHeadphoneAttributesSchema: CategoryTemplateConfig = {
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
      name: "tvsaudio_classify",
      label: "Thiết bị",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: TVSAUDIO_CLASSIFY_OPTIONS,
    },
    {
      name: "headphone_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: HEADPHONE_COMPANY_OPTIONS,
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
