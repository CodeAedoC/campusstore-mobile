export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'prod-101',
    categoryId: 'stationery',
    name: 'Spiral Grid Notebook A4',
    price: 149,
    quantity: '200 Pages • Pack of 1',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-102',
    categoryId: 'stationery',
    name: 'Fine-Tip Gel Pen Set',
    price: 120,
    quantity: 'Pack of 5 • Blue/Black',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-103',
    categoryId: 'stationery',
    name: 'Pastel Sticky Notes Cube',
    price: 75,
    quantity: '400 Sheets',
    image:
      'https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-104',
    categoryId: 'stationery',
    name: 'Chisel Highlighter Markers',
    price: 99,
    quantity: 'Set of 4',
    image:
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-201',
    categoryId: 'snacks',
    name: 'Roasted Makhana Classic Salt',
    price: 60,
    quantity: '60 g Pack',
    image:
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-202',
    categoryId: 'snacks',
    name: 'Cold Brew Iced Coffee Can',
    price: 85,
    quantity: '250 ml Can',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-301',
    categoryId: 'study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 699,
    quantity: '1 Unit • Portable',
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-302',
    categoryId: 'study-gear',
    name: 'Clip-On Rechargeable Desk Lamp',
    price: 449,
    quantity: '1 Unit • Warm/Cool LED',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-401',
    categoryId: 'bottles',
    name: 'Insulated Steel Flask',
    price: 549,
    quantity: '750 ml • Matte Blue',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-402',
    categoryId: 'bottles',
    name: 'Leakproof Sports Sipper',
    price: 299,
    quantity: '1000 ml • BPA-Free',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-501',
    categoryId: 'room',
    name: '4-Socket Extension Board',
    price: 399,
    quantity: '2 m Cable • Surge Safe',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-502',
    categoryId: 'room',
    name: 'Fabric Desk Organizer Caddy',
    price: 249,
    quantity: '3 Compartments',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-601',
    categoryId: 'tech',
    name: 'Braided USB-C Fast Cable',
    price: 279,
    quantity: '1.5 m • 60W PD',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-602',
    categoryId: 'tech',
    name: 'Silent Wireless Mouse',
    price: 599,
    quantity: '1 Unit • 2.4 GHz',
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
  },
];
