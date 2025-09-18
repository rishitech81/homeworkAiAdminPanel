import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navItems } from "../../utils/navigationItems/SidebarNavigationItems";
import Logo from "../../assets/brand/logo.png";
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const Sidebar = ({ isOpen, toggle }) => {
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const location = useLocation();

  // Check if any child of a menu item is active
  const isParentActive = (children) => {
    return children?.some(child => location.pathname === child.path);
  };

  // Auto-open submenu if current path matches any child
  React.useEffect(() => {
    navItems.forEach((item, index) => {
      if (item.children && isParentActive(item.children)) {
        setOpenSubMenu(index);
      }
    });
  }, [location.pathname]);

  const toggleSubMenu = (index) => {
    if (openSubMenu === index) {
      setOpenSubMenu(null);
    } else {
      setOpenSubMenu(index);
    }
  };

  // Handle click on menu items without submenu
  const handleMenuItemClick = () => {
    setOpenSubMenu(null); // Collapse any open submenu
  };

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
            {navItems.map((item, index) => (
              <li key={item.path || item.name}>
                {item?.children ? (
                  <>
                    <div 
                      onClick={() => toggleSubMenu(index)}
                      className={`flex items-center font-semibold justify-between px-4 py-3 gap-2 hover:text-[#5d7fef] text-md cursor-pointer ${
                        isParentActive(item.children) ? "text-[#3661eb]" : "text-[#b3b3b3]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {item.icon}
                        <span>{item.name}</span>
                      </div>
                      {openSubMenu === index ? (
                        <ExpandLessIcon sx={{ fontSize: 20 }} />
                      ) : (
                        <ExpandMoreIcon sx={{ fontSize: 20 }} />
                      )}
                    </div>
                    {openSubMenu === index && (
                      <ul className="ml-8">
                        {item?.children.map((child) => (
                          <li key={child.path}>
                            <NavLink
                              to={child.path}
                              className={({ isActive }) =>
                                `flex items-center px-4 py-2 font-semibold gap-2 hover:text-[#5d7fef] text-sm ${
                                  isActive ? "text-[#3661eb]" : "text-[#b3b3b3]"
                                }`
                              }
                              onClick={handleMenuItemClick}
                            >
                              {child.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center font-semibold px-4 py-3 gap-2 hover:text-[#5d7fef] text-md ${
                        isActive ? "text-[#3661eb]" : "text-[#b3b3b3]"
                      }`
                    }
                    onClick={handleMenuItemClick}
                  >
                    {item.icon}
                    {item.name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        {/* <div className="flex flex-col w-full gap-2">
          <button disabled className="cursor-pointer flex items-center px-4 py-3 gap-2 hover:text-[#5d7fef]  text-md  text-[#b3b3b3]">
            <SettingsRoundedIcon sx={{ fontSize: 24 }} />
            <span>Settings</span>
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Sidebar;