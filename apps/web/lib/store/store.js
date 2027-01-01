//redux
/// we configured the store here
 import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

//- cartReducer is the reducer we exported from cartSlice.js.
// - cart is the key under which Redux stores the cart state.

export const store = configureStore({
  reducer: {
       bag: cartReducer,
  },
});


// Then bag points to the state managed by cartReducer, which starts with the initialState we defined in cartSlice.js.

// state.bag.items
// - state = the entire Redux state.
// - cart = the cart section.
// - items = the array inside that section.