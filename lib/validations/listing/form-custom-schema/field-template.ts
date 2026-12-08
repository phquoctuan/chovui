import { z } from "zod";

// Helper cho trường bắt buộc dạng chọn / chuỗi
export const requiredChoiceField = (message: string) =>
  z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.union([z.string(), z.number(), z.boolean(), z.undefined()]).refine(
      (val) => val !== undefined && String(val).trim() !== "",
      { message },
    ),
  );

// Helper cho trường tùy chọn dạng chuỗi / chọn
export const optionalChoiceField = () =>
  z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.union([z.string(), z.number(), z.boolean()]).optional().nullable(),
  );

// Helper cho trường số tùy chọn (xử lý cả chuỗi rỗng hoặc giá trị khi bị ẩn do đổi bike_type)
export const optionalNumberField = (label: string, min = 0, max?: number) => {
  let numSchema = z.coerce.number({ message: `${label} phải là số hợp lệ` }).min(min, {
    message: `${label} phải lớn hơn hoặc bằng ${min}`,
  });

  if (max !== undefined) {
    numSchema = numSchema.max(max, { message: `${label} không được vượt quá ${max}` });
  }

  return z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    numSchema.optional().nullable(),
  );
};