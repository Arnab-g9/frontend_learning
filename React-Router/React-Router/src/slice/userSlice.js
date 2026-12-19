import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUserAPI } from "../services/userAPI";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async (_, thunkAPI) => {
    try {
        const users = await fetchUserAPI();
        console.log("This is users inside the thunk api call >>>", users)
        return users;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message);
    }
})

const initialState = {
    users: [],
    loading: false,
    error: null
}

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder.addCase(fetchUsers.pending, (state) => {
            state.loading = true,
                state.error = null;
        }).addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false,
                state.users = action.payload
        }).addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || action.error.message
        })
    }
})

export default userSlice.reducer;