import { configureStore } from "@reduxjs/toolkit";
import driverReducer from "../features/driver/driverSlice";
import authReducer from "../features/auth/authSlice"

export const store = configureStore({
  reducer: {
    driver: driverReducer,
    auth: authReducer

  },
});

// ✅ Types (VERY IMPORTANT)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;