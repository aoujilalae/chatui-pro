import { createSlice } from '@reduxjs/toolkit';

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    darkMode: true,
    notifications: true,
    soundEnabled: false,
    language: 'fr',
  },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
    toggleSound: (state) => {
      state.soundEnabled = !state.soundEnabled;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
  },
});

export const { toggleDarkMode, setDarkMode, toggleNotifications, toggleSound, setLanguage } = settingsSlice.actions;
export default settingsSlice.reducer;