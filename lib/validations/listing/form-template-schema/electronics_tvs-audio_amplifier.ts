import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const AMPLIFIER_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Sansui", value: "sansui" },
  { label: "Pioneer", value: "pioneer" },
  { label: "Sony", value: "sony" },
  { label: "Denon", value: "denon" },
  { label: "Marantz", value: "marantz" },
  { label: "Jarguar", value: "jarguar" },
  { label: "Paramax", value: "paramax" },
  { label: "Ariang", value: "ariang" },
  { label: "Nanomax", value: "nanomax" },
  { label: "Khác", value: "other" },
];
export const OUTPUT_POWER_OPTIONS: SelectOption[] = [
  { label: "Dưới 100W", value: "lt_100w" },
  { label: "101 - 300W", value: "101_to_300w" },
  { label: "301 - 600W", value: "301_to_600w" },
  { label: "601 - 1000W", value: "601_to_1000w" },
  { label: "Trên 1000W", value: "gt_1000w" },
];

export const electronicsTvsAudioAmplifierAttributesSchema: CategoryTemplateConfig = {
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
      name: "amplifier_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: AMPLIFIER_COMPANY_OPTIONS,
    },
    {
      name: "output_power",
      label: "Công suất âm thanh",
      type: "select",
      required: false,
      options: OUTPUT_POWER_OPTIONS,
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
