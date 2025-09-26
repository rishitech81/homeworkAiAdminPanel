import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Visibility, CloudDownload } from '@mui/icons-material';
import { formatDateExcelExport, formatDateWithMeridiem } from '../../../utils/formateDates/FormateDates';
import CustomButtonGroup from '../../../components/buttons/buttonGroup/ButtonGroup';
import { usersSelector } from '../../../redux/selectors/users/Users';
import { UsersAction } from '../../../redux/reducers/users/Users';
import { UsersApi } from '../../../api/users/UsersApi';
import { showToast } from '../../../components/toast/Toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { Avatar, Button, Chip, FormControlLabel, Switch, TablePagination, TextField } from '@mui/material';

const Users = () => {
  const dispatch = useDispatch();
  const { data, isFetching } = useSelector(usersSelector);
  const users = data?.rows || [];
  const totalCount = data?.totalRows || 0;
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState();
  const [filter, setFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [orderBy, setOrderBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const navigate = useNavigate();

  // Get pagination from URL or use defaults
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page')) || 0;
  const initialRowsPerPage = parseInt(searchParams.get('rowsPerPage')) || 5;
  const [page, setPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  // Update URL when pagination changes (only if values actually changed)
  useEffect(() => {
    if (page !== initialPage || rowsPerPage !== initialRowsPerPage) {
      const params = new URLSearchParams();
      params.set('page', page);
      params.set('rowsPerPage', rowsPerPage);
      setSearchParams(params);
    }
  }, [page, rowsPerPage, initialPage, initialRowsPerPage, setSearchParams]);

  // Debounce search input (don't reset page if we have URL params)
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchText(searchText);
      if (!searchParams.get('page') && !searchParams.get('rowsPerPage')) {
        setPage(0);
      }
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchText, searchParams]);

  // Fetch users when dependencies change
  useEffect(() => {
    if (page >= 0 && rowsPerPage > 0) {
      const fetchParams = {
        page: page + 1,
        limit: rowsPerPage,
        ...(debouncedSearchText && { search: debouncedSearchText }),
        filter,
        sortBy: orderBy,
        sortOrder: order
      };
      dispatch(UsersAction.getAll(fetchParams));
    }
  }, [page, rowsPerPage, debouncedSearchText, filter, orderBy, order, dispatch]);

  const handleButtonSelect = (selectedIndex) => {
    setFilter(selectedIndex === 0 ? "all" : selectedIndex === 1 ? true : false);
    if (!searchParams.get('page') && !searchParams.get('rowsPerPage')) {
      setPage(0);
    }
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e) => {
    const newRowsPerPage = parseInt(e.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };

  const handleSearchChange = (e) => {
    setPage(0)
    setSearchText(e.target.value);
  };

  const handleSort = useCallback((field, sortOrder) => {
    setOrderBy(field);
    setOrder(sortOrder);
    if (!searchParams.get('page') && !searchParams.get('rowsPerPage')) {
      setPage(0);
    }
  }, [searchParams]);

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
          ...(debouncedSearchText && { search: debouncedSearchText }),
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

      if (response.data.type === 'application/json') {
        const jsonData = await response.data.text();
        const errorData = JSON.parse(jsonData);

        if (errorData.status === false) {
          showToast('warning', errorData.message || 'No users found to download');
        } else {
          showToast('error', 'Unexpected response format');
        }
      }
      else if (response?.status === 200) {
        const url = window.URL.createObjectURL(response.data);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `users_${formatDateExcelExport(new Date())}.xlsx`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      }
      else {
        showToast('error', 'Failed to download users data');
      }
    } catch (error) {
      showToast('error', error?.response?.data?.message || error.message || 'Download failed');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleNavigate = (user_id) => {
    navigate(`/users/${user_id}?fromPage=${page}&fromRowsPerPage=${rowsPerPage}`);
  };

  const columns = [
    {
      field: 'name',
      headerName: 'Name',
      width: 250,
      isSortable: true,
      sortOptions: ['name', 'email'],
      onSortChange: handleSort,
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
      isSortable: false,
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
      onSortChange: handleSort,
      renderCell: ({ row }) => formatDateWithMeridiem(row.createdAt)
    },
    {
      field: 'contactNumber',
      headerName: 'Contact',
      width: 120,
      isSortable: true,
      onSortChange: handleSort,
      renderCell: ({ row }) => row.contactNumber || '-'
    },
    {
      field: 'actions',
      headerName: 'Status',
      width: 120,
      isSortable: false,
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
              color={row?.isActive ? "success" : "error"}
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
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            variant="contained"
            color="primary"
            sx={{ display:"flex",alignItems:"center",justifyContent:"center",gap:1 }}
          >
            {/* <button
            onClick={handleDownload}
            disabled={isDownloading}
            className='cursor-pointer flex gap-2 items-center rounded ring-2 ring-inset ring-blue-600/20 px-4 py-2.5 bg-slate-700 text-sm text-white disabled:ring-gray-300'
          > */}
            <CloudDownload fontSize='12px' />
            {isDownloading ? "Downloading..." : "Download"}
          </Button>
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