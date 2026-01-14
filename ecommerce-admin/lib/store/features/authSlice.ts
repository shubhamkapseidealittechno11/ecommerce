import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  user: {
    name: string;
    email: string;
  } | null;
  token: string | null;
}

// Initial state
const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ user: { name: string; email: string }; token: string }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      
      // Persist to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth', JSON.stringify(action.payload));
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      
      // Remove from localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth');
      }
    },
    // Action to rehydrate state from localStorage
    restoreAuth: (state) => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('auth');
            if (stored) {
                const { user, token } = JSON.parse(stored);
                state.isAuthenticated = true;
                state.user = user;
                state.token = token;
            }
        }
    }
  },
});

export const { login, logout, restoreAuth } = authSlice.actions;
export default authSlice.reducer;
