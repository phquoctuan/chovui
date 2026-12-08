import { z } from "zod";
import { realEstateCustomAttributesSchema } from "./real-estate";
import { vehicleCustomAttributesSchema } from "./vehicle";
import { baseListingSchema } from "@/lib/validations/listing/listing-base-schema";
import { vehicleMotorcyclesCustomAttributesSchema } from "./vehicles_motorcycles";
import { vehicleOtherCustomAttributesSchema } from "./vehicles_other";

// 3. Schema attributes mặc định khi không có template hoặc template không khớp (Object rỗng, không nhận field linh tinh)
//như z.record(z.string(), z.any())
const defaultAttributesSchema = z.object({});
// 2. Mapping giữa template/root category với schema tương ứng
export const ATTRIBUTES_CUSTOM_TEMPLATES: Record<string, z.ZodObject<any>> = {
  //  "default": defaultAttributesSchema,

  // "real-estate": realEstateCustomAttributesSchema,
  // "real-estate_buy-sell": realEstateCustomAttributesSchema,

  // "vehicles": vehicleCustomAttributesSchema,
  // "vehicles_cars": vehicleCustomAttributesSchema,
  vehicles_motorcycles: vehicleMotorcyclesCustomAttributesSchema,
  vehicles_other: vehicleOtherCustomAttributesSchema,
};
// 4. Hàm Factory trả về Custom Schema cho attribute
export function getAttributeCustomSchema(template: string | null | undefined) {
  // Nếu không truyền template, trả về schema với attributes rỗng
  if (!template) {
    return undefined;
  }
  return ATTRIBUTES_CUSTOM_TEMPLATES[template] ?? undefined;
}
// Trả về toàn bộ schema cho listing
export function getCustomCreateListingSchema(templateName: string | null | undefined) {
  const customAttributesSchema = getAttributeCustomSchema(templateName);
  if (!customAttributesSchema) {
    return undefined;
  }
  return baseListingSchema.extend({
    attributes: customAttributesSchema,
  });
}

export function hasCustomAttributesSchema(template: string | null | undefined): boolean {
  if (!template) {
    return false;
  }
  return ATTRIBUTES_CUSTOM_TEMPLATES[template] ? true : false;
}
