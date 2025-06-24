import { Routes, Route } from "react-router-dom";
import { SignIn } from "../../pages/public/SignIn";
import { ForgotPassword } from "../../pages/public/ForgotPassword";
import GlobalNotFound from "../../pages/public/GlobalNotFound";


export const PublicRouting = () => {
  return (
    <Routes>
    
      <Route path="/" element={<SignIn />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/*" element={<GlobalNotFound />} />
    </Routes>
  );
};

export default PublicRouting;
