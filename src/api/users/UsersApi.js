import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";

export const UsersApi = {
    getAll({ page = 1, limit = 10, filter = false,search } = {}) {
        const params = {
            page,
            limit,
            search:search,
            filter: filter.toString() // Ensure boolean is converted to string
        };
        return axiosClient.get(Urls?.GET_ALL_USERS, { params });
    },
    singleGet(id) {
        return axiosClient.get(`${Urls?.SINGLE_GET_USERS}/${id}`);
    },
    updateStatus(params) {
        return axiosClient.put(Urls?.UPDATE_USER_STATUS,params);
    },
    downloadUsers(params) {
        return axiosClient.get(Urls?.DOWNLOAD_USERS,{
            responseType: "blob", 
          });
    },
}