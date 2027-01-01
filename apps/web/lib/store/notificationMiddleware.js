import { showNotification } from "./notificationSlice";

const notificationMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (action.type === "cart/addToCart") {
    store.dispatch(
      showNotification({
        message: `${action.payload.name} added to your bag`,
        type: "success",
      })
    );
  }

  if (action.type === "cart/removeFromCart") {
    store.dispatch(
      showNotification({
        message: "Product removed from your bag",
        type: "info",
      })
    );
  }

  return result;
};

export default notificationMiddleware;