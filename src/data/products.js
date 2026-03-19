export const products = [
  {
    id: 'j-01',
    name: 'The Royal Emerald Jellaba',
    category: 'jellabas',
    status: 'sale',
    price: 'On Request',
    description: 'A masterpiece of traditional craftsmanship, this emerald green jellaba features intricate handmade sfifa and aakad in pure gold thread. Perfect for grand entrances.',
    fabric: 'Premium silk crepe',
    sizes: ['S', 'M', 'L', 'Custom'],
    images: [
      '/images/emerald_jellaba.png'
    ],
    featured: true
  },
  {
    id: 'c-01',
    name: 'Ivory Pearl Caftan',
    category: 'caftans',
    status: 'rental',
    price: 'MAD 12,000',
    description: 'An ethereal ivory caftan encrusted with genuine pearls and Swarovski crystals. The two-piece ensemble includes a matching belt to accentuate the silhouette.',
    fabric: 'Silk georgette & French lace',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      '/images/ivory_caftan.png'
    ],
    featured: true
  },
  {
    id: 'j-02',
    name: 'Rose Dust Everyday Elegance',
    category: 'jellabas',
    status: 'sale',
    price: 'MAD 3,200',
    description: 'A soft, breathable option in a muted rose tone. Minimalist embroidery along the hood and seams for a chic everyday look.',
    fabric: 'Linen blend',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      '/images/rose_jellaba.png'
    ],
    featured: true
  },
  {
    id: 'c-02',
    name: 'Sahara Sunburst Caftan',
    category: 'caftans',
    status: 'rental',
    price: 'On Request',
    description: 'Radiate joy in this amber and gold caftan designed for weddings and grand festivities.',
    fabric: 'Silk satin',
    sizes: ['Custom'],
    images: [
      '/images/gold_caftan.png'
    ],
    featured: false
  }
];

export const getProductsByCategory = (category) => {
  if (!category || category === 'all') return products;
  // Handle URL friendly category names
  const normalizedCategory = category.replace('-', ' ');
  return products.filter(p => 
    p.category.toLowerCase() === normalizedCategory.toLowerCase() ||
    p.status.toLowerCase() === normalizedCategory.toLowerCase()
  );
};

export const getProductById = (id) => {
  return products.find(p => p.id === id);
};

export const getFeaturedProducts = () => {
  return products.filter(p => p.featured);
};
