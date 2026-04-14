// import { create } from "zustand";

// export const useCart = create((set) => ({
//   cartItems: [],

//   addToCart: (product) =>
//     set((state) => {
//       const exist = state.cartItems.find(
//         (item) => item.productId === product.productId
//       );

//       if (exist) {
//         return {
//           cartItems: state.cartItems.map((item) =>
//             item.productId === product.productId
//               ? { ...item, quantity: item.quantity + 1 }
//               : item
//           ),
//         };
//       }

//       return {
//         cartItems: [...state.cartItems, { ...product, quantity: 1 }],
//       };
//     }),

//   removeFromCart: (productId) =>
//     set((state) => ({
//       cartItems: state.cartItems.filter(
//         (item) => item.productId !== productId
//       ),
//     })),

//   clearCart: () => set({ cartItems: [] }),
// }));


import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCart = create(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (product) => {
        const items = get().cartItems;

        const exist = items.find(
          (i) => i.productId === product.productId
        );

        if (exist) {
          set({
            cartItems: items.map((i) =>
              i.productId === product.productId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({
            cartItems: [
              ...items,
              { ...product, quantity: 1 },
            ],
          });
        }
      },

      increaseQty: (id) => {
        set({
          cartItems: get().cartItems.map((i) =>
            i.productId === id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        });
      },

      decreaseQty: (id) => {
        set({
          cartItems: get().cartItems.map((i) =>
            i.productId === id
              ? {
                  ...i,
                  quantity: Math.max(1, i.quantity - 1),
                }
              : i
          ),
        });
      },

      removeFromCart: (id) => {
        set({
          cartItems: get().cartItems.filter(
            (i) => i.productId !== id
          ),
        });
      },

      clearCart: () => set({ cartItems: [] }),

      setCartFromStorage: () => {},
    }),
    {
      name: "cart-storage",
    }
  )
);