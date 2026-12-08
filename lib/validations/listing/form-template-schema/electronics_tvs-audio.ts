import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";

export const TVSAUDIO_CLASSIFY_OPTIONS: SelectOption[] = [
  { label: "Tivi", value: "tv" },
  { label: "Loa", value: "speaker" },
  { label: "Amply", value: "amplifier" },
  { label: "Tai nghe", value: "headphone" },
  { label: "Micro", value: "microphone" },
  { label: "Karaoke", value: "karaoke" },
  { label: "Khác", value: "other" },
];

export const TVSAUDIO_COMPANY_OPTIONS: SelectOption[] = [
  { label: "AEPeL", value: "aepel" },
  { label: "Anker", value: "anker" },
  { label: "Apple", value: "apple" },
  { label: "Ariang", value: "ariang" },
  { label: "Arirang", value: "arirang" },
  { label: "Asanzo", value: "asanzo" },
  { label: "Aukey", value: "aukey" },
  { label: "BBS", value: "bbs" },
  { label: "Beats", value: "beats" },
  { label: "Bose", value: "bose" },
  { label: "Boston", value: "boston" },
  { label: "Casper", value: "casper" },
  { label: "Crown", value: "crown" },
  { label: "Denon", value: "denon" },
  { label: "DVon", value: "dvon" },
  { label: "Guinness", value: "guinness" },
  { label: "Hoco", value: "hoco" },
  { label: "Jabra", value: "jabra" },
  { label: "Jarguar", value: "jarguar" },
  { label: "JBL", value: "jbl" },
  { label: "Kenwood", value: "kenwood" },
  { label: "LG", value: "lg" },
  { label: "Logitech", value: "logitech" },
  { label: "Maingo", value: "maingo" },
  { label: "Marantz", value: "marantz" },
  { label: "Mozard", value: "mozard" },
  { label: "Nanomax", value: "nanomax" },
  { label: "Panasonic", value: "panasonic" },
  { label: "Paramax", value: "paramax" },
  { label: "Pioneer", value: "pioneer" },
  { label: "Razer", value: "razer" },
  { label: "Samsung", value: "samsung" },
  { label: "Sansui", value: "sansui" },
  { label: "Sennheiser", value: "sennheiser" },
  { label: "Sharp", value: "sharp" },
  { label: "Shure", value: "shure" },
  { label: "Sony", value: "sony" },
  { label: "Soundmax", value: "soundmax" },
  { label: "Tannoy", value: "tannoy" },
  { label: "TCL", value: "tcl" },
  { label: "Toshiba", value: "toshiba" },
  { label: "Yamaha", value: "yamaha" },
  { label: "Khác", value: "other" },
];

export const electronicsTvsAudioAttributesSchema: CategoryTemplateConfig = {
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
      name: "company",
      label: "Hãng",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: TVSAUDIO_COMPANY_OPTIONS,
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


