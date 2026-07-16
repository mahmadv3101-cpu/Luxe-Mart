export const SITE = {
  name: 'LUXE MART',
  tagline: 'The Art of Luxury',
  description: 'Discover an extraordinary world of curated luxury. From handcrafted timepieces to bespoke fashion, LUXE MART brings you the finest craftsmanship from around the globe.',
  url: 'https://luxemart.com',
  email: 'concierge@luxemart.com',
  phone: '+1 (800) 555-0199',
  address: '1200 Fifth Avenue, New York, NY 10029',
  social: {
    instagram: '@luxemart',
    twitter: '@luxemart',
    facebook: 'luxemart',
    pinterest: 'luxemart',
    youtube: '@luxemart',
  },
};

export const NAV_LINKS = [
  { label: 'New Arrivals', href: '/products?sort=newest' },
  { label: 'Ready to Wear', href: '/category/ready-to-wear' },
  { label: 'Accessories', href: '/category/accessories' },
  { label: 'Footwear', href: '/category/footwear' },
  { label: 'Watches', href: '/category/watches' },
  { label: 'Bags', href: '/category/bags' },
  { label: 'Jewelry', href: '/category/jewelry' },
  { label: 'Fragrance', href: '/category/fragrance' },
  { label: 'The Journal', href: '/blog' },
];

export const FOOTER_LINKS = {
  shop: [
    { label: 'New Arrivals', href: '/products?sort=newest' },
    { label: 'Best Sellers', href: '/products?sort=popular' },
    { label: 'On Sale', href: '/products?filter=sale' },
    { label: 'Collections', href: '/collections' },
    { label: 'Gift Cards', href: '/gift-cards' },
  ],
  customerService: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Shipping & Delivery', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Order Status', href: '/account/orders' },
    { label: 'Size Guide', href: '/size-guide' },
  ],
  about: [
    { label: 'Our Story', href: '/about' },
    { label: 'Craftsmanship', href: '/craftsmanship' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
};

export const SHIPPING = {
  freeThreshold: 500,
  standard: { label: 'Standard Shipping', cost: 0, days: '3-5 business days' },
  express: { label: 'Express Shipping', cost: 25, days: '1-2 business days' },
  overnight: { label: 'Overnight Shipping', cost: 50, days: 'Next business day' },
  whiteGlove: { label: 'White Glove Delivery', cost: 150, days: 'Schedule within 5-7 business days' },
};

export const TAX_RATE = 0.08875;

export const ITEMS_PER_PAGE = 12;
export const MAX_COMPARE_ITEMS = 4;

export const REVIEW_SORT_OPTIONS = [
  { label: 'Most Recent', value: 'newest' },
  { label: 'Highest Rated', value: 'highest' },
  { label: 'Lowest Rated', value: 'lowest' },
  { label: 'Most Helpful', value: 'helpful' },
];

export const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Name: A to Z', value: 'name-asc' },
  { label: 'Name: Z to A', value: 'name-desc' },
];

export const ORDER_STATUSES = [
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

export const PAYMENT_METHODS = [
  { label: 'Visa', value: 'visa' },
  { label: 'Mastercard', value: 'mastercard' },
  { label: 'American Express', value: 'amex' },
  { label: 'Stripe', value: 'stripe' },
  { label: 'Apple Pay', value: 'apple-pay' },
  { label: 'Google Pay', value: 'google-pay' },
  { label: 'Shop Pay', value: 'shop-pay' },
];
