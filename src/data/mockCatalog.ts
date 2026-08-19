import { Product, Collection } from '../types/shopify';

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/1',
    handle: 'all',
    title: 'All Products',
    description: 'Explore the complete curated catalogue of minimal apparel, technical accessories, and lifestyle essentials.',
    productsCount: 12,
    image: {
      id: 'img-col-1',
      url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
      altText: 'All collections'
    }
  },
  {
    id: 'gid://shopify/Collection/2',
    handle: 'apparel',
    title: 'Apparel',
    description: 'Architectural silhouettes crafted in organic cotton, recycled cashmeres, and Japanese denim.',
    productsCount: 4,
    image: {
      id: 'img-col-2',
      url: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1200&auto=format&fit=crop',
      altText: 'Apparel collection'
    }
  },
  {
    id: 'gid://shopify/Collection/3',
    handle: 'footwear',
    title: 'Footwear',
    description: 'Minimalist leather sneakers, Italian Goodyear-welted boots, and anatomical slides.',
    productsCount: 2,
    image: {
      id: 'img-col-3',
      url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      altText: 'Footwear collection'
    }
  },
  {
    id: 'gid://shopify/Collection/4',
    handle: 'accessories',
    title: 'Accessories',
    description: 'Full-grain Tuscan leather totes, titanium eyewear, and handcrafted mechanical watches.',
    productsCount: 3,
    image: {
      id: 'img-col-4',
      url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
      altText: 'Accessories collection'
    }
  },
  {
    id: 'gid://shopify/Collection/5',
    handle: 'tech-gear',
    title: 'Tech Gear',
    description: 'Precision engineered anodized aluminum chargers, studio monitors, and leather sleeves.',
    productsCount: 2,
    image: {
      id: 'img-col-5',
      url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
      altText: 'Tech Gear collection'
    }
  },
  {
    id: 'gid://shopify/Collection/6',
    handle: 'living',
    title: 'Living',
    description: 'Handcrafted ceramic brew kits, artisanal hinoki wood scents, and textured linen throws.',
    productsCount: 1,
    image: {
      id: 'img-col-6',
      url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1200&auto=format&fit=crop',
      altText: 'Living collection'
    }
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'gid://shopify/Product/101',
    title: 'Merino Wool Overshirt',
    handle: 'merino-wool-overshirt',
    description: 'A heavyweight, temperature-regulating overshirt woven from 100% ultrafine Australian Merino wool. Features matte horn buttons, dual gusseted chest pockets, and relaxed tailored drape suitable for all-season layering.',
    descriptionHtml: '<p>A heavyweight, temperature-regulating overshirt woven from 100% ultrafine Australian Merino wool.</p><ul><li>280 GSM superfine wool</li><li>Reinforced elbow seams</li><li>Breathable & naturally odor-resistant</li></ul>',
    vendor: 'AURA Studio',
    productType: 'Overshirt',
    category: 'apparel',
    tags: ['wool', 'outerwear', 'sustainable', 'minimalist', 'bestseller'],
    totalInventory: 24,
    availableForSale: true,
    badge: 'BESTSELLER',
    featured: true,
    rating: 4.9,
    reviewsCount: 38,
    priceRange: {
      minVariantPrice: { amount: '220.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '220.00', currencyCode: 'USD' }
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: '260.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '260.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-101-1',
            url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
            altText: 'Merino Wool Overshirt Front View'
          }
        },
        {
          node: {
            id: 'img-101-2',
            url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop',
            altText: 'Merino Wool Overshirt Detail Fabric'
          }
        },
        {
          node: {
            id: 'img-101-3',
            url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1000&auto=format&fit=crop',
            altText: 'Merino Wool Overshirt Back Silhouette'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-101',
        name: 'Color',
        values: ['Charcoal', 'Oatmeal', 'Deep Forest']
      },
      {
        id: 'opt-size-101',
        name: 'Size',
        values: ['S', 'M', 'L', 'XL']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-1',
            title: 'Charcoal / S',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-CHR-S',
            quantityAvailable: 5,
            selectedOptions: [
              { name: 'Color', value: 'Charcoal' },
              { name: 'Size', value: 'S' }
            ],
            image: {
              id: 'img-101-1',
              url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop'
            }
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-2',
            title: 'Charcoal / M',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-CHR-M',
            quantityAvailable: 8,
            selectedOptions: [
              { name: 'Color', value: 'Charcoal' },
              { name: 'Size', value: 'M' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-3',
            title: 'Charcoal / L',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-CHR-L',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Color', value: 'Charcoal' },
              { name: 'Size', value: 'L' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-4',
            title: 'Charcoal / XL',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-CHR-XL',
            quantityAvailable: 2,
            selectedOptions: [
              { name: 'Color', value: 'Charcoal' },
              { name: 'Size', value: 'XL' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-5',
            title: 'Oatmeal / M',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-OAT-M',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Color', value: 'Oatmeal' },
              { name: 'Size', value: 'M' }
            ],
            image: {
              id: 'img-101-2',
              url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop'
            }
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/101-6',
            title: 'Deep Forest / L',
            availableForSale: true,
            price: { amount: '220.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '260.00', currencyCode: 'USD' },
            sku: 'AURA-MWO-FOR-L',
            quantityAvailable: 2,
            selectedOptions: [
              { name: 'Color', value: 'Deep Forest' },
              { name: 'Size', value: 'L' }
            ]
          }
        }
      ]
    },
    materials: '100% Ultrafine 18.5-micron Merino Wool (Mulesing-free certified). Corozo nut buttons.',
    care: 'Dry clean recommended or gentle hand wash cold with wool detergent. Dry flat.',
    sizingInfo: 'Relaxed standard fit. Designed to wear over a t-shirt or fine knit sweater. Size down for a tailored silhouette.',
    shippingInfo: 'Complimentary express shipping on orders over $150. Free 30-day global returns.',
    reviews: [
      {
        id: 'rev-1',
        author: 'Julian V.',
        rating: 5,
        date: '2026-08-04',
        title: 'Exceptional craftsmanship and temperature balance',
        content: 'The drape and hand-feel of this wool overshirt is on par with bespoke atelier pieces costing triple. Warm on chilly mornings yet completely breathable indoors.',
        verifiedPurchase: true
      },
      {
        id: 'rev-2',
        author: 'Elena R.',
        rating: 5,
        date: '2026-07-29',
        title: 'Perfect modern layering staple',
        content: 'Subtle matte buttons and clean shoulder lines. True to size with just enough room for a hoodie underneath.',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'gid://shopify/Product/102',
    title: 'Monolith Raw Selvedge Denim',
    handle: 'monolith-raw-selvedge-denim',
    description: '14oz shuttle-loomed Japanese Kurabo selvedge denim in an authentic relaxed-straight cut. Features custom blackened copper rivets, hidden back pocket reinforcement, and raw unwashed indigo finish that develops custom fading with wear.',
    vendor: 'AURA Denim Lab',
    productType: 'Denim Jeans',
    category: 'apparel',
    tags: ['denim', 'selvedge', 'japanese', 'raw'],
    totalInventory: 18,
    availableForSale: true,
    badge: 'NEW',
    featured: true,
    rating: 4.8,
    reviewsCount: 22,
    priceRange: {
      minVariantPrice: { amount: '195.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '195.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-102-1',
            url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop',
            altText: 'Raw Selvedge Denim Detail'
          }
        },
        {
          node: {
            id: 'img-102-2',
            url: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1000&auto=format&fit=crop',
            altText: 'Selvedge ID Red Line Cuff'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-102',
        name: 'Color',
        values: ['Raw Indigo', 'Washed Ash']
      },
      {
        id: 'opt-size-102',
        name: 'Size',
        values: ['30', '32', '34', '36']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/102-1',
            title: 'Raw Indigo / 30',
            availableForSale: true,
            price: { amount: '195.00', currencyCode: 'USD' },
            sku: 'AURA-JAP-RAW-30',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Color', value: 'Raw Indigo' },
              { name: 'Size', value: '30' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/102-2',
            title: 'Raw Indigo / 32',
            availableForSale: true,
            price: { amount: '195.00', currencyCode: 'USD' },
            sku: 'AURA-JAP-RAW-32',
            quantityAvailable: 6,
            selectedOptions: [
              { name: 'Color', value: 'Raw Indigo' },
              { name: 'Size', value: '32' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/102-3',
            title: 'Raw Indigo / 34',
            availableForSale: true,
            price: { amount: '195.00', currencyCode: 'USD' },
            sku: 'AURA-JAP-RAW-34',
            quantityAvailable: 5,
            selectedOptions: [
              { name: 'Color', value: 'Raw Indigo' },
              { name: 'Size', value: '34' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/102-4',
            title: 'Washed Ash / 32',
            availableForSale: true,
            price: { amount: '195.00', currencyCode: 'USD' },
            sku: 'AURA-JAP-ASH-32',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Color', value: 'Washed Ash' },
              { name: 'Size', value: '32' }
            ]
          }
        }
      ]
    },
    materials: '100% Organic Ring-Spun Cotton. 14oz Kurabo Mills Selvedge.',
    care: 'Wear for 6 months before first wash. Hand wash inside-out in cold water. Line dry.',
    sizingInfo: 'True to waist size. Expect 0.5-inch stretch in waist after 10 wears.',
    shippingInfo: 'Ships in 1-2 business days with insured express courier.'
  },
  {
    id: 'gid://shopify/Product/103',
    title: 'Recycled Cashmere Knit Crew',
    handle: 'recycled-cashmere-knit-crew',
    description: 'Spun from 70% certified recycled cashmere and 30% organic virgin cashmere in Prato, Italy. Designed with seamless circular knitting technique for irritation-free luxury comfort.',
    vendor: 'AURA Knitwear',
    productType: 'Sweater',
    category: 'apparel',
    tags: ['cashmere', 'luxury', 'knitwear', 'sale'],
    totalInventory: 14,
    availableForSale: true,
    badge: 'SALE',
    featured: true,
    rating: 5.0,
    reviewsCount: 19,
    priceRange: {
      minVariantPrice: { amount: '280.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '280.00', currencyCode: 'USD' }
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: '350.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '350.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-103-1',
            url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
            altText: 'Recycled Cashmere Knit'
          }
        },
        {
          node: {
            id: 'img-103-2',
            url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
            altText: 'Cashmere Ribbed Collar'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-103',
        name: 'Color',
        values: ['Sand', 'Basalt Black', 'Sage']
      },
      {
        id: 'opt-size-103',
        name: 'Size',
        values: ['S', 'M', 'L', 'XL']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/103-1',
            title: 'Sand / S',
            availableForSale: true,
            price: { amount: '280.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '350.00', currencyCode: 'USD' },
            sku: 'AURA-CSH-SND-S',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Color', value: 'Sand' },
              { name: 'Size', value: 'S' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/103-2',
            title: 'Sand / M',
            availableForSale: true,
            price: { amount: '280.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '350.00', currencyCode: 'USD' },
            sku: 'AURA-CSH-SND-M',
            quantityAvailable: 5,
            selectedOptions: [
              { name: 'Color', value: 'Sand' },
              { name: 'Size', value: 'M' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/103-3',
            title: 'Basalt Black / L',
            availableForSale: true,
            price: { amount: '280.00', currencyCode: 'USD' },
            compareAtPrice: { amount: '350.00', currencyCode: 'USD' },
            sku: 'AURA-CSH-BLK-L',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Color', value: 'Basalt Black' },
              { name: 'Size', value: 'L' }
            ]
          }
        }
      ]
    },
    materials: '70% GRS-Certified Recycled Cashmere, 30% Fine Virgin Cashmere.',
    care: 'Hand wash cold or eco dry clean. Store folded with cedar balls.',
    sizingInfo: 'Tailored regular fit. If between sizes, size up for a more relaxed drape.'
  },
  {
    id: 'gid://shopify/Product/104',
    title: 'Aerolite Heavyweight Tee (3-Pack)',
    handle: 'aerolite-heavyweight-tee-3-pack',
    description: 'Constructed from 240 GSM organic Supima cotton. Features bound crew collar that never sags, blind stitched hems, and garment-dyed treatment for pre-shrunk softness.',
    vendor: 'AURA Basics',
    productType: 'T-Shirt',
    category: 'apparel',
    tags: ['cotton', 'basics', 'supima', 'essentials'],
    totalInventory: 40,
    availableForSale: true,
    badge: 'ESSENTIAL',
    featured: false,
    rating: 4.9,
    reviewsCount: 64,
    priceRange: {
      minVariantPrice: { amount: '120.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '120.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-104-1',
            url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop',
            altText: 'Heavyweight Supima Tee'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-104',
        name: 'Color',
        values: ['Trio (White/Black/Slate)', 'All White', 'All Black']
      },
      {
        id: 'opt-size-104',
        name: 'Size',
        values: ['S', 'M', 'L', 'XL']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/104-1',
            title: 'Trio (White/Black/Slate) / M',
            availableForSale: true,
            price: { amount: '120.00', currencyCode: 'USD' },
            sku: 'AURA-TEE-TRI-M',
            quantityAvailable: 15,
            selectedOptions: [
              { name: 'Color', value: 'Trio (White/Black/Slate)' },
              { name: 'Size', value: 'M' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/104-2',
            title: 'Trio (White/Black/Slate) / L',
            availableForSale: true,
            price: { amount: '120.00', currencyCode: 'USD' },
            sku: 'AURA-TEE-TRI-L',
            quantityAvailable: 12,
            selectedOptions: [
              { name: 'Color', value: 'Trio (White/Black/Slate)' },
              { name: 'Size', value: 'L' }
            ]
          }
        }
      ]
    },
    materials: '100% California Grown Long-Staple Supima Cotton.',
    care: 'Machine wash cold with like colors. Tumble dry low.',
    sizingInfo: 'Classic boxy fit with slightly dropped shoulders.'
  },
  {
    id: 'gid://shopify/Product/105',
    title: 'Studio Low Leather Sneaker',
    handle: 'studio-low-leather-sneaker',
    description: 'Handmade in Civitanova Marche, Italy using buttery Italian calfskin leather and Margom vulcanized rubber cupsoles. Fully lined in calfskin with memory foam orthotic footbed.',
    vendor: 'AURA Footwear',
    productType: 'Sneakers',
    category: 'footwear',
    tags: ['leather', 'sneakers', 'italian', 'handmade', 'bestseller'],
    totalInventory: 15,
    availableForSale: true,
    badge: 'BESTSELLER',
    featured: true,
    rating: 4.9,
    reviewsCount: 51,
    priceRange: {
      minVariantPrice: { amount: '265.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '265.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-105-1',
            url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
            altText: 'Studio Low Leather Sneaker'
          }
        },
        {
          node: {
            id: 'img-105-2',
            url: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop',
            altText: 'Sneaker Heel Counter and Stitching'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-105',
        name: 'Color',
        values: ['Chalk White', 'Obsidian Black', 'Raw Vachetta']
      },
      {
        id: 'opt-size-105',
        name: 'Size',
        values: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/105-1',
            title: 'Chalk White / EU 42',
            availableForSale: true,
            price: { amount: '265.00', currencyCode: 'USD' },
            sku: 'AURA-SNK-WHT-42',
            quantityAvailable: 5,
            selectedOptions: [
              { name: 'Color', value: 'Chalk White' },
              { name: 'Size', value: 'EU 42' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/105-2',
            title: 'Chalk White / EU 43',
            availableForSale: true,
            price: { amount: '265.00', currencyCode: 'USD' },
            sku: 'AURA-SNK-WHT-43',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Color', value: 'Chalk White' },
              { name: 'Size', value: 'EU 43' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/105-3',
            title: 'Obsidian Black / EU 42',
            availableForSale: true,
            price: { amount: '265.00', currencyCode: 'USD' },
            sku: 'AURA-SNK-BLK-42',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Color', value: 'Obsidian Black' },
              { name: 'Size', value: 'EU 42' }
            ]
          }
        }
      ]
    },
    materials: 'Full-grain Italian Nappa calf leather, Margom rubber sole, waxed cotton laces.',
    care: 'Wipe clean with damp cloth. Apply neutral leather conditioner monthly.',
    sizingInfo: 'EU sizing. Fits true to size. If you normally wear a half size, order the next size down.'
  },
  {
    id: 'gid://shopify/Product/106',
    title: 'Goodyear Welted Chelsea Boot',
    handle: 'goodyear-welted-chelsea-boot',
    description: 'Constructed on our proprietary ergonomic last with French box calfskin and Dainite studded rubber soles. Re-soleable 360-degree storm welt engineered to withstand decades of urban commutes.',
    vendor: 'AURA Footwear',
    productType: 'Boots',
    category: 'footwear',
    tags: ['boots', 'chelsea', 'leather', 'waterproof'],
    totalInventory: 11,
    availableForSale: true,
    badge: 'LIMITED',
    featured: false,
    rating: 4.8,
    reviewsCount: 29,
    priceRange: {
      minVariantPrice: { amount: '345.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '345.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-106-1',
            url: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1000&auto=format&fit=crop',
            altText: 'Chelsea Leather Boots'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-106',
        name: 'Color',
        values: ['Espresso Suede', 'Midnight Calfskin']
      },
      {
        id: 'opt-size-106',
        name: 'Size',
        values: ['EU 41', 'EU 42', 'EU 43', 'EU 44']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/106-1',
            title: 'Midnight Calfskin / EU 42',
            availableForSale: true,
            price: { amount: '345.00', currencyCode: 'USD' },
            sku: 'AURA-BOOT-BLK-42',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Color', value: 'Midnight Calfskin' },
              { name: 'Size', value: 'EU 42' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/106-2',
            title: 'Espresso Suede / EU 43',
            availableForSale: true,
            price: { amount: '345.00', currencyCode: 'USD' },
            sku: 'AURA-BOOT-ESP-43',
            quantityAvailable: 2,
            selectedOptions: [
              { name: 'Color', value: 'Espresso Suede' },
              { name: 'Size', value: 'EU 43' }
            ]
          }
        }
      ]
    },
    materials: 'French Tanneries d\'Annonay Calf Leather, English Dainite Rubber Sole.',
    sizingInfo: 'Generous instep. Designed to wear with mid-weight socks.'
  },
  {
    id: 'gid://shopify/Product/107',
    title: 'Tuscan Full-Grain Leather Tote',
    handle: 'tuscan-full-grain-leather-tote',
    description: 'An architectural everyday tote cut from vegetable-tanned Tuscan bridle leather. Fits up to a 16-inch MacBook Pro, with magnetic quick-clasp, dedicated passport pocket, and key carabiner leash.',
    vendor: 'AURA Leather Goods',
    productType: 'Bags',
    category: 'accessories',
    tags: ['leather', 'tote', 'bag', 'travel', 'bestseller'],
    totalInventory: 12,
    availableForSale: true,
    badge: 'BESTSELLER',
    featured: true,
    rating: 4.9,
    reviewsCount: 47,
    priceRange: {
      minVariantPrice: { amount: '310.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '310.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-107-1',
            url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
            altText: 'Full-Grain Leather Tote'
          }
        },
        {
          node: {
            id: 'img-107-2',
            url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
            altText: 'Tote Hardware and Stitch Detail'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-107',
        name: 'Color',
        values: ['Cognac Vachetta', 'Pitch Black', 'Dark Olive']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/107-1',
            title: 'Cognac Vachetta',
            availableForSale: true,
            price: { amount: '310.00', currencyCode: 'USD' },
            sku: 'AURA-TOTE-COG',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Color', value: 'Cognac Vachetta' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/107-2',
            title: 'Pitch Black',
            availableForSale: true,
            price: { amount: '310.00', currencyCode: 'USD' },
            sku: 'AURA-TOTE-BLK',
            quantityAvailable: 5,
            selectedOptions: [
              { name: 'Color', value: 'Pitch Black' }
            ]
          }
        }
      ]
    },
    materials: '100% Certified Vegetable-Tanned Italian Bridle Leather, Solid Brass Hardware.',
    care: 'Condition with natural beeswax balsam twice a year to preserve hydration.'
  },
  {
    id: 'gid://shopify/Product/108',
    title: 'Grade 5 Titanium Sunglasses',
    handle: 'grade-5-titanium-sunglasses',
    description: 'Precision wire-cut from ultra-lightweight aerospace Grade 5 titanium. Fitted with Japanese Zeiss polarized mineral glass lenses with anti-reflective interior coating and 100% UV400 protection.',
    vendor: 'AURA Optics',
    productType: 'Eyewear',
    category: 'accessories',
    tags: ['eyewear', 'sunglasses', 'titanium', 'zeiss'],
    totalInventory: 9,
    availableForSale: true,
    badge: 'LIMITED',
    featured: false,
    rating: 5.0,
    reviewsCount: 14,
    priceRange: {
      minVariantPrice: { amount: '240.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '240.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-108-1',
            url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
            altText: 'Titanium Sunglasses'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-108',
        name: 'Frame Finish',
        values: ['Matte Gunmetal', 'Brushed Silver', 'Raw Titanium']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/108-1',
            title: 'Matte Gunmetal',
            availableForSale: true,
            price: { amount: '240.00', currencyCode: 'USD' },
            sku: 'AURA-SUN-GUN',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Frame Finish', value: 'Matte Gunmetal' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/108-2',
            title: 'Brushed Silver',
            availableForSale: true,
            price: { amount: '240.00', currencyCode: 'USD' },
            sku: 'AURA-SUN-SLV',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Frame Finish', value: 'Brushed Silver' }
            ]
          }
        }
      ]
    },
    materials: 'Grade 5 Aerospace Titanium, Carl Zeiss Polarized Glass.'
  },
  {
    id: 'gid://shopify/Product/109',
    title: 'Chronograph Minimalist Automatic 38mm',
    handle: 'chronograph-minimalist-automatic-38mm',
    description: 'Swiss Sellita SW510 automatic movement housed within a 38mm bead-blasted 316L stainless steel case. Scratch-resistant double-domed sapphire crystal with 5-layer internal AR coating.',
    vendor: 'AURA Horology',
    productType: 'Watches',
    category: 'accessories',
    tags: ['watch', 'automatic', 'swiss', 'luxury'],
    totalInventory: 6,
    availableForSale: true,
    badge: 'NEW',
    featured: true,
    rating: 4.9,
    reviewsCount: 16,
    priceRange: {
      minVariantPrice: { amount: '890.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '890.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-109-1',
            url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
            altText: 'Minimalist Automatic Chronograph'
          }
        },
        {
          node: {
            id: 'img-109-2',
            url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop',
            altText: 'Watch Dial and Hands Detail'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-109',
        name: 'Strap Material',
        values: ['Horween Shell Cordovan', 'Milanais Mesh Steel']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/109-1',
            title: 'Horween Shell Cordovan',
            availableForSale: true,
            price: { amount: '890.00', currencyCode: 'USD' },
            sku: 'AURA-WAT-CORD',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Strap Material', value: 'Horween Shell Cordovan' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/109-2',
            title: 'Milanais Mesh Steel',
            availableForSale: true,
            price: { amount: '890.00', currencyCode: 'USD' },
            sku: 'AURA-WAT-MESH',
            quantityAvailable: 3,
            selectedOptions: [
              { name: 'Strap Material', value: 'Milanais Mesh Steel' }
            ]
          }
        }
      ]
    },
    materials: '316L Surgical Grade Stainless Steel, Sapphire Crystal, Horween Leather.',
    shippingInfo: 'Includes wooden presentation case, watchmaker certificate, and 5-year international warranty.'
  },
  {
    id: 'gid://shopify/Product/110',
    title: 'Spatial Studio Wireless Headphones',
    handle: 'spatial-studio-wireless-headphones',
    description: 'Custom 40mm beryllium drivers paired with hybrid active noise cancellation, lossless Bluetooth 5.3 LDAC codec, and genuine lambskin magnetic ear cushions. 45-hour continuous battery life on single USB-C charge.',
    vendor: 'AURA Acoustics',
    productType: 'Headphones',
    category: 'tech-gear',
    tags: ['audio', 'wireless', 'anc', 'headphones', 'bestseller'],
    totalInventory: 20,
    availableForSale: true,
    badge: 'BESTSELLER',
    featured: true,
    rating: 4.9,
    reviewsCount: 72,
    priceRange: {
      minVariantPrice: { amount: '380.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '380.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-110-1',
            url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
            altText: 'Studio Wireless ANC Headphones'
          }
        },
        {
          node: {
            id: 'img-110-2',
            url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop',
            altText: 'Headphone Ear Cushion and Aluminum Gimbals'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-110',
        name: 'Color',
        values: ['Matte Black', 'Silver & Alabaster']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/110-1',
            title: 'Matte Black',
            availableForSale: true,
            price: { amount: '380.00', currencyCode: 'USD' },
            sku: 'AURA-AUD-BLK',
            quantityAvailable: 8,
            selectedOptions: [
              { name: 'Color', value: 'Matte Black' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/110-2',
            title: 'Silver & Alabaster',
            availableForSale: true,
            price: { amount: '380.00', currencyCode: 'USD' },
            sku: 'AURA-AUD-SLV',
            quantityAvailable: 6,
            selectedOptions: [
              { name: 'Color', value: 'Silver & Alabaster' }
            ]
          }
        }
      ]
    },
    materials: 'CNC Anodized Aluminum, Beryllium Drivers, Memory Foam Lambskin.'
  },
  {
    id: 'gid://shopify/Product/111',
    title: 'MagCharge Dual Aluminum Charging Tray',
    handle: 'magcharge-dual-aluminum-charging-tray',
    description: 'Solid block CNC milled aerospace aluminum charging valet. Qi2 and MagSafe certified dual 15W fast charging for iPhone, AirPods, and Apple Watch with weighted anti-slip silicone footing.',
    vendor: 'AURA Tech',
    productType: 'Charging Tray',
    category: 'tech-gear',
    tags: ['magsafe', 'charger', 'apple', 'aluminum', 'desk'],
    totalInventory: 25,
    availableForSale: true,
    badge: 'NEW',
    featured: false,
    rating: 4.8,
    reviewsCount: 33,
    priceRange: {
      minVariantPrice: { amount: '135.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '135.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-111-1',
            url: 'https://images.unsplash.com/photo-1622445262464-84b24e40623e?q=80&w=1000&auto=format&fit=crop',
            altText: 'Magnetic Wireless Charging Tray'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-111',
        name: 'Finish',
        values: ['Space Gray', 'Silver Sand']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/111-1',
            title: 'Space Gray',
            availableForSale: true,
            price: { amount: '135.00', currencyCode: 'USD' },
            sku: 'AURA-CHG-GRY',
            quantityAvailable: 10,
            selectedOptions: [
              { name: 'Finish', value: 'Space Gray' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/111-2',
            title: 'Silver Sand',
            availableForSale: true,
            price: { amount: '135.00', currencyCode: 'USD' },
            sku: 'AURA-CHG-SLV',
            quantityAvailable: 12,
            selectedOptions: [
              { name: 'Finish', value: 'Silver Sand' }
            ]
          }
        }
      ]
    },
    materials: '6063 Aluminum, Italian Pebble Leather Pad, Braided Nylon USB-C Cable.'
  },
  {
    id: 'gid://shopify/Product/112',
    title: 'Artisanal Ceramic Pour-Over & Carafe Set',
    handle: 'artisanal-ceramic-pour-over-carafe-set',
    description: 'Wheel-thrown in Kyoto using volcanic black clay and finished in raw matte reactive glaze. Designed with internal 60-degree thermal channels for uniform extraction and 600ml borosilicate glass matching carafe.',
    vendor: 'AURA Living',
    productType: 'Coffee Kit',
    category: 'living',
    tags: ['coffee', 'ceramic', 'kyoto', 'artisan', 'living'],
    totalInventory: 14,
    availableForSale: true,
    badge: 'ESSENTIAL',
    featured: false,
    rating: 5.0,
    reviewsCount: 28,
    priceRange: {
      minVariantPrice: { amount: '95.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '95.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          node: {
            id: 'img-112-1',
            url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000&auto=format&fit=crop',
            altText: 'Ceramic Pour Over Dripper and Carafe'
          }
        }
      ]
    },
    options: [
      {
        id: 'opt-color-112',
        name: 'Glaze Tone',
        values: ['Volcanic Black', 'Natural Terracotta', 'Snow White']
      }
    ],
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/112-1',
            title: 'Volcanic Black',
            availableForSale: true,
            price: { amount: '95.00', currencyCode: 'USD' },
            sku: 'AURA-COF-BLK',
            quantityAvailable: 6,
            selectedOptions: [
              { name: 'Glaze Tone', value: 'Volcanic Black' }
            ]
          }
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/112-2',
            title: 'Natural Terracotta',
            availableForSale: true,
            price: { amount: '95.00', currencyCode: 'USD' },
            sku: 'AURA-COF-TER',
            quantityAvailable: 4,
            selectedOptions: [
              { name: 'Glaze Tone', value: 'Natural Terracotta' }
            ]
          }
        }
      ]
    },
    materials: 'Kyoto Stoneware, High-Borosilicate Thermal Glass.'
  }
];
