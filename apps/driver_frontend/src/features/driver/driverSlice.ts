


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOnline: false,
  currentRide: null,
  incomingRide: null,
};

const driverSlice = createSlice({
  name: "driver",
  initialState,
  reducers: {
    setOnline: (state, action) => {
      state.isOnline = action.payload;
    },
    setIncomingRide: (state, action) => {
      state.incomingRide = action.payload;
    },
    acceptRide: (state) => {
      state.currentRide = state.incomingRide;
      state.incomingRide = null;
    },
    clearRide: (state) => {
      state.currentRide = null;
  }
}
});

export const { setOnline, setIncomingRide, acceptRide, clearRide } = driverSlice.actions;
export default driverSlice.reducer;