import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  TablePagination,
  Typography,
  Link,
  IconButton,
  CircularProgress,
  Avatar,
  TextField
} from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { formatDateExcelExport, formatDateWithMeridiem } from '../../../utils/formateDates/FormateDates';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import CustomButtonGroup from '../../../components/buttons/buttonGroup/ButtonGroup';
import { usersSelector } from '../../../redux/selectors/users/Users';
import { UsersAction } from '../../../redux/reducers/users/Users';
import { UsersApi } from '../../../api/users/UsersApi';
import { isAction } from '@reduxjs/toolkit';
import { showToast } from '../../../components/toast/Toast';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

const Users = () => {
  const dispatch = useDispatch();
  const { data, isFetching } = useSelector(usersSelector);
  const users = data?.rows || [];
  const totalCount = data?.totalRows || 0;
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState()
  // State management
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchText, setSearchText] = useState('');
  // Fetch users when dependencies change
  useEffect(() => {
    const fetchParams = {
      page: page + 1,
      limit: rowsPerPage,
      ...(searchText && { search: searchText }),
      filter
    };
    console.log('Fetching users with params:', fetchParams);
    dispatch(UsersAction.getAll(fetchParams));
  }, [page, rowsPerPage, searchText, filter, dispatch]);

  // Handle button selection
  const handleButtonSelect = (selectedIndex) => {
    setFilter(selectedIndex === 0 ? "all" : selectedIndex === 1 ? true : false);
    setPage(0);
  };

  // Format subscription status
  const getSubscriptionStatus = (useSubscription) => {
    return useSubscription ? 'Subscribed' : 'Free';
  };

  // Handle pagination changes
  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setPage(0);
  };
  const handleUpdateActiveStatus = async (userId, isActive) => {
    try {
      setIsUpdating(true);
      // Call the API to update user status
      const response = await UsersApi.updateStatus({ userId: userId, isActive: isActive });
      if (response?.status === 200 && response?.data?.status) {
        setIsUpdating(false)
        showToast('success', response?.data?.message)
        const fetchParams = {
          page: page + 1,
          limit: rowsPerPage,
          ...(searchText && { search: searchText }),
          filter
        };
        dispatch(UsersAction.getAll(fetchParams));
      }
      else {
        setIsUpdating(false)
        showToast('error', response?.data?.message)
      }
      // Refresh the users list after successful update

    } catch (error) {
      setIsUpdating(false)
      showToast('error', error?.response?.data ?? error.message)
    } finally {
      setIsUpdating(false);
    }
  };
  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      // Call the API to update user status
      const response = await UsersApi.downloadUsers();
      if (response?.status === 200 ) {
        setIsDownloading(false)
        // showToast('success', response?.data?.message)
        const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `users_${formatDateExcelExport(new Date())}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      }
      else {
        setIsDownloading(false)
        showToast('error', response?.data?.message)
      }
      // Refresh the users list after successful update

    } catch (error) {
      setIsDownloading(false)
      showToast('error', error?.response?.data ?? error.message)
    } finally {
      setIsDownloading(false);
    }
  };
  return (
    <div className="">
      <div className="flex flex-col gap-2 md:flex-row justify-between items-start md:items-center">
        <div className="sm:flex-auto w-full md:w-3/5">
          <h1 className="text-lg font-semibold text-gray-900">Users</h1>
          <p className="mt-2 text-sm text-gray-700">A list of all the users in your account including their name, subscription, prompts and joining date.</p>
        </div>
        <div className="flex justify-end items-center w-full md:w-2/5 mt-4 md:mt-0">
          <CustomButtonGroup
            buttons={['All', 'Subscribed', 'Free',]}
            defaultSelectedIndex={filter ? 0 : 1}
            onButtonSelect={handleButtonSelect}
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <div className="flex w-full items-center justify-end gap-3">
          <TextField
            label={null}
            variant="outlined"
            size="small"
            value={searchText}
            onChange={handleSearchChange}
            placeholder="Search by name or email"
            className="w-full md:w-[300px] bg-white"
          />
          <button onClick={() => { handleDownload() }} disabled={isDownloading} className='cursor-pointer flex gap-2 items-center rounded ring-2 ring-inset ring-blue-600/20 px-4 py-2.5 bg-slate-700 text-sm text-white disabled:ring-gray-300'>
            <CloudDownloadIcon fontSize='12px' sx={{}} />
            {isDownloading?"Downloading...":"Download"}</button>
        </div>
      </div>
      <div className="mt-4 w-full">
        <div className="w-full bg-red-500 overflow-x-auto">
          {/* Add min-w-full to ensure table is scrollable */}
          <table className="min-w-[800px] w-full border-separate border-spacing-0 shadow-sm rounded-lg">
            <thead>
              <tr>
                <th className=" z-10 border-b border-gray-300 bg-white/75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur-sm backdrop-filter sm:pl-6 lg:pl-8 min-w-[250px]">
                  Name
                </th>
                <th className=" z-10 border-b border-gray-300 bg-white/75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur-sm backdrop-filter min-w-[120px]">
                  Subscription
                </th>
                <th className=" z-10 border-b border-gray-300 bg-white/75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur-sm backdrop-filter min-w-[150px]">
                  Joining Date
                </th>
                <th className=" z-10 border-b border-gray-300 bg-white/75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur-sm backdrop-filter min-w-[120px]">
                  Contact
                </th>
                <th className=" z-10 border-b border-gray-300 bg-white/75 py-3.5 pl-3 pr-4 text-left text-sm font-semibold text-gray-900 backdrop-blur-sm backdrop-filter sm:pr-6 lg:pr-8 min-w-[100px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {isFetching ? (
                <tr>
                  <td colSpan={5} className="w-full justify-center items-center text-center py-12">
                    <CircularProgress size={30} sx={{ color: "#3661eb" }} />
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-4">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="even:bg-gray-50">
                    <td className="border-b border-gray-200 py-4 pl-4 pr-3 text-sm whitespace-nowrap text-gray-900 sm:pl-6 lg:pl-8">
                      <div className="flex items-center min-w-[250px]">
                        <div className="size-11 shrink-0">
                          <Avatar sx={{ width: "100%", height: "100%" }}>
                            {user.name?.charAt(0).toUpperCase() ?? '?'}
                          </Avatar>
                        </div>
                        <div className="ml-4 min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {user.name}
                          </div>
                          <div className="mt-1 text-gray-500 truncate">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="border-b border-gray-200 px-3 py-4 text-sm whitespace-nowrap text-gray-500 min-w-[120px]">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${user.useSubscription
                          ? 'bg-blue-50 text-blue-700 ring-blue-600/20'
                          : 'bg-green-50 text-green-700 ring-green-600/20'
                          }`}
                      >
                        {getSubscriptionStatus(user.useSubscription)}
                      </span>
                    </td>
                    <td className="border-b border-gray-200 px-3 py-4 text-sm whitespace-nowrap text-gray-500 min-w-[150px]">
                      {formatDateWithMeridiem(user.createdAt)}
                    </td>
                    <td className="border-b border-gray-200 px-3 py-4 text-sm whitespace-nowrap text-gray-900 min-w-[120px]">
                      {user.contactNumber}
                    </td>
                    <td className="border-b border-gray-200 py-4 pl-3 pr-4 text-sm font-medium whitespace-nowrap sm:pr-6 lg:pr-8 min-w-[100px]">
                      {/* <a href="#" className="text-red-600 hover:text-red-900">
                        Deregister
                      </a> */}
                      <button
                        onClick={() => { setSelectedUserId(user?.id); handleUpdateActiveStatus(user.id, !user?.isActive) }}
                        disabled={isUpdating}
                        className={`${(isUpdating && selectedUserId === user?.id) ? "text-blue-700" : user?.isActive ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"} cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {(isUpdating && selectedUserId === user?.id) ? 'Processing...' : user?.isActive ? 'Inactive' : 'Active'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination remains the same */}
        <div className="w-full flex justify-end items-center overflow-x-auto">
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={totalCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            className="border-t border-gray-200"
          />
        </div>
      </div>
    </div>
  );
};

export default Users;