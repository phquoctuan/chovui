import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const KARAOKE_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Yamaha", value: "yamaha" },
  { label: "Ariang", value: "ariang" },
  { label: "Maingo", value: "maingo" },
  { label: "Bose", value: "bose" },
  { label: "Boston", value: "boston" },
  { label: "Jarguar", value: "jarguar" },
  { label: "Khác", value: "other" },
];
export const KARAOKE_POWER_OPTIONS: SelectOption[] = [
  { label: "Dưới 500W", value: "lt_500w" },
  { label: "501 - 900W", value: "501_to_900w" },
  { label: "901 - 1200W", value: "901_to_1200w" },
  { label: "1201 - 1500W", value: "1201_to_1500w" },
  { label: "Trên 1500W", value: "gt_1500w" },
];

export const electronicsTvsAudioKaraokeAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết Amp",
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
      name: "karaoke_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: KARAOKE_COMPANY_OPTIONS,
    },
    {
      name: "karaoke_power",
      label: "Công suất",
      type: "select",
      required: false,
      options: KARAOKE_POWER_OPTIONS,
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
