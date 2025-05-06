import { call, put, takeLatest } from "redux-saga/effects";
import { UsersApi } from "../../../api/users/UsersApi";
import { UsersAction } from "../../reducers/users/Users";

function* getAll(action) {
  try {
    console.log("calledHere2")
    const response = yield call(UsersApi.getAll, action.payload);
    yield put(UsersAction.success(response));
  } catch (error) {
    yield put(UsersAction.failed(
      error.response?.data ? error.response.data : error.message
    ));
  }
}

function* singleGet(action) {
  try {
    const response = yield call(UsersApi.singleGet, action.payload);
    yield put(UsersAction.success(response));
  } catch (error) {
    yield put(UsersAction.failed(
      error.response?.data ? error.response.data : error.message
    ));
  }
}

export function* usersSaga() {
  yield takeLatest(UsersAction.getAll.type, getAll);
  yield takeLatest(UsersAction.singleGet.type, singleGet);
}