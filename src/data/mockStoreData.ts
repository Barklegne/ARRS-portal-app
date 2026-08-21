import type { StoreContent } from '@/types/meeting';

/**
 * The ARRS Store's mock catalogue, shaped like a `GET /store` response.
 * A deliberately small, curated meeting collection — the store reads as
 * official conference merchandise, not a general storefront.
 */
export const storeContent: StoreContent = {
  title: 'ARRS Store',
  subtitle: 'Take a piece of Pittsburgh home.',
  featured: {
    id: 'store-hoodie',
    eyebrow: 'ARRS 2026 Collection',
    name: 'ARRS 2026 Hoodie',
    price: '$68',
    ctaLabel: 'View hoodie',
    image: require('@/assets/images/store-product-hoodie.webp'),
  },
  collectionTitle: 'Shop the collection',
  products: [
    {
      id: 'store-event-tee',
      name: 'ARRS Pittsburgh Event Tee',
      price: '$32',
      image: require('@/assets/images/store-product-event-tee.webp'),
    },
    {
      id: 'store-logo-cap',
      name: 'ARRS Logo Cap',
      price: '$28',
      image: require('@/assets/images/store-product-logo-hat.webp'),
    },
    {
      id: 'store-tumbler',
      name: 'ARRS Travel Tumbler',
      price: '$24',
      image: require('@/assets/images/store-product-tumbler.webp'),
    },
    {
      id: 'store-hoodie',
      name: 'ARRS 2026 Hoodie',
      price: '$68',
      image: require('@/assets/images/store-product-hoodie.webp'),
    },
  ],
  footer: {
    line: 'ARRS 2026 · Pittsburgh',
    note: 'Limited meeting collection',
  },
};
