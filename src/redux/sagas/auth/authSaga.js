import { call, put, takeLatest } from "redux-saga/effects";
import { authActions } from "../../reducers/auth/authSlice";
import { AuthApi } from "../../../api/auth/AuthApi";

function* login(action) {
    try {
        const response = yield call(AuthApi.login, action.payload);
        yield put(authActions.success(response.data));
    } catch (error) {
           yield put(authActions.failed(error?.response?.data ?? error.message));
    }
}

function* refreshLogin(action) {
    try {
        const response = yield call(AuthApi.refresh_login, action.payload);
        yield put(authActions.success(response?.data));
    } catch (error) {
           yield put(authActions.failed(error?.response?.data ?? error.message));
    }
}


export default function* authSaga() {
    yield takeLatest(authActions.login.type, login);
    yield takeLatest(authActions.refreshLogin.type, refreshLogin);
}
