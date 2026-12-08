import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { getManufacturingYearOptions } from "./vehicle";
import {
  TRUCKS_COMPANY_OPTIONS,
  TRUCKS_PAYLOAD_OPTIONS,
  TRUCKS_FUEL_TYPE_OPTIONS,
  TRUCKS_ORIGIN_OPTIONS,
  TRUCKS_COLOR_OPTIONS,
} from "./vehicles_trucks";
import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";

export const vehicleTrucksUsedAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết Xe tải/Xe ben",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "button-group",
      required: true,
      watchTemplate: true, // 👈 Đánh dấu field này là "công tắc" đổi schema
      options: CONDITION_OPTIONS,
    },
    {
      name: "truck_company",
      label: "Hãng",
      type: "selectLookup",
      required: true,
      options: TRUCKS_COMPANY_OPTIONS,
    },
    {
      name: "payload", //Payload Capacity
      label: "Trọng tải",
      type: "selectLookup",
      required: true,
      options: TRUCKS_PAYLOAD_OPTIONS,
    },
    {
      name: "model_year",
      label: "Năm sản xuất",
      type: "selectLookup",
      required: true,
      options: getManufacturingYearOptions(1980),
    },
    {
      name: "fuel_type",
      label: "Nhiên liệu",
      type: "selectLookup",
      required: true,
      options: TRUCKS_FUEL_TYPE_OPTIONS,
    },
    {
      name: "origin",
      label: "Xuất xứ",
      type: "selectLookup",
      required: false,
      allowCustomInput: true,
      options: TRUCKS_ORIGIN_OPTIONS,
    },
    {
      name: "truck_color",
      label: "Màu sắc",
      type: "selectLookup",
      required: false,
      options: TRUCKS_COLOR_OPTIONS,
    },
    {
      name: "mileage",
      label: "Số Km đã đi",
      type: "number",
      required: false,
      unit: "km",
      min: 0,
    },
  ],
};
