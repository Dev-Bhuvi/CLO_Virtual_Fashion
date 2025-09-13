import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch data from provided API
export const fetchAllContents = createAsyncThunk('content/fetchAll', async () => {
  const res = await fetch('https://closet-recruiting-api.azurewebsites.net/api/data');
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
});

const contentSlice = createSlice({
  name: 'content',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllContents.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchAllContents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchAllContents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export default contentSlice.reducer;