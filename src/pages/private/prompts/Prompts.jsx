import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  TablePagination,
  IconButton,
  CircularProgress,
  Avatar,
  TextField,
  InputAdornment
} from '@mui/material';
import { Visibility, Clear, CalendarToday } from '@mui/icons-material';
import { formatDateWithMeridiem, formatDateForAPI } from '../../../utils/formateDates/FormateDates';
import { promptsSelector } from '../../../redux/selectors/prompts/Prompts';
import { PromptsAction } from '../../../redux/reducers/prompts/Prompts';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Prompts = () => {
  const dispatch = useDispatch();
  const { data, isFetching } = useSelector(promptsSelector);
  const prompts = data?.rows || [];
  const totalCount = data?.totalRows || 0;
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Get initial state from URL search params
  const initialPage = parseInt(searchParams.get('page')) || 0;
  const initialRowsPerPage = parseInt(searchParams.get('rowsPerPage')) || 5;
  const initialSearchText = searchParams.get('search') || '';
  const initialStartDate = searchParams.get('startDate') || undefined;
  const initialEndDate = searchParams.get('endDate') || undefined;

  // State management
  const [page, setPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);
  const [searchText, setSearchText] = useState(initialSearchText);
  const [startDate, setStartDate] = useState(initialStartDate);
  const [endDate, setEndDate] = useState(initialEndDate);

  // Date helper functions
  const getMaxStartDate = () => endDate || undefined;
  const getMinEndDate = () => startDate || undefined;

  // Update URL search params when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 0) params.set('page', page);
    if (rowsPerPage !== 5) params.set('rowsPerPage', rowsPerPage);
    if (searchText) params.set('search', searchText);
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);
    setSearchParams(params);
  }, [page, rowsPerPage, searchText, startDate, endDate, setSearchParams]);

  // Fetch prompts when dependencies change
  useEffect(() => {
    const fetchParams = {
      page: page + 1,
      limit: rowsPerPage,
      ...(searchText && { search: searchText }),
      ...(startDate && endDate && {
        startDate: formatDateForAPI(startDate),
        endDate: formatDateForAPI(endDate)
      }),
    };
    dispatch(PromptsAction.getAll(fetchParams));
  }, [page, rowsPerPage, searchText, startDate, endDate, dispatch]);

  // Define columns for DataTable
  const columns = [
    {
      field: 'user',
      headerName: 'User',
      width: 250,
      renderCell: ({ row }) => (
        <div className="flex items-center">
          <Avatar sx={{ width: 44, height: 44 }}>
            {row.User?.name?.charAt(0).toUpperCase() ?? '?'}
          </Avatar>
          <div className="ml-4">
            <div className="font-medium text-gray-900">{row.User?.name}</div>
            <div className="mt-1 text-gray-500">{row.User?.email}</div>
          </div>
        </div>
      )
    },
    {
      field: 'promptCount',
      headerName: 'Total Prompts',
      width: 120,
      align: 'center',
      renderCell: ({ row }) => row.promptCount
    },
    {
      field: 'lastPromptAt',
      headerName: 'Last Prompt At',
      width: 150,
      renderCell: ({ row }) => formatDateWithMeridiem(row.lastPromptAt)
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: ({ row }) => (
        <IconButton onClick={() => navigate(`/prompts/prompts-lists/${row?.userId}?${searchParams.toString()}`)}>
          <Visibility fontSize="small" />
        </IconButton>
      )
    }
  ];

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setPage(0);
  };

  // Handle date changes
  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    // Reset endDate if it's before new startDate
    if (endDate && newStartDate && new Date(endDate) < new Date(newStartDate)) {
      setEndDate(null);
    }
    setPage(0);
  };

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
    setPage(0);
  };

  // Clear date inputs
  const clearStartDate = () => {
    setStartDate(undefined);
    setPage(0);
  };

  const clearEndDate = () => {
    setEndDate(undefined);
    setPage(0);
  };

  // Handle pagination changes
  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    const newRowsPerPage = parseInt(e.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };

  return (
    <div className="">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-gray-900">Prompts</h1>
        <p className="text-sm text-gray-600">
          A list of all prompts generated by users including their details and usage statistics.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="w-full md:w-2/5">
          <TextField
            fullWidth
            size="small"
            variant="outlined"
            placeholder="Search prompts..."
            value={searchText}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </InputAdornment>
              ),
            }}
          />
        </div>

        <div className="w-full md:w-3/5 flex flex-col md:flex-row gap-3">
          <div className='w-full md:w-1/2'>
            <TextField
              fullWidth
              size="small"
              variant="outlined"
              type="date"
              label="Start Date"
              value={startDate || ''}
              onChange={handleStartDateChange}
              InputLabelProps={{ shrink: true }}
              inputProps={{
                max: getMaxStartDate()
              }}
              InputProps={{
                endAdornment: startDate && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={clearStartDate}>
                      <Clear fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarToday fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div className='w-full md:w-1/2'>
            <TextField
              fullWidth
              size="small"
              variant="outlined"
              type="date"
              label="End Date"
              value={endDate || ''}
              onChange={handleEndDateChange}
              disabled={!startDate}
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: getMinEndDate()
              }}
              InputProps={{
                endAdornment: endDate && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={clearEndDate}>
                      <Clear fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarToday fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          columns={columns}
          rows={prompts}
          isLoading={isFetching}
          emptyMessage="No prompts found"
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

export default Prompts;