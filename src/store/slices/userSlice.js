import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
  name: 'Agent NeoCare',
  avatar: 'https://i.pravatar.cc/150?img=1',
 },  
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setAvatar: (state, action) => {
      state.avatar = action.payload;
    },
  },
});

export const { setName, setAvatar } = userSlice.actions;
export default userSlice.reducer;