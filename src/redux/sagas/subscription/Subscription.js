import { call, put, takeLatest } from "redux-saga/effects";
import { SubscriptionApi } from "../../../api/subscription/SubscriptionApi";
import { SubscriptionAction } from "../../reducers/subscription/Subscription";

function* getAll(action) {
  try {
    const response = yield call(SubscriptionApi?.getAll, action.payload);
    yield put(SubscriptionAction.success(response));
  } catch (error) {
    yield put(SubscriptionAction.failed(error.response.data ? error.response.data : error.message));
  }
}
function* create(action) {
  try {
    const response = yield call(SubscriptionApi?.create, action.payload);
    yield put(SubscriptionAction.success(response));
    console.log(response)
  } catch (error) {
    yield put(SubscriptionAction.failed(error.response.data ? error.response.data : error.message));
    console.log(error.response.data)
  }
}
function* update(action) {
  try {
    const response = yield call(SubscriptionApi.update, action.payload);
    yield put(SubscriptionAction.success(response));
  } catch (error) {
    yield put(SubscriptionAction.failed(error.response.data ? error.response.data : error.message));
  }
}

function* deleteSubscription(action) {
  try {
    const response = yield call(SubscriptionApi.delete, action.payload);
    yield put(SubscriptionAction.success(response));
  } catch (error) {
    yield put(SubscriptionAction.failed(error.response.data ? error.response.data : error.message));
  }
}
export function* subscriptionSaga() {
  yield takeLatest(SubscriptionAction.getAll.type, getAll);
  yield takeLatest(SubscriptionAction.update.type, update);
  yield takeLatest(SubscriptionAction.create.type, create);
  yield takeLatest(SubscriptionAction.delete.type, deleteSubscription);
}
