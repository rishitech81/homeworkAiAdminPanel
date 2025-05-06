import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";
export const SubscriptionApi = {
    create(params) {
        return axiosClient.post(Urls?.CREATE_SUBSCRIPTION, params);
    },
    getAll(params) {
        return axiosClient.get(`${Urls?.GETALL_SUBSCRIPTION}`, { params });
    },
    update(params) {
        return axiosClient.put(`${Urls?.UPDATE_SUBSCRIPTION}`,params);
    },
    delete(params) {
        return axiosClient.delete(`${Urls?.DELETE_SUBSCRIPTION}/${params?.id}`);
    },
}