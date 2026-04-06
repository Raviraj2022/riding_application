import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (state, action) => {
      // console.log(action.payload);
     const { user, token, } = action.payload; 

  state.user = user;
  state.token = token;
  // console.log(token);

  if (token) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", user.id);
  }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    }
  }
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;