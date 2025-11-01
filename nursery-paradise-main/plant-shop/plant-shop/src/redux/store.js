import { configureStore, createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: {}, totalQuantity: 0, totalPrice: 0 },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      if (!state.items[item.id]) {
        state.items[item.id] = { ...item, quantity: 1 };
      } else {
        state.items[item.id].quantity += 1;
      }
      state.totalQuantity += 1;
      state.totalPrice += item.price;
    },
    increase: (state, action) => {
      const id = action.payload;
      state.items[id].quantity += 1;
      state.totalQuantity += 1;
      state.totalPrice += state.items[id].price;
    },
    decrease: (state, action) => {
      const id = action.payload;
      if (state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
        state.totalQuantity -= 1;
        state.totalPrice -= state.items[id].price;
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      state.totalQuantity -= state.items[id].quantity;
      state.totalPrice -= state.items[id].price * state.items[id].quantity;
      delete state.items[id];
    },
    clearCart: (state) => {
      state.items = {};
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, increase, decrease, removeItem, clearCart } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
