import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_ORIGIN_OPTIONS } from "./electronics";
import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";

export const PART_TYPE_OPTIONS: SelectOption[] = [
  { label: "Phụ tùng xe máy", value: "motorcycle" },
  { label: "Phụ tùng ô tô", value: "car" },
  { label: "Phụ tùng xe đạp", value: "bicycle" },
  { label: "Phụ tùng xe điện", value: "electric_vehicle" },
  { label: "Phụ tùng xe tải/xe ben", value: "truck" },
  { label: "Phụ tùng khác", value: "other" },
];

export const vehicleAccessoryAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "button-group",
      required: true,
      options: CONDITION_OPTIONS,
    },
    {
      name: "part_type",
      label: "Loại phụ tùng",
      required: true,
      type: "select",
      watchTemplate: false,
      options: PART_TYPE_OPTIONS,
    },

    {
      name: "origin",
      label: "Xuất xứ",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: ELECTRONICS_ORIGIN_OPTIONS,
    },
  ],
};
