import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";
export const PromptsApi = {
    // create(params) {
    //     return axiosClient.post(Urls?.CREATE_SUBSCRIPTION, params);
    // },
    getAll(params) {
        return axiosClient.get(`${Urls?.GET_ALL_PROMPTS}`, { params });
    },
    getPrompt(params) {
        return axiosClient.get(`${Urls?.GET_PROMPT}${params?.chatId}`);
    },
    // update(params) {
    //     return axiosClient.put(`${Urls?.UPDATE_SUBSCRIPTION}`,params);
    // },
    // delete(params) {
    //     return axiosClient.delete(`${Urls?.DELETE_SUBSCRIPTION}/${params?.id}`);
    // },
}