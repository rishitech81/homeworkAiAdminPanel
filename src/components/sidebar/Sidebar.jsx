import React from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../../utils/navigationItems/SidebarNavigationItems";
import Logo from "../../assets/brand/logo.png";
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
const Sidebar = ({ isOpen, toggle }) => {
  return (
    <div
      className={`w-[250px] -mt-[60px] bg-white border-r border-gray-200 text-white h-screen fixed lg:translate-x-0 z-[51] transition-all duration-300 ${isOpen ? "translate-x-0 p-2" : "-translate-x-full lg:w-0 lg:overflow-hidden p-0"
        }`}
    >
      <div className="p-4 flex justify-between h-[60px] items-center">
        <div className="flex items-center gap-2">
          <img
            className="h-8 w-auto"
            src={Logo}
            alt="Your Company"
          />
          <h1 className="text-lg font-bold text-[#fc7c24]">DIGITRIX</h1>
        </div>

        <button
          onClick={toggle}
          className="lg:hidden text-gray-400 hover:text-white focus:outline-none"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div className="flex flex-col h-[calc(100%-80px)] justify-between bg-white">
        <nav className="mt-4">
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-3 gap-2 hover:text-[#5d7fef] text-md ${isActive ? "text-[#3661eb]" : "text-[#b3b3b3]"
                    }`
                  }
                >
                  {item.icon}
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col w-full gap-2">
        <button disabled className="cursor-pointer flex items-center px-4 py-3 gap-2 hover:text-[#5d7fef]  text-md  text-[#b3b3b3]">
            <SettingsRoundedIcon sx={{ fontSize: 24 }} />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;