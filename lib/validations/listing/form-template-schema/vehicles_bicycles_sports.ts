import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_ORIGIN_OPTIONS } from "./electronics";
import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";
import {
  BICYCLE_COMPANY_OPTIONS,
  BICYCLE_CLASSIFY_OPTIONS,
  BICYCLE_COLOR_OPTIONS,
  BICYCLE_SIZE_OPTIONS,
  BICYCLE_MATERIAL_OPTIONS,
  BICYCLE_WARRANTY_OPTIONS,
} from "./vehicles_bicycles";

export const SPORTS_TYPE_OPTIONS: SelectOption[] = [
  { label: "Xe đạp địa hình (MTB)", value: "mtb" },
  { label: "Xe đạp đua (Road Bike)", value: "road" },
  { label: "Xe đạp Touring", value: "touring" },
  { label: "Xe đạp đường phố (City Bike)", value: "city" },
  { label: "Xe đạp thể thao mini", value: "mini_sports" },
  { label: "Xe đạp gấp (Folding Bike)", value: "folding" },
  { label: "Xe đạp biểu diễn (BMX)", value: "bmx" },
  { label: "Xe đạp Fixed Gear", value: "fixed_gear" },
  { label: "Xe đạp Gravel", value: "gravel" },
  { label: "Khác", value: "other" },
];

export const vehicleBicyclesSportsAttributesSchema: CategoryTemplateConfig = {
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
      name: "company",
      label: "Hãng xe",
      type: "selectLookup",
      required: true,
      allowCustomInput: false,
      options: BICYCLE_COMPANY_OPTIONS,
    },
    {
      name: "classify",
      label: "Loại xe đạp",
      required: true,
      type: "select",
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: BICYCLE_CLASSIFY_OPTIONS,
    },
    {
      name: "sports_type",
      label: "Dòng xe đạp thể thao",
      type: "selectLookup",
      required: false,
      options: SPORTS_TYPE_OPTIONS,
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
      name: "color",
      label: "Màu sắc",
      type: "selectLookup",
      required: false,
      options: BICYCLE_COLOR_OPTIONS,
    },
    {
      name: "size",
      label: "Kích thước khung",
      type: "selectLookup",
      required: false,
      options: BICYCLE_SIZE_OPTIONS,
    },
    {
      name: "material",
      label: "Chất liệu khung",
      type: "selectLookup",
      required: false,
      options: BICYCLE_MATERIAL_OPTIONS,
    },
    {
      name: "warranty_policy",
      label: "Bảo hành",
      type: "select",
      required: false,
      options: BICYCLE_WARRANTY_OPTIONS,
    },
  ],
};
