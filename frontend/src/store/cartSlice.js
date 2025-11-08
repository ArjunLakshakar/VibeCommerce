import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "../api/client";

// --- API Calls ---
export const fetchCart = createAsyncThunk("cart/fetch", async () => (await client.get("/api/cart")).data);
export const addToCart = createAsyncThunk("cart/add", async (data) => (await client.post("/api/cart", data)).data);
export const removeFromCart = createAsyncThunk("cart/remove", async (id) => (await client.delete(`/api/cart/${id}`)).data);
export const updateQty = createAsyncThunk("cart/updateQty", async (data) => (await client.patch(`/api/cart/${data.id}`, { qty: data.qty })).data);
export const checkout = createAsyncThunk("cart/checkout", async (data) => (await client.post("/api/checkout", data)).data);

// --- Slice ---
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    total: 0,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    const updateState = (state, payload) => {
      state.items = payload.items || [];
      state.total = payload.total || 0;
    };

    builder
      .addCase(fetchCart.pending, (state) => { state.status = "loading"; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        updateState(state, action.payload);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addToCart.fulfilled, (state, action) => updateState(state, action.payload))
      .addCase(removeFromCart.fulfilled, (state, action) => updateState(state, action.payload))
      .addCase(updateQty.fulfilled, (state, action) => updateState(state, action.payload))
      .addCase(checkout.fulfilled, (state) => {
        state.items = [];
        state.total = 0;
      });
  },
});

export default cartSlice.reducer;
