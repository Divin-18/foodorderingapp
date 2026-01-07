import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, Size, Addon } from '@/types';

interface CartStore {
  items: CartItem[];
  addItem: (menuItem: MenuItem, quantity?: number, size?: Size, addons?: Addon[]) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

const TAX_RATE = 0.08; // 8% tax
const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 35;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (menuItem: MenuItem, quantity = 1, size?: Size, addons?: Addon[]) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          (item) =>
            item.menuItem._id === menuItem._id &&
            item.selectedSize?.name === size?.name &&
            JSON.stringify(item.selectedAddons) === JSON.stringify(addons)
        );

        if (existingItemIndex > -1) {
          const newItems = [...items];
          newItems[existingItemIndex].quantity += quantity;
          newItems[existingItemIndex].subtotal = calculateSubtotal(
            menuItem,
            newItems[existingItemIndex].quantity,
            size,
            addons
          );
          set({ items: newItems });
        } else {
          const subtotal = calculateSubtotal(menuItem, quantity, size, addons);
          set({
            items: [
              ...items,
              {
                menuItem,
                quantity,
                selectedSize: size,
                selectedAddons: addons,
                subtotal,
              },
            ],
          });
        }
      },

      removeItem: (menuItemId: string) => {
        set({
          items: get().items.filter((item) => item.menuItem._id !== menuItemId),
        });
      },

      updateQuantity: (menuItemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(menuItemId);
          return;
        }

        const items = get().items.map((item) => {
          if (item.menuItem._id === menuItemId) {
            return {
              ...item,
              quantity,
              subtotal: calculateSubtotal(
                item.menuItem,
                quantity,
                item.selectedSize,
                item.selectedAddons
              ),
            };
          }
          return item;
        });

        set({ items });
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.subtotal, 0);
      },

      getTax: () => {
        return get().getSubtotal() * TAX_RATE;
      },

      getDeliveryFee: () => {
        const subtotal = get().getSubtotal();
        return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
      },

      getTotal: () => {
        return get().getSubtotal() + get().getTax() + get().getDeliveryFee();
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

function calculateSubtotal(
  menuItem: MenuItem,
  quantity: number,
  size?: Size,
  addons?: Addon[]
): number {
  let basePrice = size ? size.price : menuItem.price;
  const addonsPrice = addons?.reduce((sum, addon) => sum + addon.price, 0) || 0;
  return (basePrice + addonsPrice) * quantity;
}
