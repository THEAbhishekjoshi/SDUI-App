import { create } from 'zustand';

interface CartState {
    cart: Record<string, number>;
    addToCart: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    getCartCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    cart: {},

    addToCart: (productId) =>
        set((state) => ({
            cart: {
                ...state.cart,
                [productId]: (state.cart[productId] || 0) + 1,
            },
        })),

    removeFromCart: (productId) =>
        set((state) => {
            const currentQty = state.cart[productId] || 0;
            const newCart = { ...state.cart };

            if (currentQty <= 1) {
                delete newCart[productId];
            } else {
                newCart[productId] = currentQty - 1;
            }

            return { cart: newCart };
        }),

    getCartCount: () => {
        return Object.values(get().cart).reduce((sum, qty) => sum + qty, 0);
    },
}))