import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState"

const auth = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        login: (state) => {
            state.isFetching = true
        },
        publicLogin: (state) => {
            state.isFetching = true
        },
        refreshLogin: (state) => {
            state.isFetching = true
        },
        updatePassword: (state) => {
            state.isFetching = true
        },
        updateProfile: (state) => {
            state.isFetching = true
        },
        updatePublicProfile: (state) => {
            state.isFetching = true
        },
        updateProfilePic: (state, action) => {
            if (action.payload) {
                return {
                    ...state,
                    data: {
                        ...state.data,
                        profilePic: action.payload
                    }
                };
            }
        },
        updateNameAndContact: (state, action) => {
            if (action.payload) {
                return {
                    ...state,
                    data: {
                        ...state.data,
                        contactNumber: action.payload.contactNumber,
                        name: action.payload.name
                    }
                };
            }
        },
        updatePublicPassword: (state) => {
            state.isFetching = true
        },
        setProfilePic: (state, action) => {
            state.data = action?.payload?.data;
        },
        success: (state, action) => {
            if (action?.payload?.data) {
                state.data = action?.payload?.data;
            }
            if (action?.payload?.message) {
                state.data.message = action?.payload?.message
            }
            if (action?.payload?.status === true || action?.payload?.status === false) {
                state.data.status = action?.payload?.status
            }
            state.isFetching = false
        },
        update_success: (state, action) => {
            if (action?.payload?.data?.data) {
                state.data.userData = action?.payload?.data?.data;
            }
            if (action?.payload?.data?.message) {
                state.data.message = action?.payload?.data?.message
            }
            if (action?.payload?.data?.status === true || action?.payload?.data?.status === false) {
                state.data.status = action?.payload?.data?.status
            }
            state.isFetching = false
        },
        failed: (state, action) => {
            state.data = action.payload;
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
export const authActions = auth.actions;
export const authReducers = auth.reducer;