/* eslint-disable no-irregular-whitespace */
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

const Subjects = createSlice({
    name: "subjects",
    initialState,
    reducers: {
        getAll: (state) => {
            state.isFetching = true
        },
        // get: (state) => {
        //     state.isFetching = true
        // },
        create: (state) => {
            console.log("called")
            state.isFetching = true
        },
        update: (state) => {
            state.isFetching = true
        },
        delete: (state) => {
            state.isFetching = true
        },
        success: (state, action) => {
            state.data = action.payload.data
            state.isFetching = false
        },
        failed: (state, action) => {
            state.data = action.payload
            state.isFetching = false
        },
        reset: (state) => {
            Object.assign(state, initialState)
        },
        clearMessage: (state) => {
            state.data.message = null
        }
    }
})
export const SubjectsAction = Subjects.actions;
export const SubjectsReducers = Subjects.reducer;