export type Equipment = {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 850, year: 2566 },
  { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 1200, year: 2567 },
  { id: 3, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 500, year: 2564 },
  { id: 4, name: 'DHT22 Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 50, year: 2565 },
  { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'repair', pricePerDay: 900, year: 2566 },
  { id: 6, name: 'Dell XPS 15 9530', type: 'laptop', status: 'available', pricePerDay: 1000, year: 2566 },
  { id: 7, name: 'LiDAR Distance Sensor', type: 'sensor', status: 'borrowed', pricePerDay: 300, year: 2567 },
  { id: 8, name: 'BenQ TH585P Full HD', type: 'projector', status: 'available', pricePerDay: 600, year: 2565 },
  { id: 9, name: 'Ultrasonic HC-SR04 Kit', type: 'sensor', status: 'available', pricePerDay: 30, year: 2563 },
  { id: 10, name: 'ASUS ROG Zephyrus G14', type: 'laptop', status: 'available', pricePerDay: 1100, year: 2568 },
];