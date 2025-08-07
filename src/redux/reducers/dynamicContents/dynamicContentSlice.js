/* eslint-disable no-irregular-whitespace */
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

const DynamicContents = createSlice({
    name: "dynamic_contents",
    initialState,
    reducers: {
        getAll: (state) => {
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
export const DynamicContentsAction = DynamicContents.actions;
export const DynamicContentsReducers = DynamicContents.reducer;