import { createSlice } from "@reduxjs/toolkit";

///connecting everythig here
const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

       ///add to cart cart/addToCart
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.variantId === action.payload.variantId
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    ////cart/increaseQuantity
    increaseQuantity: (state, action) => {
  const item = state.items.find(
    (item) => item.variantId === action.payload
  );

  if (item) {
    item.quantity += 1;
  }
},

///cart/decreaseQuantity
decreaseQuantity: (state, action) => {
  const item = state.items.find(
    (item) => item.variantId === action.payload
  );

  if (item && item.quantity > 1) {
    item.quantity -= 1;
  }
},

///cart/removeFromCart
removeFromCart: (state, action) => {
  state.items = state.items.filter(
    (item) => item.variantId !== action.payload
  );
},
  },
});

export const {  addToCart,increaseQuantity,decreaseQuantity,removeFromCart,}=cartSlice.actions
export default cartSlice.reducer