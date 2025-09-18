import { useLocation, useNavigate, useParams } from "react-router-dom";
import { UsersApi } from "../../../../api/users/UsersApi";
import { showToast } from "../../../../components/toast/Toast";
import { useEffect, useState } from "react";
import { formatDateWithMeridiem } from "../../../../utils/formateDates/FormateDates";
import {
  CircularProgress,
  Avatar,
  Tab,
  Tabs,
  Box,
  TablePagination,
  IconButton
} from "@mui/material";
import { Visibility } from "@mui/icons-material";
import DataTable from "../../../../components/tables/dataTable/Datatable";
import { CommonBackButton } from "../../../../components/buttons/BackButton";
import { GetReplacedDocumentUrl } from "../../../../utils/urlReplace/ReplaceDocumentUrl";

const tabs = [
  { id: 0, label: "Subscriptions", filter: "subscription" },
  { id: 1, label: "Prompts", filter: "prompts" },
  { id: 2, label: "Subjects", filter: "subject" }
];

const fileTypeIcons = {
  pdf: "📄",
  docx: "📝",
  ppt: "📊",
  pptx: "📊",
  xlsx: "📊",
  csv: "📊",
  png: "🖼️",
  jpg: "🖼️",
  jpeg: "🖼️",
  mp3: "🎵",
  wav: "🎵",
  m4a: "🎵",
  ogg: "🎵"
};

export const UsersDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [userDetails, setUserDetails] = useState();
  
  // User Details page pagination state
  const [detailsPage, setDetailsPage] = useState(0);
  const [detailsRowsPerPage, setDetailsRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Get pagination state from URL
  const searchParams = new URLSearchParams(location.search);
  
  // Users list page pagination (coming from parent page)
  const usersListPage = parseInt(searchParams.get('usersPage')) || 0;
  const usersListRowsPerPage = parseInt(searchParams.get('usersRowsPerPage')) || 5;
  
  // User Details page pagination (current page)
  const urlDetailsPage = parseInt(searchParams.get('detailsPage')) || 0;
  const urlDetailsRowsPerPage = parseInt(searchParams.get('detailsRowsPerPage')) || 10;
  const urlTab = parseInt(searchParams.get('tab')) || 0;
  
  // Initialize state from URL params
  const [selectedTab, setSelectedTab] = useState(urlTab);
  const [page, setPage] = useState(urlDetailsPage);
  const [rowsPerPage, setRowsPerPage] = useState(urlDetailsRowsPerPage);

  // Handle back button - restore previous pagination
  const handleBack = () => {
    navigate(`/users?page=${usersListPage}&rowsPerPage=${usersListRowsPerPage}`);
  };

  // Fetch user details
  const handleGetUserDetails = async () => {
    try {
      setIsLoading(true);
      const response = await UsersApi.singleGet(id);
      if (response?.status === 200 && response?.data?.status) {
        setUserDetails(response?.data?.data);
      }
      else {
        showToast('error', response?.data?.message);
      }
    } catch (error) {
      showToast('error', error?.response?.data ?? error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch tab-specific data
  const fetchTabData = async () => {
    try {
      setIsLoading(true);
      const filter = tabs[selectedTab].filter;
      const response = await UsersApi.getFilteredTableData(
        id,
        filter,
        page + 1,
        rowsPerPage
      );

      if (response?.status === 200 && response?.data?.status) {
        setTableData(response?.data?.rows || []);
        setTotalCount(response?.data?.totalRows || 0);
      }
      else {
        setTableData([]);
        setTotalCount(0);
      }
    } catch (error) {
      showToast('error', error?.response?.data ?? error.message);
      setTableData([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (row, tab) => {
    if (tab === 1) {
      if (row.ChatData && row.ChatData.length > 0) {
        const firstChat = row.ChatData[0];
        navigate(`/users/prompt-details/${firstChat.chatId}?usersPage=${usersListPage}&usersRowsPerPage=${usersListRowsPerPage}&fromTab=${selectedTab}`);
      }
    }
    else {
      navigate(`/users/${id}/subjects/${row.subject}?usersPage=${usersListPage}&usersRowsPerPage=${usersListRowsPerPage}&detailsPage=${page}&detailsRowsPerPage=${rowsPerPage}&tab=${selectedTab}`);
    }
  };

  const getFileTypeIcon = (fileName) => {
    if (!fileName) return '📄';
    const extension = fileName.split('.').pop().toLowerCase();
    return fileTypeIcons[extension] || '📄';
  };

  const renderFilePreview = (fileUrl) => {
    if (!fileUrl) return null;

    const extension = fileUrl.split('.').pop().toLowerCase();
    const icon = getFileTypeIcon(fileUrl);

    if (['png', 'jpg', 'jpeg'].includes(extension)) {
      return (
        <img
          src={GetReplacedDocumentUrl(fileUrl)}
          className="w-16 object-cover aspect-3/1 ml-2 rounded"
          alt="uploaded content"
        />
      );
    }

    return (
      <a
        href={fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-2 font-semibold px-2 text-xs py-1 rounded border border-blue-500"
      >
        {icon} View {extension.toUpperCase()}
      </a>
    );
  };

  useEffect(() => {
    handleGetUserDetails();
  }, []);

  useEffect(() => {
    if (id) {
      fetchTabData();
    }
  }, [selectedTab, page, rowsPerPage, id]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
    // Update URL with new pagination values
    navigate(`?usersPage=${usersListPage}&usersRowsPerPage=${usersListRowsPerPage}&detailsPage=${newPage}&detailsRowsPerPage=${rowsPerPage}&tab=${selectedTab}`, { replace: true });
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    // Update URL with new pagination values
    navigate(`?usersPage=${usersListPage}&usersRowsPerPage=${usersListRowsPerPage}&detailsPage=0&detailsRowsPerPage=${newRowsPerPage}&tab=${selectedTab}`, { replace: true });
  };

  const handleTabChange = (_, newValue) => {
    setSelectedTab(newValue);
    setPage(0);
    // Update URL with new tab value and reset pagination
    navigate(`?usersPage=${usersListPage}&usersRowsPerPage=${usersListRowsPerPage}&detailsPage=0&detailsRowsPerPage=${rowsPerPage}&tab=${newValue}`, { replace: true });
  };

  // Define columns based on selected tab
  const getColumns = () => {
    const baseColumns = [];

    switch (selectedTab) {
      case 0: // Subscriptions
        baseColumns.push(
          {
            field: 'subscription.title',
            headerName: 'Title',
            width: 250,
            renderCell: ({ row }) => (
              <div className="truncate capitalize">
                {row?.Subscription?.title || "N/A"}
              </div>
            )
          },
          {
            field: 'durationInDays',
            headerName: 'Duration (Days)',
            width: 150,
            renderCell: ({ row }) => row?.durationInDays || "0"
          },
          {
            field: 'subscription.frequency',
            headerName: 'Frequency',
            width: 150,
            renderCell: ({ row }) => {
              const frequency = row?.Subscription?.frequency;
              return frequency === 'half_yearly' ? 'Half Yearly' :
                frequency === 'monthly' ? 'Monthly' :
                  frequency === 'yearly' ? 'Yearly' :
                    frequency || "N/A";
            }
          },
          {
            field: 'price',
            headerName: 'Price (INR)',
            width: 150,
            renderCell: ({ row }) => row?.Subscription?.price || "0"
          },
          {
            field: 'activeDate',
            headerName: 'Activation Date',
            width: 180,
            renderCell: ({ row }) => formatDateWithMeridiem(row?.activeDate)
          },
          {
            field: 'expireDate',
            headerName: 'Expiry Date',
            width: 180,
            renderCell: ({ row }) => formatDateWithMeridiem(row?.expireDate)
          },
          {
            field: 'status',
            headerName: 'Status',
            width: 120,
            renderCell: ({ row }) => (
              <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium 
                ${row?.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {row?.status?.charAt(0).toUpperCase() + row?.status?.slice(1)}
              </span>
            )
          }
        );
        break;

      case 1: // Prompts
        baseColumns.push(
          {
            field: 'createdAt',
            headerName: 'Created Date',
            width: 180,
            renderCell: ({ row }) => formatDateWithMeridiem(row?.createdAt)
          },
          {
            field: 'chatCount',
            headerName: 'Total chats',
            width: 120,
            renderCell: ({ row }) => (
              <span className="text-xs">
                {row?.ChatData?.length ?? 0}
              </span>
            )
          },
          {
            field: 'chatContent',
            headerName: 'First Content Preview',
            width: 300,
            renderCell: ({ row }) => {
              const firstChat = row.ChatData?.[0];
              if (!firstChat) return null;

              return (
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <span className="font-semibold">Question: </span>
                    {firstChat.file ? (
                      renderFilePreview(firstChat.file)
                    ) : (
                      <span className="truncate max-w-xs">
                        {firstChat.question?.length > 50 ?
                          firstChat.question.substring(0, 50) + '...' :
                          firstChat.question}
                      </span>
                    )}
                  </div>
                  {firstChat.answer && (
                    <div className="truncate max-w-xs">
                      <span className="font-semibold">Answer: </span>
                      {firstChat.answer.length > 50 ?
                        firstChat.answer.substring(0, 50) + '...' :
                        firstChat.answer}
                    </div>
                  )}
                </div>
              );
            }
          }
        );
        break;

      case 2: // Subjects
        baseColumns.push(
          {
            field: 'subject',
            headerName: 'Subject',
            width: 200,
            renderCell: ({ row }) => (
              <div className="truncate capitalize">
                {row?.subject || "N/A"}
              </div>
            )
          },
          {
            field: 'chapters',
            headerName: 'Chapters',
            width: 400,
            renderCell: ({ row }) => {
              const chapters = row?.chapterName?.map(ch => ch.chapter) || [];
              return (
                <div className="truncate capitalize">
                  {chapters.join(', ')}
                </div>
              );
            }
          }
        );
        break;

      default:
        return [];
    }

    // Add action column for prompts and subjects
    if (selectedTab === 1 || selectedTab === 2) {
      baseColumns.push({
        field: 'actions',
        headerName: 'Actions',
        width: 100,
        renderCell: ({ row }) => (
          <IconButton
            onClick={() => handleViewDetails(row, selectedTab)}
            size="small"
            color="primary"
            disabled={selectedTab === 1 ? (!row.ChatData || row.ChatData.length === 0) : (!row?.chapterName || row?.chapterName?.length === 0)}
          >
            <Visibility fontSize="small" />
          </IconButton>
        )
      });
    }

    return baseColumns;
  };

  return (
    <div className="h-full">
      {/* Back button */}
      <CommonBackButton onClick={handleBack} />

      {/* User Header Section */}
      <div className="min-w-0 flex-1">
        <h1 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          {userDetails?.name ?? ""}
        </h1>
        <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-8">
          <div className="mt-2 flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5 size-5 shrink-0 text-gray-400">
              <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
              <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
            </svg>
            {userDetails?.email ?? ""}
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

      {/* Main Content */}
      <main className="mt-6">
        {/* MUI Scrollable Tabs */}
        <Box sx={{ bgcolor: 'background.paper', borderRadius: "5px" }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="User detail tabs"
          >
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                label={tab.label}
                sx={{
                  textTransform: 'none',
                  fontWeight: selectedTab === tab.id ? 'bold' : 'normal'
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* DataTable with Pagination */}
        <div className="mt-4 w-full">
          <DataTable
            columns={getColumns()}
            rows={tableData}
            isLoading={isLoading}
            emptyMessage={
              selectedTab === 0 ? "No subscriptions found" :
                selectedTab === 1 ? "No prompts found" :
                  "No subjects found"
            }
          />

          {/* Pagination */}
          {tableData.length > 0 && (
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
      </main>
    </div>
  );
};