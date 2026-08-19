import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Product, ProductVariant } from '../types/shopify';

export interface CartItem {
  lineId: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  selectedOptions: { name: string; value: string }[];
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'promo' | 'cart';
  image?: string;
}

interface ShopifyCartContextType {
  items: CartItem[];
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  discountCode: string;
  discountPercentage: number;
  applyDiscount: (code: string) => { success: boolean; message: string };
  removeDiscount: () => void;
  orderNote: string;
  setOrderNote: (note: string) => void;
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  taxAmount: number;
  total: number;
  totalQuantity: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  freeShippingProgress: number;
  hasFreeShipping: boolean;
  isCheckingOut: boolean;
  createCheckout: () => Promise<{ checkoutUrl: string; isLive: boolean; error?: string }>;
  toasts: ToastNotification[];
  removeToast: (id: string) => void;
  showToast: (message: string, type?: 'success' | 'info' | 'promo' | 'cart', image?: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 150; // $150 USD
const STANDARD_SHIPPING_FEE = 15.00;
const ESTIMATED_TAX_RATE = 0.08; // 8%

const ShopifyCartContext = createContext<ShopifyCartContextType | undefined>(undefined);

export const ShopifyCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aura_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState<string>(() => localStorage.getItem('aura_discount_code') || '');
  const [discountPercentage, setDiscountPercentage] = useState<number>(() => {
    const saved = localStorage.getItem('aura_discount_pct');
    return saved ? parseFloat(saved) : 0;
  });
  const [orderNote, setOrderNoteState] = useState<string>(() => localStorage.getItem('aura_order_note') || '');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  
  const previousFreeShippingRef = useRef<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('aura_cart_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('aura_discount_code', discountCode);
    localStorage.setItem('aura_discount_pct', discountPercentage.toString());
  }, [discountCode, discountPercentage]);

  const setOrderNote = (note: string) => {
    setOrderNoteState(note);
    localStorage.setItem('aura_order_note', note);
  };

  const showToast = (message: string, type: 'success' | 'info' | 'promo' | 'cart' = 'success', image?: string) => {
    const id = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
    const newToast: ToastNotification = { id, message, type, image };
    setToasts(prev => [...prev.slice(-3), newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => {
    const unitPrice = parseFloat(item.variant.price.amount) || 0;
    return acc + unitPrice * item.quantity;
  }, 0);

  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);
  const discountAmount = subtotal * (discountPercentage / 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD && items.length > 0;
  const shippingAmount = items.length === 0 ? 0 : hasFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const taxAmount = (subtotal - discountAmount) * ESTIMATED_TAX_RATE;
  const total = Math.max(0, subtotal - discountAmount + shippingAmount + taxAmount);

  // Confetti trigger when crossing free shipping threshold
  useEffect(() => {
    if (hasFreeShipping && !previousFreeShippingRef.current && items.length > 0) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#6366f1']
        });
        showToast('🎉 You unlocked Free Express Worldwide Shipping!', 'promo');
      } catch (e) {
        // ignore confetti errors
      }
    }
    previousFreeShippingRef.current = hasFreeShipping;
  }, [hasFreeShipping, items.length]);

  const addItem = (product: Product, variant: ProductVariant, quantity = 1) => {
    const lineId = `${product.id}__${variant.id}`;
    const imgUrl = variant.image?.url || product.images.edges[0]?.node?.url;

    setItems(prev => {
      const existingIdx = prev.findIndex(item => item.lineId === lineId);
      if (existingIdx >= 0) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            lineId,
            product,
            variant,
            quantity,
            selectedOptions: variant.selectedOptions || []
          }
        ];
      }
    });

    showToast(`Added ${quantity}x "${product.title}" (${variant.title}) to your bag`, 'cart', imgUrl);
  };

  const updateQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(lineId);
      return;
    }
    setItems(prev =>
      prev.map(item => (item.lineId === lineId ? { ...item, quantity } : item))
    );
  };

  const removeItem = (lineId: string) => {
    const itemToRemove = items.find(i => i.lineId === lineId);
    setItems(prev => prev.filter(item => item.lineId !== lineId));
    if (itemToRemove) {
      showToast(`Removed "${itemToRemove.product.title}" from bag`, 'info');
    }
  };

  const clearCart = () => {
    setItems([]);
  };

  const applyDiscount = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      return { success: false, message: 'Please enter a discount code' };
    }

    if (trimmed === 'WELCOME10') {
      setDiscountCode(trimmed);
      setDiscountPercentage(10);
      showToast('Code WELCOME10 applied (10% OFF entire order)', 'promo');
      return { success: true, message: '10% discount applied!' };
    } else if (trimmed === 'SUMMER20' || trimmed === 'AURA20') {
      setDiscountCode(trimmed);
      setDiscountPercentage(20);
      showToast(`Code ${trimmed} applied (20% OFF entire order)`, 'promo');
      return { success: true, message: '20% VIP discount applied!' };
    } else if (trimmed === 'FREESHIP') {
      setDiscountCode(trimmed);
      setDiscountPercentage(0);
      showToast('Free shipping code applied!', 'promo');
      return { success: true, message: 'Free shipping applied!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try WELCOME10 or SUMMER20' };
    }
  };

  const removeDiscount = () => {
    setDiscountCode('');
    setDiscountPercentage(0);
    showToast('Promo code removed', 'info');
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen(prev => !prev);

  const createCheckout = async (): Promise<{ checkoutUrl: string; isLive: boolean; error?: string }> => {
    if (items.length === 0) {
      return { checkoutUrl: '', isLive: false, error: 'Your bag is empty.' };
    }

    setIsCheckingOut(true);

    try {
      const lineItemsPayload = items.map(item => ({
        variantId: item.variant.id,
        quantity: item.quantity,
        title: item.product.title,
        variantTitle: item.variant.title,
        price: item.variant.price.amount,
      }));

      const res = await fetch('/api/shopify/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lineItems: lineItemsPayload,
          discountCode,
          note: orderNote,
        }),
      });

      const data = await res.json();
      setIsCheckingOut(false);

      if (!res.ok || !data.checkoutUrl) {
        throw new Error(data.error || 'Failed to generate checkout session');
      }

      return {
        checkoutUrl: data.checkoutUrl,
        isLive: Boolean(data.isLiveShopifyCheckout),
      };
    } catch (err: any) {
      setIsCheckingOut(false);
      return {
        checkoutUrl: '',
        isLive: false,
        error: err.message || 'Unable to connect to checkout service',
      };
    }
  };

  return (
    <ShopifyCartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        discountCode,
        discountPercentage,
        applyDiscount,
        removeDiscount,
        orderNote,
        setOrderNote,
        subtotal,
        discountAmount,
        shippingAmount,
        taxAmount,
        total,
        totalQuantity,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        remainingForFreeShipping,
        freeShippingProgress,
        hasFreeShipping,
        isCheckingOut,
        createCheckout,
        toasts,
        removeToast,
        showToast,
      }}
    >
      {children}
    </ShopifyCartContext.Provider>
  );
};

export const useShopifyCart = () => {
  const context = useContext(ShopifyCartContext);
  if (!context) {
    throw new Error('useShopifyCart must be used within a ShopifyCartProvider');
  }
  return context;
};
