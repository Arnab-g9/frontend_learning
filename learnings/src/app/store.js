import { configureStore } from "@reduxjs/toolkit";
import { createSagaMiddleware } from "redux-saga";

import userReducer from "../features/users/userSlice";
import postReducer from "../features/posts/postsSlice"
import postsSagaReducer from "../features/posts/postsSagaSlice";
import { postsSaga } from "../features/posts/postsSaga"

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
    reducer: {
        users: userReducer,
        // posts: postReducer
        posts: postsSagaReducer
    },

    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware({
            thunk: false,
        }).concat(sagaMiddleware);
    }
});

// Run saga

sagaMiddleware.run(postsSaga);

export default store;