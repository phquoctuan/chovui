import { z } from "zod";
import { baseListingSchema } from "@/lib/validations/listing/listing-base-schema";
import { requiredChoiceField, optionalChoiceField, optionalNumberField } from "./field-template";
const isEmptyChoice = (val: unknown) => val === undefined || val === null || String(val).trim() === "";

// Schema riêng cho phần attributes của vehicles_other
export const vehicleOtherCustomAttributesSchema = z
  .object({
    // Bắt buộc (khớp required={true} trong component)
    condition: requiredChoiceField("Vui lòng chọn tình trạng xe"),
    vehicle_type: requiredChoiceField("Vui lòng chọn loại xe"),

    // Thuộc tính cơ bản tùy chọn
    model_year: optionalNumberField("Năm sản xuất", 1980, new Date().getFullYear() + 1),
    origin: optionalChoiceField(),
    fuel_type: optionalChoiceField(),
    color: optionalChoiceField(),
    warranty_policy: optionalChoiceField(),

    // Hiển thị theo condition === "used"
    mileage: optionalNumberField("Số Km đã đi", 0),

    // Hiển thị theo vehicle_type === "specialized_vehicle"
    specialized_type: optionalChoiceField(),

    // Hiển thị theo vehicle_type === "passenger_bus"
    seats: optionalChoiceField(),

    // Hiển thị theo fuel_type === "electric"
    battery_included: optionalChoiceField(),
    charging_time: optionalChoiceField(),
  })
  .superRefine((data, ctx) => {
    if (data.vehicle_type === "specialized_vehicle" && isEmptyChoice(data.specialized_type)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["specialized_type"],
        message: "Vui lòng chọn loại xe chuyên dụng",
      });
    }
    if (data.vehicle_type === "passenger_bus" && isEmptyChoice(data.seats)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["seats"],
        message: "Vui lòng chọn số chỗ",
      });
    }
    if (data.fuel_type === "electric" && isEmptyChoice(data.battery_included)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["battery_included"],
        message: "Vui lòng chọn thông tin pin đi kèm cho xe điện",
      });
    }
  });

// Schema listing tổng thể cho vehicles_other
// export function getVehicleOtherListingSchema() {
//   return baseListingSchema.extend({
//     attributes: vehicleOtherCustomAttributesSchema,
//   });
// }
