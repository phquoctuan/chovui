import { type CategoryTemplateConfig, type SelectOption } from "./template-map";
import { ELECTRONICS_CONDITION_OPTIONS, ELECTRONICS_ORIGIN_OPTIONS, ELECTRONICS_WARRANTY_OPTIONS, ELECTRONICS_STORAGE_OPTIONS} from "./electronics";

export const MOBILE_COMPANY_OPTIONS: SelectOption[] = [
  { label: "Amazfit", value: "amazfit" },
  { label: "Apple", value: "apple" },
  { label: "Fitbit", value: "fitbit" },
  { label: "Garmin", value: "garmin" },
  { label: "Google", value: "google" },
  { label: "Honor", value: "honor" },
  { label: "Huawei", value: "huawei" },
  { label: "Misfit", value: "misfit" },
  { label: "OnePlus", value: "oneplus" },
  { label: "Oppo", value: "oppo" },
  { label: "Realme", value: "realme" },
  { label: "Samsung", value: "samsung" },
  { label: "Sony", value: "sony" },
  { label: "Vivo", value: "vivo" },
  { label: "Xiaomi", value: "xiaomi" },
  { label: "ZTE", value: "zte" },
  { label: "Khác", value: "other" },
];

export const MOBILE_COLOR_OPTIONS: SelectOption[] = [
  { label: "Bạc", value: "silver" },
  { label: "Đen", value: "black" },
  { label: "Đen bóng - Jet black", value: "jet_black" },
  { label: "Đỏ", value: "red" },
  { label: "Hồng", value: "pink" },
  { label: "Trắng", value: "white" },
  { label: "Vàng", value: "yellow" },
  { label: "Vàng hồng", value: "rose_gold" },
  { label: "Xám", value: "gray" },
  { label: "Xanh dương", value: "blue" },
  { label: "Xanh lá", value: "green" },
  { label: "Tím", value: "purple" },
  { label: "Cam", value: "orange" },
  { label: "Màu khác", value: "other" },
];

export const electronicsMobileAttributesSchema: CategoryTemplateConfig = {
  title: "Thông tin chi tiết điện thoại",
  fields: [
    {
      name: "condition",
      label: "Tình trạng",
      type: "select",
      required: true,
      options: ELECTRONICS_CONDITION_OPTIONS,
    },
    {
      name: "mobile_company",
      label: "Hãng",
      type: "selectLookup",
      required: true,
      options: MOBILE_COMPANY_OPTIONS,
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
      name: "phone_color", // hoặc dùng "color" nếu muốn dùng chung cho nhiều loại thiết bị/sản phẩm
      label: "Màu sắc",
      type: "select",
      required: false,
      options: MOBILE_COLOR_OPTIONS,
    },
    {
      name: "storage",
      label: "Dung lượng",
      type: "select",
      required: false,
      options: ELECTRONICS_STORAGE_OPTIONS,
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
