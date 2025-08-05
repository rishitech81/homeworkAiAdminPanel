import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";
export const SubjectsApi = {
    create(params) {
        return axiosClient.post(Urls?.CREATE_SUBJECTS, params);
    },
    getAll(params) {
        return axiosClient.get(`${Urls?.GET_ALL_SUBJECTS}`, { params });
    },
    update(params) {
        return axiosClient.put(`${Urls?.UPDATE_SUBJECTS}`,params);
    }
}