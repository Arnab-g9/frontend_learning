import { configureStore } from '@reduxjs/toolkit'
import { createSagaMiddleware } from 'redux-saga'
import userReducer from '../features/users/userSlice'
import postsSagaReducer from '../features/posts/postsSagaSlice'
import { postsSaga } from '../features/posts/postsSaga'

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: {
    users: userReducer,
    posts: postsSagaReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(postsSaga)

export default store
