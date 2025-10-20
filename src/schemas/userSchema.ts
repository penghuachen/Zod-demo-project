import * as z from "zod";

// 定義 schema 
export const UserSchema = z.object({
  name: z.string().min(1, '使用者姓名為必填'),
  password: z.string().min(8, '密碼長度至少需要 8 碼') ,
  age: z.number().nullable().optional(),
});

// 型別推導 (Inferring types)
export type User = z.infer<typeof UserSchema>;
