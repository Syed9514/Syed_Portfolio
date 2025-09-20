import { configureStore } from '@reduxjs/toolkit';
import themeReducer from '../Redux/themeSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});
