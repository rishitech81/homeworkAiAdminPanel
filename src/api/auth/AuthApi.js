import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";

export const AuthApi = {
    login(params) {
        return axiosClient.post(`${Urls.LOGIN}`, params);
    },
    sendForgetOtp(params) {
        return axiosClient.post(`${Urls.SEND_FORGET_OTP}`, params);
    },
    resendForgetOtp(params) {
        return axiosClient.post(`${Urls.RESEND_FORGET_OTP}`, params);
    },
    verifyForgetOtp(params) {
        return axiosClient.post(`${Urls.VERIFY_FORGET_OTP}`, params);
    },
    putNewPassword(params) {
        return axiosClient.put(`${Urls.PUT_NEW_PASSWORD}`, params);
    },
    updatePassword(params,token) {
        return axiosClient.put(`${Urls.UPDATE_PASSWORD}`, params, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });
    },

    refresh_login(params) {
        return axiosClient.post(`${Urls.REFRESH_LOGIN}`, params);
    },

};

