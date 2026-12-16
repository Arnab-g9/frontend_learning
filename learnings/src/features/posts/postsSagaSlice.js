import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    posts: [],
    selectedPost: null,

    loading: false,
    detailsLoading: false,
    error: null
}

const postsSlice = createSlice({
    name: "posts",
    initialState,

    reducers: {
        fetchPostsRequest: (state) => {
            state.loading = true;
            state.error = null;
        },

        fetchPostsSuccess: (state, action) => {
            state.loading = false,
                state.posts = action.payload
        },

        fetchPostsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        // Fetch single post
        fetchPostDetailsRequest: (state) => {
            state.detailsLoading = true;
            state.error = null;
        },

        fetchPostDetailsSuccess: (state, action) => {
            state.detailsLoading = false;
            state.selectedPost = action.payload;
        },

        fetchPostDetailsFailure: (state, action) => {
            state.detailsLoading = false;
            state.error = action.payload;
        }
    }
})

export const {
    fetchPostsRequest,
    fetchPostsSuccess,
    fetchPostsFailure,
    fetchPostDetailsRequest,
    fetchPostDetailsSuccess,
    fetchPostDetailsFailure
} = postsSlice.actions;

export default postsSlice.reducer;