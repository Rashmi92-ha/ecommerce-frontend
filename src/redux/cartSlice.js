import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as cartService from "../services/cartService";
import { logout } from "./authSlice";

// Every cart API returns { data: { items, totalItems, totalPrice } }
const createCartThunk = (type, serviceFn) =>
  createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try {
      const res = await serviceFn(arg);
      return res.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  });

export const fetchCart = createCartThunk("cart/fetch", cartService.getCart);
export const addToCart = createCartThunk("cart/add", cartService.addItem);
export const updateCartItem = createCartThunk(
  "cart/update",
  cartService.updateItem,
);
export const removeCartItem = createCartThunk(
  "cart/remove",
  cartService.removeItem,
);
export const clearCart = createCartThunk("cart/clear", cartService.clearCart);

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  loaded: false, // has the cart been fetched at least once?
  error: null, // fetch error message
  updatingId: null, // product id (or "all") currently being changed
};

// Which product is this request about?
const argToId = (arg) =>
  typeof arg === "string" ? arg : (arg?.productId ?? "all");

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        Object.assign(state, action.payload, { loaded: true, error: null });
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loaded = true;
        state.error = action.payload?.message || "Could not load your cart";
      })
      // Logging out empties the cart in memory
      .addCase(logout, () => initialState);

    // The four change-the-cart actions behave the same way
    [addToCart, updateCartItem, removeCartItem, clearCart].forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state, action) => {
          state.updatingId = argToId(action.meta.arg);
        })
        .addCase(thunk.fulfilled, (state, action) => {
          Object.assign(state, action.payload, { updatingId: null });
        })
        .addCase(thunk.rejected, (state) => {
          state.updatingId = null;
        });
    });
  },
});

export default cartSlice.reducer;
