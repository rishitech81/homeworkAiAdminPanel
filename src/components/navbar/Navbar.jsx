// components/Navbar.jsx
import React from "react";
import AccountMenu from "../menu/AccountMenu";

const Navbar = ({ toggleSidebar,isOpen,isOpenConfirmation,isOpenChangePassword }) => {
  
  return (
    <nav className={`bg-white shadow-sm fixed top-0 h-[60px]  ${isOpen?"lg:left-[250px] w-full md:w-[calc(100%-250px)]":"lg:left-0 w-full transition-all duration-300 ease-in-out"} right-0 h-16 flex items-center justify-between px-6 z-50`}>
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="text-gray-500 hover:text-gray-700 focus:outline-none mr-4 cursor-pointer"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        {/* <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="w-[180px] md:w-[250px] border border-gray-300 rounded-md py-1 px-3 pl-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <svg
            className="w-4 h-4 absolute left-2.5 top-2 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div> */}
      </div>
      <div className="flex items-center space-x-4">
        {/* <button className="text-gray-500 hover:text-gray-700 focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button> */}
        <div className="flex items-center ">
          <AccountMenu isOpenConfirmation={isOpenConfirmation} isOpenChangePassword={isOpenChangePassword}/>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;