import { createSlice } from "@reduxjs/toolkit";

// Check if user is already logged in from localStorage
const savedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
  user: savedUser || null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Register a new user
    register: (state, action) => {
      // Get existing users from localStorage or empty array
      const users = JSON.parse(localStorage.getItem("users")) || [];
      users.push(action.payload);

      // Set the logged-in user in state
      state.user = action.payload;

      // Save updated users array in localStorage
      localStorage.setItem("users", JSON.stringify(users));
    },

    // Login user
    login: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    // Logout user
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
  },
});

export const { register, login, logout } = userSlice.actions;
export default userSlice.reducer;
