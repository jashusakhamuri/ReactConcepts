// There's no backend API for products in this project, so this file
// plays the role an API response would normally play: a plain array of
// objects that components can .map() over. Keeping it in one file means
// ProductList, PrimeProductList and PrimeDealsSection all read from the
// same "source of truth", the same way they would all call the same
// endpoint in a real app.

const regularProductsData = [
  {
    id: 'p1',
    title: 'Classic Denim Jacket',
    brand: 'Urban Thread',
    price: 1499,
    rating: 4.2,
    imageUrl: 'https://picsum.photos/seed/denim-jacket/400/400',
  },
  {
    id: 'p2',
    title: 'Everyday Cotton Tee',
    brand: 'BasicWear',
    price: 499,
    rating: 4.0,
    imageUrl: 'https://picsum.photos/seed/cotton-tee/400/400',
  },
  {
    id: 'p3',
    title: 'Slim Fit Chinos',
    brand: 'Formal Line',
    price: 1299,
    rating: 4.3,
    imageUrl: 'https://picsum.photos/seed/chinos/400/400',
  },
  {
    id: 'p4',
    title: 'Running Sneakers',
    brand: 'SprintX',
    price: 2199,
    rating: 4.5,
    imageUrl: 'https://picsum.photos/seed/sneakers/400/400',
  },
  {
    id: 'p5',
    title: 'Summer Floral Dress',
    brand: 'Bloom & Co',
    price: 1799,
    rating: 4.1,
    imageUrl: 'https://picsum.photos/seed/floral-dress/400/400',
  },
  {
    id: 'p6',
    title: 'Leather Wallet',
    brand: 'Craftline',
    price: 899,
    rating: 4.4,
    imageUrl: 'https://picsum.photos/seed/leather-wallet/400/400',
  },
  {
    id: 'p7',
    title: 'Wool Blend Overcoat',
    brand: 'Northfield',
    price: 3499,
    rating: 4.6,
    imageUrl: 'https://picsum.photos/seed/overcoat/400/400',
  },
  {
    id: 'p8',
    title: 'Everyday Backpack',
    brand: 'TrailPack',
    price: 1599,
    rating: 4.2,
    imageUrl: 'https://picsum.photos/seed/backpack/400/400',
  },
]

const primeDealsData = [
  {
    id: 'pd1',
    title: 'Premium Leather Jacket',
    brand: 'Northfield Signature',
    price: 4999,
    originalPrice: 7999,
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/prime-leather-jacket/400/400',
  },
  {
    id: 'pd2',
    title: 'Limited Edition Sneakers',
    brand: 'SprintX Elite',
    price: 3499,
    originalPrice: 5499,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/prime-sneakers/400/400',
  },
  {
    id: 'pd3',
    title: 'Silk Evening Gown',
    brand: 'Bloom Couture',
    price: 5999,
    originalPrice: 8999,
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/prime-gown/400/400',
  },
  {
    id: 'pd4',
    title: 'Handcrafted Watch',
    brand: 'Craftline Reserve',
    price: 6499,
    originalPrice: 9999,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/prime-watch/400/400',
  },
]

export { regularProductsData, primeDealsData }
