import { type CategoryTemplateConfig, type SelectOption } from "./template-map";

export const ELECTRONICS_CONDITION_OPTIONS: SelectOption[] = [
  { label: "Mới", value: "new" },
  { label: "Đã sử dụng(chưa sửa chữa)", value: "used" },
  { label: "Đã sử dụng(qua sửa chữa)", value: "refurbished" },
];
export const ELECTRONICS_ORIGIN_OPTIONS: SelectOption[] = [
  { label: "Việt Nam", value: "vn" },
  { label: "Ấn Độ", value: "in" },
  { label: "Hàn Quốc", value: "kr" },
  { label: "Thái Lan", value: "th" },
  { label: "Nhật Bản", value: "jp" },
  { label: "Trung Quốc", value: "cn" },
  { label: "Mỹ", value: "us" },
  { label: "Đức", value: "de" },
  { label: "Đài Loan", value: "tw" },
  { label: "Nước khác", value: "other" },
];

export const ELECTRONICS_WARRANTY_OPTIONS: SelectOption[] = [
  { label: "Hết bảo hành", value: "expired" },
  { label: "1 tháng", value: "1_month" },
  { label: "2 tháng", value: "2_months" },
  { label: "3 tháng", value: "3_months" },
  { label: "4-6 tháng", value: "4_to_6_months" },
  { label: "7-12 tháng", value: "7_to_12_months" },
  { label: ">12 tháng", value: "gt_12_months" },
  { label: "Còn bảo hành", value: "active" },
];

export const ELECTRONICS_STORAGE_OPTIONS: SelectOption[] = [
  { label: "< 8 GB", value: "lt_8gb" },
  { label: "8 GB", value: "8gb" },
  { label: "16 GB", value: "16gb" },
  { label: "32 GB", value: "32gb" },
  { label: "64 GB", value: "64gb" },
  { label: "128 GB", value: "128gb" },
  { label: "256 GB", value: "256gb" },
  { label: "512 GB", value: "512gb" },
  { label: "1 TB", value: "1tb" },
  { label: "2 TB", value: "2tb" },
  { label: "> 2 TB", value: "gt_2tb" },
];

export const HDD_TYPE_OPTIONS: SelectOption[] = [
  { label: "HDD", value: "hdd" },
  { label: "SSD", value: "ssd" },
];

export const GRAPHIC_CARD_OPTIONS: SelectOption[] = [
  { label: "Onboard", value: "onboard" },
  { label: "AMD", value: "amd" },
  { label: "NVIDIA", value: "nvidia" },
  { label: "Khác", value: "other" },
];

export const ELECTRONICS_HDD_OPTIONS: SelectOption[] = [
  { label: "< 128 GB", value: "lt_128gb" },
  { label: "128 GB", value: "128gb" },
  { label: "250 GB", value: "250gb" },
  { label: "256 GB", value: "256gb" },
  { label: "320 GB", value: "320gb" },
  { label: "480 GB", value: "480gb" },
  { label: "500 GB", value: "500gb" },
  { label: "512 GB", value: "512gb" },
  { label: "640 GB", value: "640gb" },
  { label: "700 GB", value: "700gb" },
  { label: "750 GB", value: "750gb" },
  { label: "1 TB", value: "1tb" },
  { label: "2 TB", value: "2tb" },
  { label: "3 TB", value: "3tb" },
  { label: "6 TB", value: "6tb" },
  { label: "Khác", value: "other" },
];