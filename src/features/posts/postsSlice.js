import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchPostsAPI } from './postsApi'

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, thunkAPI) => {
    try {
      return await fetchPostsAPI()
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : String(error),
      )
    }
  },
)

const initialState = {
  posts: [],
  loading: false,
  error: null,
}

const postSlice = createSlice({
  name: 'postsThunkDemo',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        state.posts = action.payload
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || action.error.message
      })
  },
})

export default postSlice.reducer
