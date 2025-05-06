/* eslint-disable no-irregular-whitespace */
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

const Users = createSlice({
    name: "users",
    initialState,
    reducers: {
        getAll: (state) => {
            console.log("called here1")
            state.isFetching = true;
        },
        singleGet: (state) => {
            state.isFetching = true;
        },
        success: (state, action) => {
            state.data = action.payload.data;
            state.isFetching = false;
        },
        failed: (state, action) => {
            state.data = action.payload;
            state.isFetching = false;
        },
        reset: (state) => {
            Object.assign(state, initialState);
        },
        clearMessage: (state) => {
            state.data.message = null;
        }
    }
});

export const UsersAction = Users.actions;
export const UsersReducers = Users.reducer;