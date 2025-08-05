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
import { Edit, Add, Search } from '@mui/icons-material';
import { useSearchParams, useNavigate } from 'react-router-dom';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { showToast } from '../../../components/toast/Toast';
import ConfirmationDialog from '../../../components/dialogs/ConfirmationDialog';
import ScreenContentDialog from '../../../components/dialogs/ScreenContentCreateDialog';


const Screens = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [openModal, setOpenModal] = useState(false);
    const [currentScreen, setCurrentScreen] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isOpenConfirmDialog, setIsOpenConfirmDialog] = useState(false);

    // React Hook Form setup
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
        setValue
    } = useForm();

    // State management
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 0);
    const [rowsPerPage, setRowsPerPage] = useState(parseInt(searchParams.get('rowsPerPage')) || 5);
    const [searchText, setSearchText] = useState(searchParams.get('search') || '');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [currentContent, setCurrentContent] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleOpenDialog = (content = null) => {
        setCurrentContent(content);
        setDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setDialogOpen(false);
        setCurrentContent(null);
    };

    const handleSubmitForm = async (formData) => {
        setIsLoading(true);
        try {
            // Handle API call here
            console.log('Submitting:', formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Close dialog on success
            handleCloseDialog();
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setIsLoading(false);
        }
    };
    // Update URL search params when state changes
    useEffect(() => {
        const params = new URLSearchParams();
        if (page > 0) params.set('page', page);
        if (rowsPerPage !== 5) params.set('rowsPerPage', rowsPerPage);
        if (searchText) params.set('search', searchText);
        setSearchParams(params);
    }, [page, rowsPerPage, searchText, setSearchParams]);

    // Commented out API call for now as per requirements
    /*
    useEffect(() => {
        const fetchParams = {
            page: page + 1,
            limit: rowsPerPage,
            ...(searchText && { search: searchText })
        };
        dispatch(ScreensAction.getAll(fetchParams));
    }, [page, rowsPerPage, searchText, dispatch]);
    */

    // Define columns for DataTable
    const columns = [
        {
            field: 'name',
            headerName: 'Screen Name',
            width: 250,
            renderCell: ({ row }) => (
                <div className="font-medium text-gray-900">
                    {row?.name ?? ""}
                </div>
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            renderCell: ({ row }) => (
                <Tooltip title="Edit">
                    <IconButton onClick={() => handleEditClick(row)}>
                        <Edit fontSize="small" color="primary" />
                    </IconButton>
                </Tooltip>
            )
        }
    ];

    // Handle edit button click
    const handleEditClick = (screen) => {
        setCurrentScreen(screen);
        setIsEditMode(true);
        setOpenModal(true);
    };

    // Handle add button click - navigates to create page
    

    // Handle delete confirmation
    const handleDeleteClick = (screen) => {
        setCurrentScreen(screen);
        setIsOpenConfirmDialog(true);
    };

    const handleConfirmDelete = () => {
        // dispatch(ScreensAction.delete({ id: currentScreen.id }));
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

    // Handle form submission
    const onSubmit = (data) => {
        if (isEditMode) {
            const updatedData = { ...data, id: currentScreen.id };
            // dispatch(ScreensAction.update(updatedData));
        } else {
            // dispatch(ScreensAction.create(data));
        }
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
            {/* Header and Search Bar Row */}
            <div className="flex flex-col gap-2 md:flex-row justify-between items-start md:items-center">
                <div className="sm:flex-auto w-full md:w-3/5">
                    <h1 className="text-lg font-semibold text-gray-900">Screens</h1>
                    <p className="mt-2 text-sm text-gray-700">Manage all screens in the system</p>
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
                        placeholder="Search screens"
                        className="w-full md:w-[300px] bg-white"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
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
                    rows={[]} // Empty for now since API is commented out
                    isLoading={false}
                    emptyMessage="No screens found"
                    pagination={
                        <TablePagination
                            rowsPerPageOptions={[5, 10, 25]}
                            component="div"
                            count={0} // Set to 0 since API is commented out
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            className="border-t border-gray-200"
                        />
                    }
                />
            </div>
            {dialogOpen&&<ScreenContentDialog
                open={dialogOpen}
                onClose={handleCloseDialog}
                onSubmit={handleSubmit}
                initialData={currentContent}
                isLoading={isLoading}
            />}


            {/* Confirmation Dialog for Delete */}
            <ConfirmationDialog
                open={isOpenConfirmDialog}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Confirm Delete"
                message="Are you sure you want to delete this screen?"
                loading={false}
            />
        </div>
    );
};

export default Screens;