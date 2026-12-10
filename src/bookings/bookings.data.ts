export type Booking = {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-15', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-15', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'อนุชา พรหมมา', date: '2026-12-16', startHour: 10, hours: 2 },
  { id: 4, room: 'R301', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-16', startHour: 14, hours: 2 },
  { id: 5, room: 'R402', bookedBy: 'กิตติพงศ์ ใจดี', date: '2026-12-17', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-17', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'นภัสสร แก้วใส', date: '2026-12-18', startHour: 9, hours: 3 },
  { id: 8, room: 'R301', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-18', startHour: 16, hours: 1 },
  { id: 9, room: 'R402', bookedBy: 'อนุชา พรหมมา', date: '2026-12-19', startHour: 10, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-20', startHour: 13, hours: 3 },
];