import { z } from 'zod';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);

// แยก Base object ออกมาก่อน เพื่อให้ .partial() และ .strict() ของ PATCH เรียกใช้ได้โดยไม่ชนกับ .refine()
const BaseMenuSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อเมนูอาหาร')
    .max(120, 'ชื่อเมนูอาหารต้องไม่เกิน 120 อักขระ'),
  shop: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อร้านค้า')
    .max(60, 'ชื่อร้านค้าต้องไม่เกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z
    .number()
    .int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องตั้งแต่ 10 บาทขึ้นไป')
    .max(500, 'ราคาต้องไม่เกิน 500 บาท'),
  spicyLevel: z
    .number()
    .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องตั้งแต่ 0 ขึ้นไป')
    .max(5, 'ระดับความเผ็ดต้องไม่เกิน 5'),
});

export const CreateMenuSchema = BaseMenuSchema.refine(
  (data) =>
    !(data.category === 'drink' || data.category === 'dessert') ||
    data.spicyLevel === 0,
  {
    message: 'เมนูเครื่องดื่มและของหวานต้องมีระดับความเผ็ดเป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);

export const UpdateMenuSchema = BaseMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(data.category === 'drink' || data.category === 'dessert') ||
      data.spicyLevel === undefined ||
      data.spicyLevel === 0,
    {
      message: 'เมนูเครื่องดื่มและของหวานต้องมีระดับความเผ็ดเป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  // ใช้ preprocess กันกรณีส่ง ?maxPrice= ค่าว่าง แล้ว Number('') แอบแปลงเป็น 0
  maxPrice: z.preprocess(
    (v) => (typeof v === 'string' && v.trim() === '' ? undefined : v),
    z.coerce
      .number()
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;