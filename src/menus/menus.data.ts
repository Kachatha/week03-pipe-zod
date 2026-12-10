export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำสุโขทัย', shop: 'เจ๊นกเส้นเล็ก', category: 'noodle', price: 45, spicyLevel: 4 },
  { id: 3, name: 'ชาไทยเย็น', shop: 'น้ำปั่นหน้ามอ', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'ข้าวผัดอเมริกัน', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 60, spicyLevel: 0 },
  { id: 5, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'เจ๊นกเส้นเล็ก', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 6, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 7, name: 'ข้าวแกงเขียวหวานไก่', shop: 'ร้านข้าวแกงปักษ์ใต้', category: 'rice', price: 45, spicyLevel: 4 },
  { id: 8, name: 'โกโก้เย็นเข้มข้น', shop: 'น้ำปั่นหน้ามอ', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 9, name: 'ราดหน้าหมูหมัก', shop: 'เจ๊นกเส้นเล็ก', category: 'noodle', price: 50, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 55, spicyLevel: 0 },
];