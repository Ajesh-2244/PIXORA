
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../slices/productsSlice";
import cartReducer from "../slices/cartSlice";
import wishlistReducer from "../slices/wishlistSlice";
import authReducer from "../slices/authSlice";

const getSavedData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
  },

  preloadedState: {
    cart: {
      cartItems: getSavedData("cart"),
    },
    wishlist: {
      wishlistItems: getSavedData("wishlist"),
    },
  },
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.cartItems)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(state.wishlist.wishlistItems)
  );
});

export default store;
