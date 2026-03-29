import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Simulating dummy login state
  isAuthenticated: true, 
  user: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://i.pravatar.cc/150?u=johndoe'
  },
  role: 'user', // Can be 'admin' or 'user' to showcase role-based UI
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.role = action.payload.role || 'user';
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = 'user';
    },
  },
});

export const { login, logout } = authSlice.actions;

export const selectAuth = (state) => state.auth;

export default authSlice.reducer;
