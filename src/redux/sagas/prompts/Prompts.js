import { call, put, takeLatest } from "redux-saga/effects";
import { PromptsApi } from "../../../api/propmts/PromptsApi";
import { PromptsAction } from "../../reducers/prompts/Prompts";

function* getAll(action) {
  try {
    const response = yield call(PromptsApi?.getAll, action.payload);
    yield put(PromptsAction.success(response));
  } catch (error) {
    yield put(PromptsAction.failed(error.response.data ? error.response.data : error.message));
  }
}
function* get(action) {
  try {
    const response = yield call(PromptsApi?.getPrompt, action.payload);
    yield put(PromptsAction.success(response));
  } catch (error) {
    yield put(PromptsAction.failed(error.response.data ? error.response.data : error.message));
  }
}
export function* promptsSaga() {
  yield takeLatest(PromptsAction.getAll.type, getAll);
  yield takeLatest(PromptsAction.get.type, get);
}
