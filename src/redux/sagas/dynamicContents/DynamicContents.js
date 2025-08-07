import { call, put, takeLatest } from "redux-saga/effects";
import { DynamicContentsAction } from "../../reducers/dynamicContents/dynamicContentSlice";
import { DynamicContentApi } from "../../../api/dynamicContents/DynamicContentApi";

function* getAll(action) {
     console.log('calling here')
    try {
        const response = yield call(DynamicContentApi.getAll, action.payload);
        yield put(DynamicContentsAction.success(response));
    } catch (error) {
        yield put(DynamicContentsAction.failed(error.response.data ? error.response.data : error.message));
    }
}

export function* dynamicContentsSaga() {
    yield takeLatest(DynamicContentsAction.getAll.type, getAll);

}
