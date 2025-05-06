import { Routes, Route } from "react-router-dom";
import { SignIn } from "../../pages/public/SignIn";
import { ForgotPassword } from "../../pages/public/ForgotPassword";


export const PublicRouting = () => {
  return (
    <Routes>
    
      <Route path="/" element={<SignIn />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  );
};

export default PublicRouting;
