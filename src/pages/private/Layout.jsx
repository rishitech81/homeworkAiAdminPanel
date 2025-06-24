// components/Layout.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar/Sidebar"
import Navbar from "../../components/navbar/Navbar"
import PrivateRouting from "../../routing/private/PrivateRouting";
import ConfirmationDialog from "../../components/dialogs/ConfirmationDialog";
import { useAuth } from '../../hooks//auth/Auth';
import { useNavigate } from "react-router-dom";
import ChangePasswordDialog from "../../components/dialogs/ChangePasswordDialog";
import { useDispatch, useSelector } from "react-redux";
import { authSelector } from "../../redux/selectors/auth/authSelector";
import { showToast } from "../../components/toast/Toast";
import { AuthApi } from "../../api/auth/AuthApi";
import { authActions } from "../../redux/reducers/auth/authSlice";
const PrivateLayout = ({ children }) => {
  const[isOpenConfirmationDialog,setIsOpenConfirmationDialog]=useState(false)
  const [isOpenChangePassword,setIsOpenChangePassword]=useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const selector=useSelector(authSelector)
  const[isLoading,setIsLoading]=useState(false)
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const {logout} =useAuth()
  const handleYes=()=>{
    dispatch(authActions.reset())
    logout()
    navigate("/")
  }
  const handleNo=()=>{
    setIsOpenConfirmationDialog(false)
  }
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSubmitUpdatePassword=async(data)=>{
    console.log("data:", data)
    console.log("selectorData:", selector)
    setIsLoading(true)
    try {
        const response = await AuthApi.updatePassword(data, selector?.data?.accessToken);

        // Handle successful response
        setIsLoading(false)
        showToast("success", "Password Update Successful");
        handleYes()
        setIsOpenChangePassword(false)
    } catch (error) {
        setIsLoading(false)
        // Handle error
        console.error("API error:", error);
        showToast("error", error.response?.data?.message || "Failed to send OTP");
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className=" bg-[#f6f7f9] h-[calc(100vh-76px)] mt-[60px] ma-w-full">
      <Sidebar isOpen={isSidebarOpen} toggle={toggleSidebar} />
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen && !isMobile ? "" : ""
        }`}
      >
        <Navbar toggleSidebar={toggleSidebar} isOpen={isSidebarOpen} isOpenConfirmation={()=>{setIsOpenConfirmationDialog(true)}} isOpenChangePassword={()=>{setIsOpenChangePassword(true)}}/>
        <div className={`h-[calc(100%-24px)] bg-[#f6f7f9]  overflow-auto p-6  ${isSidebarOpen?" ml-0 md:ml-[250px] w-full md:w-[calc(100%-250px)]":"w-full"}`}><PrivateRouting/></div>
      </div>
      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black/50  z-10 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
      {isOpenConfirmationDialog&&<ConfirmationDialog
        isOpen={isOpenConfirmationDialog}
        title="Are you sure?"
        description="Do you really want to logout?"
        onYes={handleYes}
        onNo={handleNo}
      />}
      {isOpenChangePassword&&<ChangePasswordDialog
        isOpen={isOpenChangePassword}
        onSubmit={(data)=>{handleSubmitUpdatePassword(data)}}
        onClose={()=>{setIsOpenChangePassword(false)}}
        isUpdating={isLoading}
      />}
    </div>
  );
};

export default PrivateLayout;