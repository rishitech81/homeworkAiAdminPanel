import { call, put, takeLatest } from "redux-saga/effects";
import { SubjectsApi } from "../../../api/subjects/SubjectsApi";
import { SubjectsAction } from "../../reducers/subjects/Subjects";

function* getAll(action) {
    try {
        const response = yield call(SubjectsApi?.getAll, action.payload);
        yield put(SubjectsAction.success(response));
    } catch (error) {
        yield put(SubjectsAction.failed(error.response.data ? error.response.data : error.message));
    }
}
function* create(action) {
    try {
        const response = yield call(SubjectsApi?.create, action.payload);
        yield put(SubjectsAction.success(response));
    } catch (error) {
        yield put(SubjectsAction.failed(error.response.data ? error.response.data : error.message));
    }
}
function* update(action) {
    try {
        const response = yield call(SubjectsApi?.update, action.payload);
        yield put(SubjectsAction.success(response));
    } catch (error) {
        yield put(SubjectsAction.failed(error.response.data ? error.response.data : error.message));
    }
}
export function* subjectsSaga() {
    yield takeLatest(SubjectsAction.create.type, create);
    yield takeLatest(SubjectsAction.update.type, update);
    yield takeLatest(SubjectsAction.getAll.type, getAll);

}
