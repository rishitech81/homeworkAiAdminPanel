import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { TablePagination, IconButton, TextField, InputAdornment } from "@mui/material";
import { Visibility, Clear, Search } from "@mui/icons-material";
import { CommonBackButton } from "../../../../components/buttons/BackButton";
import { UsersApi } from "../../../../api/users/UsersApi";
import { formatDateWithMeridiem } from "../../../../utils/formateDates/FormateDates";
import DataTable from "../../../../components/tables/dataTable/Datatable";

export const UserSubjectNotes = () => {
  const { userId, subject, chapterName } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // State management
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [notesData, setNotesData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  // Get URL query parameters
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const fromPage = parseInt(searchParams.get('fromPage')) || 0;
  const fromRowsPerPage = parseInt(searchParams.get('fromRowsPerPage')) || 5;
  const fromTab = searchParams.get('fromTab') || '0';

  // Fetch user details
  const fetchUserDetails = async () => {
    try {
      setIsLoading(true);
      const response = await UsersApi.singleGet(userId);
      if (response?.status === 200 && response?.data?.status) {
        setUserDetails(response?.data?.data);
      }
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  // Fetch notes data
  const fetchNotes = async () => {
    try {
      setIsLoading(true);
      const response = await UsersApi.getFilteredNotes({
        userId: userId,
        subject: decodeURIComponent(subject),
        chapterName: decodeURIComponent(chapterName),
        page: page + 1,
        limit: rowsPerPage,
        search: searchQuery,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate
      });

      if (response?.status === 200 && response?.data?.status) {
        setNotesData(response.data.rows || []);
        setTotalCount(response.data.totalRows || 0);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Clear date filters
  const clearDateFilters = () => {
    setDateRange({ startDate: '', endDate: '' });
  };

  // Initial data fetch
  useEffect(() => {
    fetchUserDetails();
    fetchNotes();
  }, [userId, subject, chapterName]);

  // Fetch data when filters or pagination changes
  useEffect(() => {
    fetchNotes();
  }, [page, rowsPerPage, searchQuery, dateRange]);

  // Handle back button navigation
  const handleBack = () => {
    navigate(`/users/details/${userId}?page=${fromPage}&rowsPerPage=${fromRowsPerPage}&tab=${fromTab}`);
  };

  // Handle view details action
  const handleViewNoteDetails = (chatId) => {
    navigate(`/users/prompt-details/${chatId}?fromPage=${page}&fromRowsPerPage=${rowsPerPage}&fromTab=${fromTab}`);
  };

  // Pagination handlers
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Table columns configuration
  const getColumns = () => [
    {
      field: 'notes',
      headerName: 'Notes',
      width: 300,
      renderCell: ({ row }) => (
        <div className="truncate">
          {row?.notes || "N/A"}
        </div>
      )
    },
    {
      field: 'chatCount',
      headerName: 'Chat Messages',
      width: 150,
      renderCell: ({ row }) => (
        <div className="truncate">
          {row?.chatData?.length || 0}
        </div>
      )
    },
    {
      field: 'createdAt',
      headerName: 'Created Date',
      width: 150,
      renderCell: ({ row }) => (
        <div className="truncate">
          {row?.createdAt ? formatDateWithMeridiem(row.createdAt) : "N/A"}
        </div>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: ({ row }) => (
        <IconButton
          onClick={() => handleViewNoteDetails(row.chatId)}
          size="small"
          color="primary"
          disabled={!row?.chatId}
        >
          <Visibility fontSize="small" />
        </IconButton>
      )
    }
  ];

  return (
    <div className="h-full">
      {/* Back button */}
      <CommonBackButton onClick={handleBack} />

      {/* User Header Section */}
      {userDetails && (
        <div className="min-w-0 flex-1 mb-6">
          <h1 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            {userDetails?.name || "User Details"}
          </h1>
          <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-8">
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5 size-5 shrink-0 text-gray-400">
                <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
              </svg>
              {userDetails?.email || "N/A"}
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <svg className="mr-1.5 size-5 shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" data-slot="icon">
                <path d="M10.75 10.818v2.614A3.13 3.13 0 0 0 11.888 13c.482-.315.612-.648.612-.875 0-.227-.13-.56-.612-.875a3.13 3.13 0 0 0-1.138-.432ZM8.33 8.62c.053.055.115.11.184.164.208.16.46.284.736.363V6.603a2.45 2.45 0 0 0-.35.13c-.14.065-.27.143-.386.233-.377.292-.514.627-.514.909 0 .184.058.39.202.592.037.051.08.102.128.152Z" />
                <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-6a.75.75 0 0 1 .75.75v.316a3.78 3.78 0 0 1 1.653.713c.426.33.744.74.925 1.2a.75.75 0 0 1-1.395.55 1.35 1.35 0 0 0-.447-.563 2.187 2.187 0 0 0-.736-.363V9.3c.698.093 1.383.32 1.959.696.787.514 1.29 1.27 1.29 2.13 0 .86-.504 1.616-1.29 2.13-.576.377-1.261.603-1.96.696v.299a.75.75 0 1 1-1.5 0v-.3c-.697-.092-1.382-.318-1.958-.695-.482-.315-.857-.717-1.078-1.188a.75.75 0 1 1 1.359-.636c.08.173.245.376.54.569.313.205.706.353 1.138.432v-2.748a3.782 3.782 0 0 1-1.653-.713C6.9 9.433 6.5 8.681 6.5 7.875c0-.805.4-1.558 1.097-2.096a3.78 3.78 0 0 1 1.653-.713V4.75A.75.75 0 0 1 10 4Z" clipRule="evenodd" />
              </svg>
              {userDetails?.useSubscription ? "Subscribed" : "Free"}
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
            <svg className="mr-1.5 size-5 shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" data-slot="icon">
              <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
            </svg>
            Joining on {formatDateWithMeridiem(userDetails?.createdAt)}
          </div>
          </div>
        </div>
      )}

      {/* Chapter Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Chapter: <span className="capitalize">{decodeURIComponent(chapterName)}</span>
        </h2>
        <div className="mt-1 text-sm text-gray-500">
          Subject: {decodeURIComponent(subject)}
        </div>
      </div>

      {/* Filters Section */}
      <div className="mb-4 flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-1/3">
          <TextField
            fullWidth
            size="small"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchQuery('')}>
                    <Clear fontSize="small" />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </div>
        <div className="flex gap-2 w-full md:w-2/3 items-center">
          <TextField
            size="small"
            type="date"
            label="From"
            InputLabelProps={{ shrink: true }}
            value={dateRange.startDate}
            onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
          />
          <span className="text-gray-500">to</span>
          <TextField
            size="small"
            type="date"
            label="To"
            InputLabelProps={{ shrink: true }}
            value={dateRange.endDate}
            onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
          />
          {(dateRange.startDate || dateRange.endDate) && (
            <IconButton size="small" onClick={clearDateFilters}>
              <Clear fontSize="small" />
            </IconButton>
          )}
        </div>
      </div>

      {/* Notes Table */}
      <div className="mt-4 w-full">
        <DataTable
          columns={getColumns()}
          rows={notesData}
          isLoading={isLoading}
          emptyMessage="No notes found for this chapter"
        />

        {/* Pagination */}
        {totalCount > 0 && (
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
        )}
      </div>
    </div>
  );
};