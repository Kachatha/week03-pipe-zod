import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

// แยก BaseSchema เพื่อให้ .partial() และ .strict() ของ PATCH ใช้งานได้โดยไม่ชน .refine()
const BaseEquipmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่ออุปกรณ์')
    .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z
    .number()
    .int('pricePerDay ต้องเป็นจำนวนเต็ม')
    .min(0, 'pricePerDay ต้องตั้งแต่ 0 ขึ้นไป')
    .max(5000, 'pricePerDay ต้องไม่เกิน 5000'),
  year: z
    .number()
    .int('year ต้องเป็นจำนวนเต็ม')
    .min(2550, 'year ต้องตั้งแต่ 2550 ขึ้นไป')
    .max(2569, 'year ต้องไม่เกิน 2569'),
});

export const CreateEquipmentSchema = BaseEquipmentSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  {
    message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องมีค่าเช่าต่อวันเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
);

export const UpdateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      data.status !== 'repair' ||
      data.pricePerDay === undefined ||
      data.pricePerDay === 0,
    {
      message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องมีค่าเช่าต่อวันเป็น 0 เท่านั้น',
      path: ['pricePerDay'],
    },
  );

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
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

export const SearchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;