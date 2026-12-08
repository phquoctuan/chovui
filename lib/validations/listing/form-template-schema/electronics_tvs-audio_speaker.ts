import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const SPEAKER_COMPANY_OPTIONS: SelectOption[] = [
        { label: "Samsung", value: "samsung" },
        { label: "Sony", value: "sony" },
        { label: "Bose", value: "bose" },
        { label: "JBL", value: "jbl" },
        { label: "Pioneer", value: "pioneer" },
        { label: "Kenwood", value: "kenwood" },
        { label: "Soundmax", value: "soundmax" },
        { label: "Nanomax", value: "nanomax" },
        { label: "Paramax", value: "paramax" },
        { label: "Anker", value: "anker" },
        { label: "Crown", value: "crown" },
        { label: "Tannoy", value: "tannoy" },
        { label: "Yamaha", value: "yamaha" },
        { label: "Khác", value: "other" },
];
export const SPEAKER_TYPE_OPTIONS: SelectOption[] = [
        { label: "Loa Bluetooth", value: "bluetooth_speaker" },
        { label: "Loa Vi Tính", value: "pc_speaker" },
        { label: "Loa Thùng", value: "cabinet_speaker" },
        { label: "Loa Hi-Fi, Loa Thanh", value: "hifi_soundbar" },
        { label: "Loa Kéo", value: "portable_speaker" },
        { label: "Khác", value: "other" },
];
export const OUTPUT_POWER_OPTIONS: SelectOption[] = [
        { label: "Dưới 100W", value: "lt_100w" },
        { label: "101 - 300W", value: "101_to_300w" },
        { label: "301 - 600W", value: "301_to_600w" },
        { label: "601 - 1000W", value: "601_to_1000w" },
        { label: "Trên 1000W", value: "gt_1000w" },
];

export const electronicsTvsAudioSpeakerAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết Speaker",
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
      name: "speaker_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: SPEAKER_COMPANY_OPTIONS,
    },
    {
      name: "speaker_type",
      label: "Loại loa",
      required: false,
      type: "select",
      options: SPEAKER_TYPE_OPTIONS,
    },
    {
      name: "output_power",
      label: "Công suất",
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
