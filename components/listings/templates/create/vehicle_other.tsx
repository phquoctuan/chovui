import React, { useEffect, useMemo } from "react";
import { UseFormReturn, useWatch } from "react-hook-form";
import { XButtonGroupInput } from "@/components/xInput/XButtonGroupInput";
import { XSelectInput } from "@/components/xInput/XSelectInput";
import { XSelectLookupInput } from "@/components/xInput/XSelectLookupInput";
import { XNumberInput } from "@/components/xInput/XNumberInput";
import { type SelectOption } from "@/lib/validations/listing/form-template-schema/template-map";
import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";
import { BIKE_ORIGIN_OPTIONS } from "@/lib/validations/listing/form-template-schema/vehicles_motorcycles";
import { getManufacturingYearOptions } from "@/lib/validations/listing/form-template-schema/vehicle";

interface VehicleOtherAttributesProps {
  form: UseFormReturn<any>;
  templateName?: string;
}

export const VEHICLE_TYPE_OPTIONS: SelectOption[] = [
  { label: "Xe chuyên dụng", value: "specialized_vehicle" },
  { label: "Xe khách, xe buýt", value: "passenger_bus" },
  { label: "Khác", value: "other" },
];

export const FUEL_TYPE_OPTIONS: SelectOption[] = [
  { label: "Xăng", value: "petrol" },
  { label: "Dầu", value: "diesel" },
  { label: "Động cơ Hybrid", value: "hybrid" },
  { label: "Điện", value: "electric" },
];

export const COLOR_OPTIONS: SelectOption[] = [
  { label: "Đen", value: "black" },
  { label: "Trắng", value: "white" },
  { label: "Xanh dương", value: "blue" },
  { label: "Xanh lá", value: "green" },
  { label: "Nâu", value: "brown" },
  { label: "Xám", value: "gray" },
  { label: "Cam", value: "orange" },
  { label: "Hồng", value: "pink" },
  { label: "Tím", value: "purple" },
  { label: "Đỏ", value: "red" },
  { label: "Bạc", value: "silver" },
  { label: "Vàng", value: "yellow" },
  { label: "Phối hợp", value: "multicolor" },
];

export const SPECIALIZED_TYPE_OPTIONS: SelectOption[] = [
{ label: "Xe ba gác, xe lôi", value: "three_wheeler" },
  { label: "Xe bồn", value: "tank_truck" },
  { label: "Xe chở rác", value: "garbage_truck" },
  { label: "Xe công nông", value: "agricultural_vehicle" },
  { label: "Xe đầu kéo", value: "tractor_head" },
  { label: "Xe đông lạnh", value: "refrigerated_truck" },
  { label: "Xe hút chất thải", value: "vacuum_truck" },
  { label: "Xe lam", value: "auto_rickshaw" },
  { label: "Xe lu", value: "road_roller" },
  { label: "Xe máy cày", value: "tractor" },
  { label: "Xe nâng", value: "forklift" },
  { label: "Xe phun nước", value: "water_sprinkler_truck" },
  { label: "Xe xúc", value: "excavator" },
  { label: "Khác", value: "other" },
];

export const CHARGING_TIME_OPTIONS: SelectOption[] = [
  { label: "<1 tiếng", value: "lt_1_hour" },
  { label: "1-3 tiếng", value: "1_to_3_hours" },
  { label: "4-6 tiếng", value: "4_to_6_hours" },
  { label: ">6 tiếng", value: "gt_6_hours" },
];

export const WARRANTY_POLICY_OPTIONS: SelectOption[] = [
  { label: "1 tháng", value: "1_month" },
  { label: "2 tháng", value: "2_months" },
  { label: "3 tháng", value: "3_months" },
  { label: "4 tháng", value: "4_months" },
  { label: "5 tháng", value: "5_months" },
  { label: "6 tháng", value: "6_months" },
  { label: "7 - 11 tháng", value: "7_to_11_months" },
  { label: "1 năm", value: "1_year" },
  { label: "2 năm", value: "2_years" },
  { label: "3 năm", value: "3_years" },
  { label: ">3 năm", value: "gt_3_years" },
];

export const SEATS_OPTIONS: SelectOption[] = [
  { label: "7 chỗ", value: "7_seats" },
  { label: "9 chỗ", value: "9_seats" },
  { label: "10 chỗ", value: "10_seats" },
  { label: "16 chỗ", value: "16_seats" },
  { label: "29 chỗ", value: "29_seats" },
  { label: "36 chỗ", value: "36_seats" },
  { label: "45 chỗ", value: "45_seats" },
  { label: "Khác", value: "other" },
];

const BATTERY_INCLUDED_OPTIONS: SelectOption[] = [
  { label: "Không", value: "no" },
  { label: "Có", value: "yes" },
];

const BASE_KEYS = [
  "condition",
  "vehicle_type",
  "model_year",
  "origin",
  "fuel_type",
  "color",
  "warranty_policy",
] as const;

const USED_ONLY_KEYS = ["mileage"] as const;
const SPECIALIZED_VEHICLE_KEYS = ["specialized_type"] as const;
const PASSENGER_BUS_KEYS = ["seats"] as const;
const ELECTRIC_FUEL_KEYS = ["battery_included", "charging_time"] as const;

export function VehicleOtherAttributes({ form }: VehicleOtherAttributesProps) {
  const attributesErrors = form.formState.errors.attributes as Record<string, any> | undefined;

  // Theo dõi các field điều kiện
  const conditionValue = useWatch({ control: form.control, name: "attributes.condition" });
  const vehicleType = useWatch({ control: form.control, name: "attributes.vehicle_type" });
  const fuelType = useWatch({ control: form.control, name: "attributes.fuel_type" });
  const batteryIncludedValue = useWatch({ control: form.control, name: "attributes.battery_included" });

  const isUsed = conditionValue === "used";
  const isSpecializedVehicle = vehicleType === "specialized_vehicle";
  const isPassengerBus = vehicleType === "passenger_bus";
  const isElectricFuel = fuelType === "electric";

  const yearOptions = useMemo(() => getManufacturingYearOptions(1980), []);

  // Tự động dọn dẹp các key không thuộc điều kiện watch hiện tại
  useEffect(() => {
    const currentAttributes = (form.getValues("attributes") ?? {}) as Record<string, unknown>;

    const activeKeys: string[] = [
      ...BASE_KEYS,
      ...(isUsed ? USED_ONLY_KEYS : []),
      ...(isSpecializedVehicle ? SPECIALIZED_VEHICLE_KEYS : []),
      ...(isPassengerBus ? PASSENGER_BUS_KEYS : []),
      ...(isElectricFuel ? ELECTRIC_FUEL_KEYS : []),
    ];

    const allowedSet = new Set<string>(activeKeys);
    const nextAttributes: Record<string, unknown> = {};
    let hasStaleKeys = false;

    for (const key of activeKeys) {
      if (Object.prototype.hasOwnProperty.call(currentAttributes, key)) {
        nextAttributes[key] = currentAttributes[key];
      }
    }

    for (const existingKey of Object.keys(currentAttributes)) {
      if (!allowedSet.has(existingKey)) {
        hasStaleKeys = true;
      }
    }

    if (hasStaleKeys) {
      form.setValue("attributes", nextAttributes, {
        shouldDirty: true,
        shouldValidate: false,
      });
    }
  }, [isUsed, isSpecializedVehicle, isPassengerBus, isElectricFuel, form]);

  return (
    <div className="space-y-4">
      <h3 className="text-sm sm:text-base font-semibold mb-2">Thông tin chi tiết phương tiện khác:</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 1.a Tình trạng (condition) */}
        {/* col-span-full */}
        <div className="">
          <XButtonGroupInput
            key="condition"
            label="Tình trạng"
            required={true}
            options={CONDITION_OPTIONS}
            value={conditionValue}
            onChange={(val) => {
              form.setValue("attributes.condition", val, { shouldValidate: true });
            }}
            error={attributesErrors?.condition}
          />
        </div>

        {/* 1.b Loại xe (vehicle_type) */}
        <XSelectLookupInput
          key="vehicle_type"
          id="attributes.vehicle_type"
          name="attributes.vehicle_type"
          label="Loại xe"
          floatingLabel="Loại xe:"
          required={true}
          value={vehicleType}
          error={attributesErrors?.vehicle_type}
          setError={form.setError}
          listItems={VEHICLE_TYPE_OPTIONS}
          allowCustomInput={false}
          onValueChange={(val) => {
            form.setValue("attributes.vehicle_type", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.vehicle_type", "", { shouldValidate: true })}
        />

        {/* 3.i Loại xe chuyên dụng (specialized_type) - chỉ hiện khi vehicle_type === "specialized_vehicle" */}
        {isSpecializedVehicle && (
          <XSelectInput
            id="attributes.specialized_type"
            label="Loại xe chuyên dụng"
            floatingLabel="Loại xe chuyên dụng:"
            error={attributesErrors?.specialized_type}
            listItems={SPECIALIZED_TYPE_OPTIONS}
            onValueChange={(val) => {
              form.setValue("attributes.specialized_type", val, { shouldValidate: true });
            }}
            onClear={() => form.setValue("attributes.specialized_type", "", { shouldValidate: true })}
          />
        )}

        
        {/* 4.j Số chỗ (seats) - chỉ hiện khi vehicle_type === "passenger_bus" */}
        {isPassengerBus && (
          <XSelectInput
            id="attributes.seats"
            label="Số chỗ"
            floatingLabel="Số chỗ:"
            error={attributesErrors?.seats}
            listItems={SEATS_OPTIONS}
            onValueChange={(val) => {
              form.setValue("attributes.seats", val, { shouldValidate: true });
            }}
            onClear={() => form.setValue("attributes.seats", "", { shouldValidate: true })}
          />
        )}

        {/* 1.c Năm sản xuất (model_year) */}
        <XSelectLookupInput
          key="model_year"
          id="attributes.model_year"
          name="attributes.model_year"
          label="Năm sản xuất"
          floatingLabel="Năm sản xuất:"
          required={false}
          value={form.watch("attributes.model_year")}
          error={attributesErrors?.model_year}
          setError={form.setError}
          listItems={yearOptions}
          allowCustomInput={false}
          onValueChange={(val) => {
            form.setValue("attributes.model_year", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.model_year", "", { shouldValidate: true })}
        />

        {/* 1.d Xuất xứ (origin) */}
        <XSelectLookupInput
          key="origin"
          id="attributes.origin"
          name="attributes.origin"
          label="Xuất xứ"
          floatingLabel="Xuất xứ:"
          required={false}
          value={form.watch("attributes.origin")}
          error={attributesErrors?.origin}
          setError={form.setError}
          listItems={BIKE_ORIGIN_OPTIONS}
          allowCustomInput={false}
          onValueChange={(val) => {
            form.setValue("attributes.origin", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.origin", "", { shouldValidate: true })}
        />

        {/* 1.e Nhiên liệu (fuel_type) */}
        <XSelectInput
          id="attributes.fuel_type"
          label="Nhiên liệu"
          floatingLabel="Nhiên liệu:"
          error={attributesErrors?.fuel_type}
          listItems={FUEL_TYPE_OPTIONS}
          onValueChange={(val) => {
            form.setValue("attributes.fuel_type", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.fuel_type", "", { shouldValidate: true })}
        />
        {/* 5.k & 5.l - chỉ hiện khi fuel_type === "electric" */}
        {isElectricFuel && (
          <>
            <XButtonGroupInput
              key="battery_included"
              label="Đi kèm pin"
              required={false}
              options={BATTERY_INCLUDED_OPTIONS}
              value={batteryIncludedValue}
              onChange={(val) => {
                form.setValue("attributes.battery_included", val, { shouldValidate: true });
              }}
              error={attributesErrors?.battery_included}
            />

            <XSelectLookupInput
              key="charging_time"
              id="attributes.charging_time"
              name="attributes.charging_time"
              label="Thời gian sạc"
              floatingLabel="Thời gian sạc:"
              required={false}
              value={form.watch("attributes.charging_time")}
              error={attributesErrors?.charging_time}
              setError={form.setError}
              listItems={CHARGING_TIME_OPTIONS}
              allowCustomInput={false}
              onValueChange={(val) => {
                form.setValue("attributes.charging_time", val, { shouldValidate: true });
              }}
              onClear={() => form.setValue("attributes.charging_time", "", { shouldValidate: true })}
            />
          </>
        )}
        {/* 1.f Màu sắc (color) */}
        <XSelectInput
          id="attributes.color"
          label="Màu sắc"
          floatingLabel="Màu sắc:"
          error={attributesErrors?.color}
          listItems={COLOR_OPTIONS}
          onValueChange={(val) => {
            form.setValue("attributes.color", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.color", "", { shouldValidate: true })}
        />

        {/* 1.g Bảo hành (warranty_policy) */}
        <XSelectLookupInput
          key="warranty_policy"
          id="attributes.warranty_policy"
          name="attributes.warranty_policy"
          label="Bảo hành"
          floatingLabel="Bảo hành:"
          required={false}
          value={form.watch("attributes.warranty_policy")}
          error={attributesErrors?.warranty_policy}
          setError={form.setError}
          listItems={WARRANTY_POLICY_OPTIONS}
          allowCustomInput={false}
          onValueChange={(val) => {
            form.setValue("attributes.warranty_policy", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.warranty_policy", "", { shouldValidate: true })}
        />

        {/* 2.h Số Km đã đi (mileage) - chỉ hiện khi condition === "used" */}
        {isUsed && (
          <XNumberInput
            id="attributes.mileage"
            label="Số Km đã đi (km)"
            floatingLabel="Số Km đã đi (km):"
            required={false}
            allowNegative={false}
            error={attributesErrors?.mileage}
            onValueChange={(val) => {
              form.setValue("attributes.mileage", val === "" ? "" : Number(val), { shouldValidate: true });
            }}
            onClear={() => form.setValue("attributes.mileage", "", { shouldValidate: true })}
          />
        )}

      </div>
    </div>
  );
}