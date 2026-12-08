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

export const BICYCLE_POWER_OPTIONS: SelectOption[] = [
  { label: "< 250W", value: "lt_250_w" },
  { label: "250W - 350W", value: "250_to_350_w" },
  { label: "350W - 500W", value: "350_to_500_w" },
  { label: "500W - 800W", value: "500_to_800_w" },
  { label: "800W - 1000W", value: "800_to_1000_w" },
  { label: "> 1000W", value: "gt_1000_w" },
];
export const BATTERY_INCLUDED_OPTIONS: SelectOption[] = [
  { label: "Có", value: "yes" },
  { label: "Không", value: "no" },
];
export const RANGE_PERCHARGE_OPTIONS: SelectOption[] = [
  { label: "<30km", value: "lt_30_km" },
  { label: "30 - 49km", value: "30_to_49_km" },
  { label: "50 - 79km", value: "50_to_79_km" },
  { label: ">80km", value: "gt_80_km" },
];
export const CHARGING_TIME_OPTIONS: SelectOption[] = [
{ label: "< 1 giờ", value: "lt_1_hour" },
  { label: "1 - 2 giờ", value: "1_to_2_hours" },
  { label: "2 - 4 giờ", value: "2_to_4_hours" },
  { label: "4 - 6 giờ", value: "4_to_6_hours" },
  { label: "6 - 8 giờ", value: "6_to_8_hours" },
  { label: "8 - 10 giờ", value: "8_to_10_hours" },
  { label: "> 10 giờ", value: "gt_10_hours" },
];

export const vehicleBicyclesElectricAttributesSchema: CategoryTemplateConfig = {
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
      name: "power",
      label: "Động cơ (W)",
      type: "selectLookup",
      required: false,
      options: BICYCLE_POWER_OPTIONS,
    },
    {
      name: "battery_included",
      label: "Đi kèm pin",
      type: "button-group",
      required: false,
      options: BATTERY_INCLUDED_OPTIONS,
    },
        {
      name: "range_percharge",
      label: "Quãng đường/lần sạc",
      type: "selectLookup",
      required: false,
      options: RANGE_PERCHARGE_OPTIONS,
    },
            {
      name: "charging_time",
      label: "Thời gian sạc",
      type: "selectLookup",
      required: false,
      options: CHARGING_TIME_OPTIONS,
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
