import { configureStore } from "@reduxjs/toolkit";
import rideReducer from "../features/ride/rideSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    ride: rideReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;