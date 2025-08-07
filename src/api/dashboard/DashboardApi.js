import axiosClient from "../axiosClient";
import { Urls } from "../urls/Urls";

export const DashboardApi = {
    getUsersCount() {
        return axiosClient.get(`${Urls.DASHBOARD_COUNT}`);
    },
    getFilteredUsers(params) {
        return axiosClient.get(`${Urls.GET_FILTERED_USERS_FOR_CHART}${params?.type}`);
    },
};

