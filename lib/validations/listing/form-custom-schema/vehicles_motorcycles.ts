import { z } from "zod";
import {requiredChoiceField, optionalChoiceField, optionalNumberField} from "./field-template";

const isEmptyChoice = (val: unknown) =>
  val === undefined || val === null || String(val).trim() === "";

// Schema riêng cho phần attributes của vehicles_motorcycles
export const vehicleMotorcyclesCustomAttributesSchema = z
  .object({
    // Bắt buộc
    condition: requiredChoiceField("Vui lòng chọn tình trạng xe"),
    bike_company: requiredChoiceField("Vui lòng chọn hãng xe"),
    model: requiredChoiceField("Vui lòng chọn dòng xe"),
    bike_type: requiredChoiceField("Vui lòng chọn loại xe"),

    // Tùy chọn chung
    origin: optionalChoiceField(),
    model_year: optionalNumberField("Năm sản xuất", 1980, new Date().getFullYear() + 1),
    mileage: optionalNumberField("Số km đã đi", 0),
    warranty_policy: optionalChoiceField(),

    // Nhánh bike_type === "electric_bike"
    motor_power: optionalChoiceField(),
    battery_included: optionalChoiceField(),
    range_percharge: optionalChoiceField(),

    // Nhánh bike_type !== "electric_bike"
    engine_capacity: optionalChoiceField(),
  })
  .superRefine((data, ctx) => {
    if (data.bike_type === "electric_bike" && isEmptyChoice(data.battery_included)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["battery_included"],
        message: "Vui lòng chọn thông tin pin đi kèm cho xe điện",
      });
    }
  });