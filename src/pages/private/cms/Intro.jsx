import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import CloseIcon from '@mui/icons-material/Close';
import {
    TablePagination,
    IconButton,
    Tooltip,
    TextField,
    InputAdornment,
    CircularProgress,
    Dialog
} from '@mui/material';
import { Edit, Add, Search, Delete } from '@mui/icons-material';
import { useSearchParams, useNavigate } from 'react-router-dom';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { showToast } from '../../../components/toast/Toast';
import ScreenContentDialog from '../../../components/dialogs/ScreenContentCreateDialog';
import { DynamicContentsAction } from '../../../redux/reducers/dynamicContents/dynamicContentSlice';
import { dynamicContentSelector } from '../../../redux/selectors/dynamicContent/DynamicContent';
import { DynamicContentApi } from '../../../api/dynamicContents/DynamicContentApi';
import ConfirmationDialog from '../../../components/dialogs/ConfirmationDialog';
import { GetReplacedDocumentUrl } from '../../../utils/urlReplace/ReplaceDocumentUrl';


const Intro = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [openModal, setOpenModal] = useState(false);
    const [currentScreen, setCurrentScreen] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isOpenConfirmDialog, setIsOpenConfirmDialog] = useState(false);
    const selector = useSelector(dynamicContentSelector)


    // State management
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 0);
    const [rowsPerPage, setRowsPerPage] = useState(parseInt(searchParams.get('rowsPerPage')) || 5);
    const [searchText, setSearchText] = useState(searchParams.get('search') || '');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [currentContent, setCurrentContent] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false)


    const handleOpenDialog = (content = null) => {
        setCurrentScreen(content);
        setDialogOpen(true);
    };

    const handleCloseDialog = (isSubmitted) => {
        if (isSubmitted) {
            const fetchParams = {
                page: page + 1,
                limit: rowsPerPage,
                type: 'intro',
                ...(searchText && { search: searchText })
            };
            dispatch(DynamicContentsAction.getAll(fetchParams));
        }
        setDialogOpen(false);
        setCurrentScreen(null);
    };
    useEffect(() => {
        const fetchParams = {
            page: page + 1,
            limit: rowsPerPage,
            type: 'intro',
            ...(searchText && { search: searchText })
        };
        dispatch(DynamicContentsAction.getAll(fetchParams));
    }, [page, rowsPerPage, searchText,]);

    // Update URL search params when state changes
    useEffect(() => {
        const params = new URLSearchParams();
        if (page > 0) params.set('page', page);
        if (rowsPerPage !== 5) params.set('rowsPerPage', rowsPerPage);
        if (searchText) params.set('search', searchText);
        setSearchParams(params);
    }, [page, rowsPerPage, searchText, setSearchParams]);



    // Define columns for DataTable
    const columns = [
        
        {
            field: 'title',
            headerName: 'Title',
            width: 250,
            renderCell: ({ row }) => (
                <span>{ row?.title ?? ""}</span>
            )
        },
        {
            field: 'description',
            headerName: 'Description',
            width: 300,
            renderCell: ({ row }) => (
                <span>{ row?.description ?? ""}</span>
            )
        },
        {
            field: 'darkImage',
            headerName: 'Dark Image',
            width: 100,
            renderCell: ({ row }) => (

                row?.darkImage ? (
                    <img
                        src={row.darkImage ? GetReplacedDocumentUrl(row.darkImage) : ""}
                        alt="image"
                        className="w-10 h-10 object-cover rounded"
                    />
                ) : (
                    <span className="text-gray-400">No image</span>
                )
            )
        },
        {
            field: 'lightImage',
            headerName: 'Light Image',
            width: 100,
            renderCell: ({ row }) => (

                row?.lightImage ? (
                    <img
                        src={row.lightImage ? GetReplacedDocumentUrl(row.lightImage) : ""}
                        alt="Dynamic content"
                        className="w-10 h-10 object-cover rounded"
                    />
                ) : (
                    <span className="text-gray-400">No image</span>
                )
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            renderCell: ({ row }) => (
                <div className='flex items-center gap-2'>
                    <Tooltip title="Edit">
                        <IconButton onClick={() => handleEditClick(row)}>
                            <Edit fontSize="small" color="primary" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Remove">
                        <IconButton onClick={() => handleDeleteClick(row)}>
                            <Delete fontSize="small" color="error" />
                        </IconButton>
                    </Tooltip>
                </div>
            )
        }
    ];

    // Handle edit button click
    const handleEditClick = (screen) => {
        setCurrentScreen(screen);
        setIsEditMode(true);
        setDialogOpen(true);
    };

    // Handle add button click - navigates to create page


    // Handle delete confirmation
    const handleDeleteClick = (screen) => {
        setCurrentScreen(screen);
        setIsOpenConfirmDialog(true);
    };

    const handleConfirmDelete = async () => {
        console.log("current screen:", currentScreen)

        try {
            setIsDeleting(true); // Show loading state

            // Make API call
            const response = await DynamicContentApi.delete(currentScreen);

            // Optional: Call parent onSubmit callback if provided

            // Show success feedback
            if (response?.data?.status) {
                setIsDeleting(false)
                setCurrentScreen()
                handleCancelDelete()
                showToast('success', response?.data?.message);
                const fetchParams = {
                    page: page + 1,
                    limit: rowsPerPage,
                    type:'intro',
                    ...(searchText && { search: searchText })
                };
                dispatch(DynamicContentsAction.getAll(fetchParams));
            }
            else {
                setIsDeleting(false)
                showToast('error', response?.data?.message);
            }


            // Reset form if needed


        } catch (error) {
            console.error('API Error:', error);
            setIsDeleting(false)
            // Show error feedback
            showToast('error', error.response?.data?.message ||
                'Failed to remove content. Please try again.',)


        } finally {
            setIsDeleting(false) // Always reset loading state
        }

    };

    const handleCancelDelete = () => {
        setCurrentScreen(null);
        setIsOpenConfirmDialog(false);
    };

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchText(e.target.value);
        setPage(0);
    };


    // Handle pagination changes
    const handleChangePage = (_, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => {
        const newRowsPerPage = parseInt(e.target.value, 10);
        setRowsPerPage(newRowsPerPage);
        setPage(0);
    };

    useEffect(() => {
        console.log("Selector data:", selector?.data);
    },[selector])

    return (
        <div className="">
            {/* Header and Search Bar Row */}
            <div className="flex flex-col gap-2 md:flex-row justify-between items-start md:items-center">
                <div className="sm:flex-auto w-full md:w-3/5">
                    <h1 className="text-lg font-semibold text-gray-900">Intro</h1>
                    <p className="mt-2 text-sm text-gray-700">Manage all intro screens in the system</p>
                </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
                <div className="flex w-full items-center justify-end gap-3">
                    {/* <TextField
                        label={null}
                        variant="outlined"
                        size="small"
                        value={searchText}
                        onChange={handleSearchChange}
                        placeholder="Search screens"
                        className="w-full md:w-[300px] bg-white"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }}
                    /> */}
                    <button
                        onClick={() => handleOpenDialog()}
                        className='cursor-pointer flex gap-2 items-center rounded ring-2 ring-inset ring-blue-600/20 px-4 py-2.5 bg-slate-700 text-sm text-white disabled:ring-gray-300'
                    >
                        <Add fontSize='12px' />
                        Create
                    </button>
                </div>
            </div>

            {/* Data Table */}
            <div className="mt-4 w-full">
                <DataTable
                    columns={columns}
                    rows={selector?.data?.data ?? []} // Empty for now since API is commented out
                    isLoading={selector?.isFetching}
                    emptyMessage="No screens found"
                    // pagination={
                    //     <TablePagination
                    //         rowsPerPageOptions={[5, 10, 25]}
                    //         component="div"
                    //         count={0} // Set to 0 since API is commented out
                    //         rowsPerPage={rowsPerPage}
                    //         page={page}
                    //         onPageChange={handleChangePage}
                    //         onRowsPerPageChange={handleChangeRowsPerPage}
                    //         className="border-t border-gray-200"
                    //     />
                    // }
                />
            </div>
            {dialogOpen && <ScreenContentDialog
                type='intro'
                open={dialogOpen}
                onClose={handleCloseDialog}
                initialData={currentScreen}
                isLoading={isLoading}
            />}


            {/* Confirmation Dialog for Delete */}
            <ConfirmationDialog
                isOpen={isOpenConfirmDialog}
                onNo={handleCancelDelete}
                onYes={handleConfirmDelete}
                title="Confirm Delete"
                description="Are you sure you want to delete this screen?"
                loading={isDeleting}
            />
        </div>
    );
};

export default Intro;