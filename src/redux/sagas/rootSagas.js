import { all } from "redux-saga/effects";
import authSaga from "./auth/authSaga";
import { subscriptionSaga } from "./subscription/Subscription";
import { usersSaga } from "./users/Users";
import { promptsSaga } from "./prompts/Prompts";
import { subjectsSaga } from "./subjects/Subjects";
import { dynamicContentsSaga } from "./dynamicContents/DynamicContents";


export function* rootSagas() {
    yield all([
        authSaga(),
        subscriptionSaga(),
        usersSaga(),
        promptsSaga(),
        subjectsSaga(),
        dynamicContentsSaga(),
    ])
}