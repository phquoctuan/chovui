import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS } from "./electronics";
import { COMPUTER_CLASSIFY_OPTIONS } from "./electronics_computer";

export const PHONE_PART_OPTIONS: SelectOption[] = [
  { label: "Màn hình", value: "screen" },
  { label: "Main", value: "mainboard" },
  { label: "Loa", value: "speaker" },
  { label: "Camera", value: "camera" },
  { label: "Khác", value: "other" },
];

export const electronicsComputerPhoneAttributesSchema: CategoryTemplateConfig = {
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
      name: "phone_part",
      label: "Thiết bị",
      type: "selectLookup",
      required: true,
      options: PHONE_PART_OPTIONS,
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
