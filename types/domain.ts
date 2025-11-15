export interface Item {
  id: string;
  name: string;
  category: string;
  purchasePrice: number;
  currentValue: number;
  floor: number;
  room: string;
  shelf: string;
  notes: string;
  userId: string;
  createdAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  userId: string;
  createdAt: Date;
}
