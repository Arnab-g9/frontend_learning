import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { fetchPostsAPI } from "./postsApi";

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (__, thunkAPI) => {
    try {
        const posts = await fetchPostsAPI();
        return posts;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message);
    }
})

const initialState = {
    posts: [],
    loading: false,
    error: null
}

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder.addCase(fetchPosts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message
            })
    }
})

export default postSlice.reducer; 