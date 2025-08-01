import { createSlice } from "@reduxjs/toolkit";
import {
  fetchTable,
  createTable,
  updateTable,
  deleteTable,
} from "./tableApi";

const tableSlice = createSlice({
  name: "table",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTable.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTable.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchTable.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(deleteTable.fulfilled, (state, action) => {
        const id = action.payload;
        state.data = state.data.filter((user) => user.id !== id);
      });
  },
});

export default tableSlice.reducer;
