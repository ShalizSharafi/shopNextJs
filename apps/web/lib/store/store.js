//redux
/// we configured the store here


//- cartReducer is the reducer we exported from cartSlice.js.
// - cart is the key under which Redux stores the cart state.



import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import cartReducer from "./cartSlice";

const rootReducer = combineReducers({
  bag: cartReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["bag"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);




// Then bag points to the state managed by cartReducer, which starts with the initialState we defined in cartSlice.js.

// state.bag.items
// - state = the entire Redux state.
// - cart = the cart section.
// - items = the array inside that section.