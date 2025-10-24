import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
};

const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      // logic for updating the state
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { loginSuccess, logout } = AuthSlice.actions;
// reducer goes to the store
export default AuthSlice.reducer;
