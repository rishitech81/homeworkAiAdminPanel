export const Urls={
    LOGIN:"/user/login",
    SEND_FORGET_OTP:"/user/forget-password",
    RESEND_FORGET_OTP:"/user/resend-otp",
    VERIFY_FORGET_OTP:"/user/verify-otp",
    PUT_NEW_PASSWORD:"/user/change-password",
    UPDATE_PASSWORD:"/user/update-password",
    REFRESH_LOGIN:"/user/refresh-login",
    //Subscription
    CREATE_SUBSCRIPTION:"/subscription/create",
    UPDATE_SUBSCRIPTION:"/subscription/update",
    GETALL_SUBSCRIPTION:"/subscription/get-all?page=1&limit=10",
    DELETE_SUBSCRIPTION:"/subscription/delete",


    // Prompts
    GET_ALL_PROMPTS:"ai/get-prompt",

    // Users
    GET_ALL_USERS: '/user/get-all',
    SINGLE_GET_USERS: '/users',
    UPDATE_USER_STATUS:'/user/update-status',
    DOWNLOAD_USERS:'/user/download'
}