import { call, put, takeLatest } from "redux-saga/effects"

import {
    fetchPostsRequest,
    fetchPostsSuccess,
    fetchPostsFailure,
    fetchPostDetailsRequest,
    fetchPostDetailsSuccess,
    fetchPostDetailsFailure
} from "./postsSagaSlice"

function* fetchPostsWorker() {
    try {
        const response = yield call(
            fetch,
            "https://jsonplaceholder.typicode.com/posts"
        )

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }
        const data = yield call([response, response.json]);

        yield put(fetchPostsSuccess(data));
    } catch (error) {
        yield put(fetchPostsFailure(error.message));
    }
}

export function* postsSaga() {
    yield takeLatest(
        fetchPostsRequest.type,
        fetchPostsWorker
    );
}