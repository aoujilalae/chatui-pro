import { createSlice } from '@reduxjs/toolkit';

const historySlice = createSlice({
  name: 'history',
  initialState: { sessions: [] },
  reducers: {
    saveSession: (state, action) => {
      state.sessions.unshift(action.payload); // plus récent en premier
    },
    clearHistory: (state) => {
      state.sessions = [];
    },
  },
});

export const { saveSession, clearHistory } = historySlice.actions;
export default historySlice.reducer;