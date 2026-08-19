import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { MOCK_PRODUCTS, MOCK_COLLECTIONS } from './src/data/mockCatalog';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(helmet({
  contentSecurityPolicy: false, // Disabled to prevent Vite dev server issues
}));
app.use(cors());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', apiLimiter);

// In-memory active shopify configuration
const shopifyConfig = {
  storeDomain: process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, '').replace(/\/$/, '') || '',
  storefrontAccessToken: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() || '',
  apiVersion: process.env.SHOPIFY_API_VERSION || '2025-01',
};

// Log initial state
console.log(`[Shopify Headless] Initialized with Domain: ${shopifyConfig.storeDomain ? shopifyConfig.storeDomain : '(Demo Catalog Mode)'}`);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Shopify connection status & config
app.get('/api/shopify/status', (req, res) => {
  const isCustomConfigured = Boolean(shopifyConfig.storeDomain && shopifyConfig.storefrontAccessToken);
  res.json({
    isCustomConfigured,
    storeDomain: shopifyConfig.storeDomain || 'demo-store.myshopify.com',
    apiVersion: shopifyConfig.apiVersion,
    activeEngine: isCustomConfigured ? 'Live Shopify GraphQL Storefront API' : 'High-Performance Local GraphQL Mock Engine',
    productsCount: MOCK_PRODUCTS.length,
    collectionsCount: MOCK_COLLECTIONS.length
  });
});

// Shopify GraphQL Proxy
app.post('/api/shopify/graphql', async (req, res) => {
  const { query, variables } = req.body;
  const startTime = Date.now();

  if (shopifyConfig.storeDomain && shopifyConfig.storefrontAccessToken) {
    try {
      const response = await fetch(`https://${shopifyConfig.storeDomain}/api/${shopifyConfig.apiVersion}/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': shopifyConfig.storefrontAccessToken
        },
        body: JSON.stringify({ query, variables })
      });
      const data = await response.json();
      return res.json({
        ...data,
        _debug: {
          source: 'Live Shopify Storefront API',
          executionTimeMs: Date.now() - startTime,
          endpoint: `https://${shopifyConfig.storeDomain}/api/${shopifyConfig.apiVersion}/graphql.json`
        }
      });
    } catch (error: any) {
      console.error('[Shopify GraphQL Proxy Error]:', error);
      // Fallback to local data
    }
  }

  // Local GraphQL Mock Resolver for lightning-fast headless preview
  const queryStr = String(query || '');

  if (queryStr.includes('products(') || queryStr.includes('products {')) {
    return res.json({
      data: {
        products: {
          edges: MOCK_PRODUCTS.map(p => ({ node: p })),
          pageInfo: {
            hasNextPage: false,
            hasPreviousPage: false
          }
        }
      },
      _debug: {
        source: 'Headless Simulation Resolver (GraphQL Spec)',
        executionTimeMs: Date.now() - startTime,
        queryPreview: queryStr.slice(0, 100) + '...'
      }
    });
  }

  if (queryStr.includes('productByHandle') || queryStr.includes('product(')) {
    const handle = variables?.handle;
    const found = MOCK_PRODUCTS.find(p => p.handle === handle) || MOCK_PRODUCTS[0];
    return res.json({
      data: {
        product: found
      },
      _debug: {
        source: 'Headless Simulation Resolver (GraphQL Spec)',
        executionTimeMs: Date.now() - startTime
      }
    });
  }

  // Generic fallback
  res.json({
    data: {
      shop: {
        name: 'AURA Headless Atelier',
        primaryDomain: { host: 'aura-storefront.myshopify.com', url: 'https://aura-storefront.myshopify.com' }
      }
    },
    _debug: {
      source: 'Headless Mock Engine',
      executionTimeMs: Date.now() - startTime
    }
  });
});

// REST convenience endpoints for SSR / fast client fetching
app.get('/api/shopify/products', (req, res) => {
  const { category, search, sort, maxPrice, inStockOnly } = req.query;
  let products = [...MOCK_PRODUCTS];

  if (category && category !== 'all') {
    products = products.filter(p => p.category === category);
  }

  if (search) {
    const q = String(search).toLowerCase();
    products = products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (inStockOnly === 'true') {
    products = products.filter(p => p.availableForSale);
  }

  if (maxPrice) {
    const max = parseFloat(String(maxPrice));
    if (!isNaN(max)) {
      products = products.filter(p => parseFloat(p.priceRange.minVariantPrice.amount) <= max);
    }
  }

  if (sort) {
    if (sort === 'price-asc') {
      products.sort((a, b) => parseFloat(a.priceRange.minVariantPrice.amount) - parseFloat(b.priceRange.minVariantPrice.amount));
    } else if (sort === 'price-desc') {
      products.sort((a, b) => parseFloat(b.priceRange.minVariantPrice.amount) - parseFloat(a.priceRange.minVariantPrice.amount));
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
      products.sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0));
    }
  }

  res.json({
    products,
    total: products.length
  });
});

app.get('/api/shopify/products/:handle', (req, res) => {
  const handle = req.params.handle;
  const product = MOCK_PRODUCTS.find(p => p.handle === handle);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const related = MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);
  res.json({ product, related });
});

app.get('/api/shopify/collections', (req, res) => {
  res.json({ collections: MOCK_COLLECTIONS });
});

// Checkout generation mutation endpoint
app.post('/api/shopify/checkout', async (req, res) => {
  const { lineItems, discountCode, note, customAttributes } = req.body;

  if (!lineItems || !Array.isArray(lineItems) || lineItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty. Please add items to proceed.' });
  }

  // Calculate totals
  let subtotal = 0;
  for (const item of lineItems) {
    const price = parseFloat(item.price || '0');
    const quantity = parseInt(item.quantity || '1', 10);
    
    if (isNaN(price) || price < 0 || isNaN(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'Invalid price or quantity in line items.' });
    }
    subtotal += price * quantity;
  }

  const discountAmount = discountCode === 'WELCOME10' ? subtotal * 0.10 : discountCode === 'SUMMER20' ? subtotal * 0.20 : 0;
  const shipping = subtotal >= 150 ? 0 : 15.00;
  const tax = (subtotal - discountAmount) * 0.08;
  const total = Math.max(0, subtotal - discountAmount + shipping + tax);

  // If live Shopify credentials are provided, generate real Shopify Checkout URL
  if (shopifyConfig.storeDomain && shopifyConfig.storefrontAccessToken) {
    try {
      const checkoutMutation = `
        mutation cartCreate($input: CartInput!) {
          cartCreate(input: $input) {
            cart {
              id
              checkoutUrl
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
              }
            }
            userErrors {
              field
              message
            }
          }
        }
      `;

      const lines = lineItems.map((item: any) => ({
        merchandiseId: item.variantId,
        quantity: item.quantity
      }));

      const response = await fetch(`https://${shopifyConfig.storeDomain}/api/${shopifyConfig.apiVersion}/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': shopifyConfig.storefrontAccessToken
        },
        body: JSON.stringify({
          query: checkoutMutation,
          variables: { input: { lines, note } }
        })
      });

      const data = await response.json();
      if (data.data?.cartCreate?.cart?.checkoutUrl) {
        return res.json({
          checkoutUrl: data.data.cartCreate.cart.checkoutUrl,
          cartId: data.data.cartCreate.cart.id,
          isLiveShopifyCheckout: true
        });
      }
    } catch (err) {
      console.warn('[Shopify Checkout Live Fail, Falling back to instant checkout URL]:', err);
    }
  }

  // Generate standard Shopify web checkout URL format
  const variantParam = lineItems.map((item: any) => `${item.variantId.split('/').pop() || 'item'}:${item.quantity}`).join(',');
  const simulatedDomain = shopifyConfig.storeDomain || 'checkout.aura-storefront.myshopify.com';
  const checkoutUrl = `https://${simulatedDomain}/cart/${variantParam}?channel=buy_button${discountCode ? `&discount=${discountCode}` : ''}`;
  const checkoutId = `gid://shopify/Checkout/${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 7)}`;

  res.json({
    checkoutUrl,
    checkoutId,
    isLiveShopifyCheckout: Boolean(shopifyConfig.storeDomain && shopifyConfig.storefrontAccessToken),
    summary: {
      subtotal: subtotal.toFixed(2),
      discount: discountAmount.toFixed(2),
      shipping: shipping.toFixed(2),
      tax: tax.toFixed(2),
      total: total.toFixed(2),
      currency: 'USD',
      itemCount: lineItems.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0)
    }
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Headless Shopify Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
