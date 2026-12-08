import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { COMPUTER_CLASSIFY_OPTIONS } from "./electronics_computer";

export const COMPUTER_PART_OPTIONS: SelectOption[] = [
  { label: "Bo mạch chủ - Mainboard", value: "mainboard" },
  { label: "Bộ vi xử lý - CPU", value: "cpu" },
  { label: "Card màn hình - VGA", value: "vga" },
  { label: "Nguồn máy tính - PSU", value: "psu" },
  { label: "Ổ cứng HDD", value: "hdd" },
  { label: "Ổ cứng SSD", value: "ssd" },
  { label: "RAM", value: "ram" },
  { label: "Tản nhiệt", value: "cooler" },
  { label: "Thùng máy - Case", value: "pc_case" },
  { label: "Khác", value: "other" },
];

export const electronicsComputerComputerAttributesSchema: CategoryTemplateConfig = {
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
      name: "computer_classify",
      label: "Loại linh kiện",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: COMPUTER_CLASSIFY_OPTIONS,
    },
    {
      name: "computer_part",
      label: "Thiết bị",
      type: "selectLookup",
      required: true,
      options: COMPUTER_PART_OPTIONS,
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
