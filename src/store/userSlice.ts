import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  name: "Ganapathi",
  email: "ganapathi@gmail.com",
  age: 40
};

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {
    updateName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },

    updateEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    }
  }
});

export const { updateName, updateEmail } = userSlice.actions;

export default userSlice.reducer;