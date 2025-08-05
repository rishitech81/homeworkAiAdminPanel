import { combineReducers } from "@reduxjs/toolkit";
import { authReducers } from "./auth/authSlice";
import { SubscriptionReducers } from "./subscription/Subscription";
import { UsersReducers } from "./users/Users";
import { PromptsReducers } from "./prompts/Prompts";
import { SubjectsReducers } from "./subjects/Subjects";


export const rootReducers = combineReducers({
  auth: authReducers,
  subscription:SubscriptionReducers,
  users:UsersReducers,
  prompts:PromptsReducers,
  subjects:SubjectsReducers
});
