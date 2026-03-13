import { Product } from '~/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic White Sneakers',
    price: 129.99,
    category: 'Footwear',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
    ],
  },
  {
    id: '2',
    name: 'Leather Crossbody Bag',
    price: 189.99,
    category: 'Bags',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800',
    ],
  },
  {
    id: '3',
    name: 'Minimalist Watch',
    price: 249.99,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800',
    ],
  },
  {
    id: '4',
    name: 'Denim Jacket',
    price: 159.99,
    category: 'Clothing',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800',
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=800',
      'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800',
    ],
  },
  {
    id: '5',
    name: 'Wireless Headphones',
    price: 299.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800',
    ],
  },
  {
    id: '6',
    name: 'Sunglasses',
    price: 179.99,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800',
    ],
  },
  {
    id: '7',
    name: 'Running Shoes',
    price: 149.99,
    category: 'Footwear',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
      'https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=800',
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800',
    ],
  },
  {
    id: '8',
    name: 'Canvas Backpack',
    price: 89.99,
    category: 'Bags',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800',
    ],
  },
  {
    id: '9',
    name: 'Premium T-Shirt',
    price: 49.99,
    category: 'Clothing',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
    ],
  },
  {
    id: '10',
    name: 'Smart Watch',
    price: 399.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800',
      'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=800',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800',
    ],
  },
  {
    id: '11',
    name: 'Leather Belt',
    price: 79.99,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800',
      'https://images.unsplash.com/photo-1553704571-c32d20e6c74c?w=800',
      'https://images.unsplash.com/photo-1585856331426-d7a22430f980?w=800',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800',
    ],
  },
  {
    id: '12',
    name: 'Wool Beanie',
    price: 39.99,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800',
      'https://images.unsplash.com/photo-1510598969022-c4c6c5d05769?w=800',
      'https://images.unsplash.com/photo-1529391409740-26215e581aad?w=800',
    ],
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};
