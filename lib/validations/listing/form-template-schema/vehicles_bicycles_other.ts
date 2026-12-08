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


export const vehicleBicyclesOtherAttributesSchema: CategoryTemplateConfig = {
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
