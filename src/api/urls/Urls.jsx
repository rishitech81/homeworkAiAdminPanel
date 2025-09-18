export const Urls = {
    LOGIN: "/user/login",
    SEND_FORGET_OTP: "/user/forget-password",
    RESEND_FORGET_OTP: "/user/resend-otp",
    VERIFY_FORGET_OTP: "/user/verify-otp",
    PUT_NEW_PASSWORD: "/user/change-password",
    UPDATE_PASSWORD: "/user/update-password",
    REFRESH_LOGIN: "/user/refresh-login",
    //Subscription
    CREATE_SUBSCRIPTION: "/subscription/create",
    UPDATE_SUBSCRIPTION: "/subscription/update",
    GETALL_SUBSCRIPTION: "/subscription/get-all",
    DELETE_SUBSCRIPTION: "/subscription/delete",

    DASHBOARD_COUNT:'/user/dashboard/count',
    GET_FILTERED_USERS_FOR_CHART:'/user/count-users?filter=',
    // Prompts
    GET_ALL_PROMPTS: "/ai/get-prompt",
    GET_PROMPT: "/ai/get?chatId=",

    // Users
    GET_ALL_USERS: '/user/get-all',
    SINGLE_GET_USERS: '/user/get?userId=',
    UPDATE_USER_STATUS: '/user/update-status',
    ADMIN_PROFILE_UPDATE: '/user/update',
    ADMIN_PROFILE_PICTUREUPDATE: '/user/update-profile-picture',
    DOWNLOAD_USERS: '/user/download',
    GET_FILTERED_TAB_DETAILS: '/user/get-details?userId=',
    GET_FILTERED_NOTES: '/subject/get-all-notes',
    // Subject
    GET_ALL_SUBJECTS: '/subject/get-all',
    CREATE_SUBJECTS: '/subject/create',
    UPDATE_SUBJECTS: '/subject/update',


    //Dynamic Contents
    CREATE_CONTENT:'/dynamic-content/add',
    GETALL_CONTENT:'/dynamic-content/get-all',
    UPDATE_DYNAMIC_CONTENT:'/dynamic-content/',
    DELETE_DYNAMIC_CONTENT:'/dynamic-content/delete'
}