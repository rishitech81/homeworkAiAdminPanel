import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";
export const DynamicContentApi = {
    create(params) {
        return axiosClient.post(Urls?.CREATE_CONTENT, params, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },
    delete(params) {
        return axiosClient.delete(`${Urls?.DELETE_DYNAMIC_CONTENT}`, {
            data: { id: params?.id } // Send data in the `data` property
        });
    },
    getAll(params) {
        return axiosClient.get(`${Urls?.GETALL_CONTENT}`, { params });
    },
    update(id,params) {
        return axiosClient.put(`${Urls?.UPDATE_DYNAMIC_CONTENT}${id}`, params, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    }
}