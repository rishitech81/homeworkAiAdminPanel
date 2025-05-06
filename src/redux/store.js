import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { rootReducers } from './reducers/rootReducers';
import { rootSagas } from './sagas/rootSagas';

const sagaMiddleware = createSagaMiddleware();


export const store = configureStore({
  reducer: rootReducers,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({serializableCheck:false}).concat(sagaMiddleware)
});

sagaMiddleware.run(rootSagas);