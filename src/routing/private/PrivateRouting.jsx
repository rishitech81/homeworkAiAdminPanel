import { Routes, Route } from "react-router-dom";
import Dashboard from "../../pages/private/dashboard/Dashboard";
import Users from "../../pages/private/user/Users";
import {UsersDetails} from "../../pages/private/user/details/UsersDetails";
import { Subscription } from "../../pages/private/subscription/Subscription";
import Prompts from "../../pages/private/prompts/Prompts";

export const PrivateRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/users" element={<Users />} />
      <Route path="/subscriptions" element={<Subscription />} />
      <Route path="/users/:id" element={<UsersDetails />} />
      {/* <Route path="/products" element={<Products />} />
      <Route path="/settings" element={<Settings />} /> */}
       <Route path="/prompts" element={<Prompts />} />
      {/*<Route path="/settings" element={<Settings />} /> */}
    </Routes>
  );
};

export default PrivateRouting;