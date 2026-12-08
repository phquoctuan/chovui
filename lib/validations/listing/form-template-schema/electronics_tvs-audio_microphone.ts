import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { TVSAUDIO_CLASSIFY_OPTIONS } from "./electronics_tvs-audio";

export const MICROPHONE_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Shure", value: "shure" },
  { label: "DVon", value: "dvon" },
  { label: "Bose", value: "bose" },
  { label: "BBS", value: "bbs" },
  { label: "Sennheiser", value: "sennheiser" },
  { label: "AEPeL", value: "aepel" },
  { label: "Guinness", value: "guinness" },
  { label: "Khác", value: "other" },
];

export const electronicsTvsAudioMicrophoneAttributesSchema: CategoryTemplateConfig = {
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
      name: "microphone_company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      options: MICROPHONE_COMPANY_OPTIONS,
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
