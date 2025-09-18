import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";

export const UsersApi = {
    getAll({ page = 1, limit = 10, filter = false,search,sortBy,sortOrder } = {}) {
        const params = {
            page,
            limit,
            search:search,
            filter: filter.toString(), // Ensure boolean is converted to string
            sortBy:sortBy,
            sortOrder:sortOrder
        };
        return axiosClient.get(Urls?.GET_ALL_USERS, { params });
    },
    singleGet(id) {
        return axiosClient.get(`${Urls?.SINGLE_GET_USERS}${id}`);
    },
    getFilteredTableData(userId, filter, page, limit) {
        return axiosClient.get(`${Urls?.GET_FILTERED_TAB_DETAILS}${userId}&filter=${filter}&page=${page}&limit=${limit}`);
      },
    updateStatus(params) {
        return axiosClient.put(Urls?.UPDATE_USER_STATUS,params);
    },
    
    downloadUsers(params) {
        return axiosClient.get(Urls?.DOWNLOAD_USERS,{
            responseType: "blob", 
          });
    },
    getFilteredNotes({ userId, subject, chapterName, page = 1, limit = 10, search, startDate, endDate }) {
        const params = {
            userId,
            subject,
            chapterName,
            page,
            limit,
            ...(search && { search }),
            ...(startDate && { startDate }),
            ...(endDate && { endDate })
        };
        return axiosClient.get(Urls?.GET_FILTERED_NOTES, { params });
    },
    
}