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
// function* publicLogin(action) {
//     try {
//         const response = yield call(AuthApi.publicLogin, action.payload);
//         yield put(authActions.success(response.data));
//     } catch (error) {
//         yield put(authActions.failed(error?.response?.data ?? error.message));
//     }
// }
// function* publicRefreshLogin(action) {
//     try {
//         const response = yield call(AuthApi.public_refresh_login, action.payload);
//         yield put(authActions.success(response?.data));
//     } catch (error) {
//            yield put(authActions.failed(error?.response?.data ?? error.message));
//     }
// }
function* refreshLogin(action) {
    try {
        const response = yield call(AuthApi.refresh_login, action.payload);
        yield put(authActions.success(response?.data));
    } catch (error) {
           yield put(authActions.failed(error?.response?.data ?? error.message));
    }
}
// function* updatePassword(action) {
//     try {
//         const response = yield call(AuthApi.update_password, action.payload);
//         yield put(authActions.success(response));
//     } catch (error) {
//         yield put(authActions.failed(error?.response?.data ?? error.message));
//     }
// }

// function* updateProfile(action) {
//     try {
//         const response = yield call(AuthApi.update_profile, action.payload);
//         yield put(authActions.update_success(response));
//     } catch (error) {
//         yield put(authActions.failed(error.response.data ? error.response.data : error.message));
//     }
// }
// function* updatePublicProfile(action) {
//     try {
//         const response = yield call(AuthApi.update_public_profile, action.payload);
//         yield put(authActions.update_success(response));
//     } catch (error) {
//         yield put(authActions.failed(error.response.data ? error.response.data : error.message));
//     }
// }
// function* updatePublicPassword(action) {
//     try {
//         const response = yield call(AuthApi.public_update_password, action.payload);
//         yield put(authActions.success(response));
//     } catch (error) {
//         yield put(authActions.failed(error?.response?.data ?? error.message));
//     }
// }

export default function* authSaga() {
    yield takeLatest(authActions.login.type, login);
    // yield takeLatest(authActions.publicLogin.type, publicLogin);
    // yield takeLatest(authActions.publicRefreshLogin.type, publicRefreshLogin);
    yield takeLatest(authActions.refreshLogin.type, refreshLogin);
    // yield takeLatest(authActions.updatePassword.type, updatePassword);
    // yield takeLatest(authActions.updateProfile.type, updateProfile);
    // yield takeLatest(authActions.updatePublicProfile.type, updatePublicProfile);
    // yield takeLatest(authActions.updatePublicPassword.type, updatePublicPassword);
}
