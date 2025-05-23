import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Visibility, CloudDownload } from '@mui/icons-material';
import { formatDateExcelExport, formatDateWithMeridiem } from '../../../utils/formateDates/FormateDates';
import CustomButtonGroup from '../../../components/buttons/buttonGroup/ButtonGroup';
import { usersSelector } from '../../../redux/selectors/users/Users';
import { UsersAction } from '../../../redux/reducers/users/Users';
import { UsersApi } from '../../../api/users/UsersApi';
import { showToast } from '../../../components/toast/Toast';
import { useNavigate } from 'react-router-dom';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { Avatar, Chip, FormControlLabel, Switch, TablePagination, TextField } from '@mui/material';

const Users = () => {
  const dispatch = useDispatch();
  const { data, isFetching } = useSelector(usersSelector);
  const users = data?.rows || [];
  const totalCount = data?.totalRows || 0;
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState();
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchText, setSearchText] = useState('');
  const [orderBy, setOrderBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const navigate = useNavigate();

  // Fetch users when dependencies change
  useEffect(() => {
    const fetchParams = {
      page: page + 1,
      limit: rowsPerPage,
      ...(searchText && { search: searchText }),
      filter,
      sortBy: orderBy,
      sortOrder: order
    };
    dispatch(UsersAction.getAll(fetchParams));
  }, [page, rowsPerPage, searchText, filter, orderBy, order, dispatch]);

  const handleButtonSelect = (selectedIndex) => {
    setFilter(selectedIndex === 0 ? "all" : selectedIndex === 1 ? true : false);
    setPage(0);
  };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setPage(0);
  };

  const handleSort = (field, sortOrder) => {
    setOrderBy(field);
    setOrder(sortOrder);
    setPage(0);
  };

  const handleUpdateActiveStatus = async (userId, isActive) => {
    try {
      setIsUpdating(true);
      setSelectedUserId(userId);
      const response = await UsersApi.updateStatus({ userId, isActive });
      if (response?.status === 200 && response?.data?.status) {
        showToast('success', response?.data?.message);
        const fetchParams = {
          page: page + 1,
          limit: rowsPerPage,
          ...(searchText && { search: searchText }),
          filter,
          sortBy: orderBy,
          sortOrder: order
        };
        dispatch(UsersAction.getAll(fetchParams));
      } else {
        showToast('error', response?.data?.message);
      }
    } catch (error) {
      showToast('error', error?.response?.data ?? error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const response = await UsersApi.downloadUsers();
      if (response?.status === 200) {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `users_${formatDateExcelExport(new Date())}.xlsx`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      } else {
        showToast('error', response?.data?.message);
      }
    } catch (error) {
      showToast('error', error?.response?.data ?? error.message);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleNavigate = (user_id) => {
    navigate(`/users/${user_id}`);
  };

  // Define columns for DataTable
  const columns = [
    {
      field: 'name',
      headerName: 'Name',
      width: 250,
      isSortable: true,
      sortOptions: ['name', 'email'], // Array of sort options for this column
      onSortChange: (field, order) => handleSort(field, order),
      renderCell: ({ row }) => (
        <div
          className="flex items-center cursor-pointer"
          onClick={() => handleNavigate(row?.id)}
        >
          <div className="size-11 shrink-0">
            <Avatar sx={{ width: "100%", height: "100%" }}>
              {row.name?.charAt(0).toUpperCase() ?? '?'}
            </Avatar>
          </div>
          <div className="ml-4 min-w-0">
            <div className="font-medium text-gray-900 truncate">
              {row.name}
            </div>
            <div className="mt-1 text-gray-500 truncate">
              {row.email}
            </div>
          </div>
        </div>
      )
    },
    {
      field: 'useSubscription',
      headerName: 'Subscription',
      width: 150,
      isSortable: false, // This column should not be sortable
      renderCell: ({ row }) => (
        <Chip
          label={row.useSubscription ? 'Subscribed' : 'Free'}
          color={row.useSubscription ? 'primary' : 'success'}
          size="small"
        />
      )
    },
    {
      field: 'createdAt',
      headerName: 'Joining Date',
      width: 150,
      isSortable: true,
      onSortChange: (field, order) => handleSort(field, order),
      renderCell: ({ row }) => formatDateWithMeridiem(row.createdAt)
    },
    {
      field: 'contactNumber',
      headerName: 'Contact',
      width: 120,
      isSortable: true,
      onSortChange: (field, order) => handleSort(field, order),
      renderCell: ({ row }) => row.contactNumber || '-'
    },
    {
      field: 'actions',
      headerName: 'Status',
      width: 120,
      isSortable: false, // This column should not be sortable
      renderCell: ({ row }) => (
        <FormControlLabel
          control={
            <Switch 
              checked={row?.isActive}
              onChange={() => {
                setSelectedUserId(row?.id);
                handleUpdateActiveStatus(row.id, !row?.isActive);
              }}
              name="isActive"
              sx={{
                '& .MuiSwitch-thumb': {
                  color: row?.isActive ? '#4caf50' : '#f44336',
                },
                '& .MuiSwitch-track': {
                  backgroundColor: row?.isActive ? 'white' : '#ffcdd2',
                  opacity: row?.isActive ? 1 : 1,
                },
              }}
              color={row?.isActive?"success":"error"}
            />
          }
          label={row?.isActive ? "Active" : "Inactive"}
        />
      )
    }
  ];

  return (
    <div className="">
      <div className="flex flex-col gap-2 md:flex-row justify-between items-start md:items-center">
        <div className="sm:flex-auto w-full md:w-3/5">
          <h1 className="text-lg font-semibold text-gray-900">Users</h1>
          <p className="mt-2 text-sm text-gray-700">A list of all the users in your account including their name, subscription, prompts and joining date.</p>
        </div>
        <div className="flex justify-end items-center w-full md:w-2/5 mt-4 md:mt-0">
          <CustomButtonGroup
            buttons={['All', 'Subscribed', 'Free']}
            defaultSelectedIndex={filter === 'all' ? 0 : filter === true ? 1 : 2}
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
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className='cursor-pointer flex gap-2 items-center rounded ring-2 ring-inset ring-blue-600/20 px-4 py-2.5 bg-slate-700 text-sm text-white disabled:ring-gray-300'
          >
            <CloudDownload fontSize='12px' />
            {isDownloading ? "Downloading..." : "Download"}
          </button>
        </div>
      </div>
      <div className="mt-4 w-full">
        <DataTable
          columns={columns}
          rows={users}
          isLoading={isFetching}
          emptyMessage="No users found"
          pagination={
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
          }
        />
      </div>
    </div>
  );
};

export default Users;