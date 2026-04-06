import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "IDLE", // SEARCHING, ASSIGNED
  driver: null,
  driverLocation: null,
};

const rideSlice = createSlice({
  name: "ride",
  initialState,
  reducers: {
    setSearching: (state) => {
      state.status = "SEARCHING";
    },
    setAssigned: (state, action) => {
      state.status = "ASSIGNED";
      state.driver = action.payload;
    },
    updateDriverLocation: (state, action) => {
      state.driverLocation = action.payload;
    },
  },
});

export const {
  setSearching,
  setAssigned,
  updateDriverLocation,
} = rideSlice.actions;

export default rideSlice.reducer;