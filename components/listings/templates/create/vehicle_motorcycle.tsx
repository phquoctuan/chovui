import React, { useEffect, useMemo } from "react";
import { UseFormReturn, useWatch } from "react-hook-form";
import { XSelectInput } from "@/components/xInput/XSelectInput";
import { XNumberInput } from "@/components/xInput/XNumberInput";
import { XButtonGroupInput } from "@/components/xInput/XButtonGroupInput";
import { XSelectLookupInput } from "@/components/xInput/XSelectLookupInput";
// Nếu bạn có component XSelectLookupInput riêng thì import thay cho XSelectInput ở các field selectLookup
import {
  MOTO_COMPANY_OPTIONS,
  MOTO_MODELS_BY_BRAND,
  BIKE_ORIGIN_OPTIONS,
  BIKE_TYPE_OPTIONS,
  BIKE_ENGINE_CAPACITY_OPTIONS,
  BIKE_MOTOR_POWER_OPTIONS,
  BIKE_RANGE_PERCHARGE_OPTIONS,
  WARRANTY_POLICY_OPTIONS,
  BATTERY_INCLUDED_OPTIONS,
} from "@/lib/validations/listing/form-template-schema/vehicles_motorcycles";
import { getManufacturingYearOptions } from "@/lib/validations/listing/form-template-schema/vehicle";
import { CONDITION_OPTIONS } from "@/lib/validations/listing/common-declare";

interface VehicleMotorcyclesAttributesProps {
  form: UseFormReturn<any>;
  templateName?: string;
}

const BASE_KEYS = [
  "condition",
  "bike_company",
  "model",
  "origin",
  "model_year",
  "bike_type",
  "mileage",
  "warranty_policy",
] as const;

const ELECTRIC_ONLY_KEYS = ["motor_power", "battery_included", "range_percharge"] as const;
const ICE_ONLY_KEYS = ["engine_capacity"] as const;



export function VehicleMotorcyclesAttributes({ form }: VehicleMotorcyclesAttributesProps) {
  const attributesErrors = form.formState.errors.attributes as Record<string, any> | undefined;

  // Watch 2 field điều khiển chính
  const bikeCompany = useWatch({ control: form.control, name: "attributes.bike_company" }) as string | undefined;
  const bikeType = useWatch({ control: form.control, name: "attributes.bike_type" }) as string | undefined;
  const conditionValue = useWatch({ control: form.control, name: "attributes.condition" });
  const batteryIncludedValue = useWatch({ control: form.control, name: "attributes.battery_included" });

  const isElectric = bikeType === "electric_bike";

  // Danh sách năm sản xuất
  const yearOptions = useMemo(() => getManufacturingYearOptions(1980), []);

  // Danh sách dòng xe động theo hãng xe
  const modelOptions = useMemo(() => {
    if (!bikeCompany) return [];
    const rawModels = MOTO_MODELS_BY_BRAND[bikeCompany] || [];
    const hasOther = rawModels.some((opt) => opt.value === "other");
    return hasOther ? rawModels : [...rawModels, { label: "Dòng khác", value: "other" }];
  }, [bikeCompany]);

  // 1. Reset `model` nếu đổi hãng xe mà dòng xe cũ không thuộc hãng mới
  useEffect(() => {
    const currentModel = form.getValues("attributes.model");
    if (!bikeCompany) {
      if (currentModel) {
        form.setValue("attributes.model", "", { shouldValidate: false });
      }
      return;
    }

    if (currentModel && !modelOptions.some((opt) => opt.value === currentModel)) {
      form.setValue("attributes.model", "", { shouldValidate: false });
    }
  }, [bikeCompany, modelOptions, form]);

  // 2. Dọn dẹp các key không thuộc nhánh hiện tại (khi mới vào template hoặc khi đổi bike_type)
  useEffect(() => {
    const currentAttributes = (form.getValues("attributes") ?? {}) as Record<string, unknown>;
    const activeKeys: string[] = [...BASE_KEYS, ...(isElectric ? ELECTRIC_ONLY_KEYS : ICE_ONLY_KEYS)];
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
  }, [isElectric, form]);

  return (
    <div className="space-y-4">
      <h3 className="text-sm sm:text-base font-semibold mb-2">Thông tin chi tiết xe máy:</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* 1. Tình trạng (condition - button-group - Bắt buộc) */}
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
        {/* 2. Hãng xe (bike_company - Bắt buộc) */}
        <XSelectLookupInput
          key="bike_company"
          id="attributes.bike_company"
          name="attributes.bike_company"
          label="Hãng xe"
          floatingLabel="Hãng xe:"
          required={true}
          value={bikeCompany}
          error={attributesErrors?.bike_company}
          setError={form.setError}
          listItems={MOTO_COMPANY_OPTIONS}
          allowCustomInput={false}
          onValueChange={(val) => {
            form.setValue("attributes.bike_company", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.bike_company", "", { shouldValidate: true })}
        />
        {/* 3. Dòng xe (model - options phụ thuộc bike_company - Bắt buộc) */}
        {bikeCompany && (
          <XSelectLookupInput
            key="model"
            id="attributes.model"
            name="attributes.model"
            label="Dòng xe"
            floatingLabel="Dòng xe:"
            required={true}
            value={form.watch("attributes.model")} // <-- Sửa lại lấy giá trị của model (hoặc biến state model của bạn)
            error={attributesErrors?.model}
            setError={form.setError}
            listItems={modelOptions}
            allowCustomInput={false}
            onValueChange={(val) => {
              form.setValue("attributes.model", val, { shouldValidate: true });
            }}
            onClear={() => form.setValue("attributes.model", "", { shouldValidate: true })}
          />
        )}
        {/* 4. Xuất xứ (origin) */}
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
        {/* 5. Năm sản xuất (model_year) */}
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
        {/* 6. Loại xe (bike_type - Bắt buộc) */}
        <XSelectInput
          id="attributes.bike_type"
          label="Loại xe"
          floatingLabel="Loại xe:"
          required={true}
          error={attributesErrors?.bike_type}
          listItems={BIKE_TYPE_OPTIONS}
          onValueChange={(val) => {
            form.setValue("attributes.bike_type", val, { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.bike_type", "", { shouldValidate: true })}
        />

        {/* 7. Số Km đã đi (mileage - Bắt buộc, chung cho cả 2 nhánh) */}
        <XNumberInput
          id="attributes.mileage"
          label="Số Km đã đi (km)"
          floatingLabel="Số Km đã đi (km):"
          required={false}
          allowNegative={false}
          // placeholder="Ví dụ: 15000"
          error={attributesErrors?.mileage}
          onValueChange={(val) => {
            form.setValue("attributes.mileage", val === "" ? "" : Number(val), { shouldValidate: true });
          }}
          onClear={() => form.setValue("attributes.mileage", "", { shouldValidate: true })}
        />

        {/* 8. Các trường rẽ nhánh theo bike_type */}
        {isElectric ? (
          <>
            <XSelectLookupInput
              key="motor_power"
              id="attributes.motor_power"
              name="attributes.motor_power"
              label="Động cơ (W)"
              floatingLabel="Động cơ (W):"
              required={false}
              value={form.watch("attributes.motor_power")}
              error={attributesErrors?.motor_power}
              setError={form.setError}
              listItems={BIKE_MOTOR_POWER_OPTIONS}
              allowCustomInput={false}
              onValueChange={(val) => {
                form.setValue("attributes.motor_power", val, { shouldValidate: true });
              }}
              onClear={() => form.setValue("attributes.motor_power", "", { shouldValidate: true })}
            />
            {/* Quãng đường/lần sạc */}
            <XSelectLookupInput
              key="range_percharge"
              id="attributes.range_percharge"
              name="attributes.range_percharge"
              label="Quãng đường/lần sạc"
              floatingLabel="Quãng đường/lần sạc:"
              required={false}
              value={form.watch("attributes.range_percharge")}
              error={attributesErrors?.range_percharge}
              setError={form.setError}
              listItems={BIKE_RANGE_PERCHARGE_OPTIONS}
              allowCustomInput={false}
              onValueChange={(val) => {
                form.setValue("attributes.range_percharge", val, { shouldValidate: true });
              }}
              onClear={() => form.setValue("attributes.range_percharge", "", { shouldValidate: true })}
            />
            {/* Đi kèm pin */}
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
          </>
        ) : (
          /* Dung tích động cơ (bike_type != electric_bike) */
          <XSelectLookupInput
            key="engine_capacity"
            id="attributes.engine_capacity"
            name="attributes.engine_capacity"
            label="Dung tích động cơ"
            floatingLabel="Dung tích động cơ:"
            required={false}
            value={form.watch("attributes.engine_capacity")}
            error={attributesErrors?.engine_capacity}
            setError={form.setError}
            listItems={BIKE_ENGINE_CAPACITY_OPTIONS}
            allowCustomInput={false}
            onValueChange={(val) => {
              form.setValue("attributes.engine_capacity", val, { shouldValidate: true });
            }}
            onClear={() => form.setValue("attributes.engine_capacity", "", { shouldValidate: true })}
          />
        )}

        {/* 9. Chính sách bảo hành (warranty_policy) */}
        <XSelectLookupInput
          key="warranty_policy"
          id="attributes.warranty_policy"
          name="attributes.warranty_policy"
          label="Chính sách bảo hành"
          floatingLabel="Chính sách bảo hành:"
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
      </div>
    </div>
  );
}
