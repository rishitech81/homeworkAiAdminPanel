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
import { useSearchParams } from 'react-router-dom';
import DataTable from '../../../components/tables/dataTable/Datatable';
import { SubjectsAction } from '../../../redux/reducers/subjects/Subjects';
import { subjectsSelector } from '../../../redux/selectors/subjects/Subjects';
import { showToast } from '../../../components/toast/Toast';
import ConfirmationDialog from '../../../components/dialogs/ConfirmationDialog';
import { SubjectsApi } from '../../../api/subjects/SubjectsApi';
// Validation Schema
const subjectSchema = {
    subject: {
        required: "Please enter subject name"
    }
};

const Subjects = () => {
    const dispatch = useDispatch();
    const selector = useSelector(subjectsSelector);
    const [searchParams, setSearchParams] = useSearchParams();
    const [openModal, setOpenModal] = useState(false);
    const [currentSubject, setCurrentSubject] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isOpenConfirmDialog, setIsOpenConfirmDialog] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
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

    // Update URL search params when state changes
    useEffect(() => {
        const params = new URLSearchParams();
        if (page > 0) params.set('page', page);
        if (rowsPerPage !== 5) params.set('rowsPerPage', rowsPerPage);
        if (searchText) params.set('search', searchText);
        setSearchParams(params);
    }, [page, rowsPerPage, searchText, setSearchParams]);

    // Fetch subjects when dependencies change
    useEffect(() => {
        const fetchParams = {
            page: page + 1,
            limit: rowsPerPage,
            ...(searchText && { search: searchText })
        };
        dispatch(SubjectsAction.getAll(fetchParams));
    }, [page, rowsPerPage, searchText, dispatch]);

    // Handle API responses and show toast messages
    useEffect(() => {
        if (selector?.data && selector?.data?.status && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('success', selector.data.message);
            setCurrentSubject(null);
            setOpenModal(false);
            setIsOpenConfirmDialog(false);
            dispatch(SubjectsAction.clearMessage());

            // Refresh the list
            const fetchParams = {
                page: page + 1,
                limit: rowsPerPage,
                ...(searchText && { search: searchText })
            };
            dispatch(SubjectsAction.getAll(fetchParams));
        }
        else if (selector?.data?.status === false && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('error', selector.data.message);
            dispatch(SubjectsAction.clearMessage());
        }
    }, [selector]);

    // Set form values when currentSubject changes
    useEffect(() => {
        if (currentSubject) {
            setValue("subject", currentSubject.subject);
        } else {
            reset();
        }
    }, [currentSubject, setValue, reset]);

    // Define columns for DataTable
    const columns = [
        {
            field: 'subject',
            headerName: 'Subject Name',
            width: 100,
            renderCell: ({ row }) => (
                <div className="font-medium text-gray-900">
                    {row?.subject ?? ""}
                </div>
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            sortable: false, // Disable sorting for actions column
            filterable: false,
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
    const handleEditClick = (subject) => {
        setCurrentSubject(subject);
        setIsEditMode(true);
        setOpenModal(true);
    };

    // Handle add button click
    const handleAddClick = () => {
        setCurrentSubject(null);
        setIsEditMode(false);
        setOpenModal(true);
    };

    // Handle delete confirmation
    const handleDeleteClick = (subject) => {
        setCurrentSubject(subject);
        setIsOpenConfirmDialog(true);
    };

    const handleConfirmDelete = () => {
        dispatch(SubjectsAction.delete({ id: currentSubject.id }));
    };

    const handleCancelDelete = () => {
        setCurrentSubject(null);
        setIsOpenConfirmDialog(false);
    };

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchText(e.target.value);
        setPage(0);
    };

    // Handle form submission
    const onSubmit = async (data) => {
        if (isEditMode) {
            const updatedData = { ...data, id: currentSubject.id };
            setIsSubmitting(true)
            SubjectsApi?.update(updatedData).then((res) => {
                setIsSubmitting(false)
                if (res?.data?.status) {
                    showToast('success', res.data.message);
                    setCurrentSubject(null);
                    setOpenModal(false);
                    // Refresh the list
                    const fetchParams = {
                        page: page + 1,
                        limit: rowsPerPage,
                        ...(searchText && { search: searchText })
                    };
                    dispatch(SubjectsAction.getAll(fetchParams));
                }
                else {
                    showToast('error', res?.data?.message);
                }
            }).catch((err) => {
                setIsSubmitting(false)
                showToast('error', 'An error occurred while updating the subject');
            });
        } else {
            setIsSubmitting(true)
            SubjectsApi?.create(data).then((res) => {
                setIsSubmitting(false)
                if (res?.data?.status) {
                    showToast('success', res.data.message);
                    setCurrentSubject(null);
                    setOpenModal(false);
                    // Refresh the list
                    const fetchParams = {
                        page: page + 1,
                        limit: rowsPerPage,
                        ...(searchText && { search: searchText })
                    };
                    dispatch(SubjectsAction.getAll(fetchParams));
                }
                else {
                    showToast('error', res?.data?.message);
                }
            }).catch((err) => {
                setIsSubmitting(false)
                showToast('error', 'An error occurred while updating the subject');
            });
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
                    <h1 className="text-lg font-semibold text-gray-900">Subjects</h1>
                    <p className="mt-2 text-sm text-gray-700">Manage all subjects in the system</p>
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
                        placeholder="Search subjects"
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
                        onClick={handleAddClick}
                        className='cursor-pointer flex gap-2 items-center rounded ring-2 ring-inset ring-blue-600/20 px-4 py-2.5 bg-slate-700 text-sm text-white disabled:bg-slate-400 disabled:ring-0'
                        disabled={selector?.isFetching}
                    >
                        
                        <>
                            <Add fontSize='12px' />
                            Create
                        </>

                    </button>
                </div>
            </div>

            {/* Data Table */}
            <div className="mt-4 w-full">
                <DataTable
                    columns={columns}
                    rows={selector?.data?.rows || []}
                    isLoading={selector?.isFetching}
                    emptyMessage="No subjects found"
                    pagination={
                        <TablePagination
                            rowsPerPageOptions={[5, 10, 25]}
                            component="div"
                            count={selector?.data?.totalRows || 0}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            className="border-t border-gray-200"
                        />
                    }
                />
            </div>

            {/* Subject Form Modal */}
            <Dialog
                open={openModal}
                onClose={() => !selector?.isFetching && setOpenModal(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: '0.5rem',
                        boxShadow: 'none',
                        overflow: 'visible'
                    }
                }}
            >
                <div className="flex justify-between items-center mb-4 px-6 pt-6">
                    <h2 className="text-xl font-bold">
                        {isEditMode ? 'Edit Subject' : 'Add New Subject'}
                    </h2>
                    <Tooltip title="Close">
                        <IconButton
                            onClick={() => {
                                if (!selector?.isFetching) {
                                    reset();
                                    setCurrentSubject(null);
                                    setIsEditMode(false);
                                    setOpenModal(false)
                                }
                            }
                            }

                            size="small"
                            disabled={selector?.isFetching}
                        >
                            <CloseIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                    </Tooltip>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-2 px-6">
                        <label className="block text-sm text-gray-700 mb-2" htmlFor="subject">
                            Subject Name <span className='text-red-500'>*</span>
                        </label>
                        <input
                            id="subject"
                            type="text"
                            className={`w-full px-3 py-2 text-sm border rounded-md ${errors.subject ? 'border-red-500' : 'border-gray-300'
                                }`}
                            disabled={selector?.isFetching}
                            {...register("subject", subjectSchema.subject)}
                        />
                        {errors.subject && (
                            <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-3 p-6 py-4 bg-gray-100">
                        <button
                            type="button"
                            onClick={() => { setOpenModal(false); reset(); setCurrentSubject(null); setIsEditMode(false); }}
                            className="cursor-pointer py-2.5 text-sm px-8 border border-gray-300 rounded hover:bg-gray-100 transition-colors duration-200"
                            disabled={selector?.isFetching}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer py-2.5 text-sm px-8 rounded flex justify-center items-center bg-slate-700 text-white gap-2"
                            disabled={selector?.isFetching}
                        >
                            {isSubmitting &&
                                <CircularProgress color="inherit" size={20} sx={{ marginRight: "12px" }} />
                            }

                            {isEditMode ? 'Update' : 'Create'}

                        </button>
                    </div>
                </form>
            </Dialog>

            {/* Confirmation Dialog for Delete */}
            <ConfirmationDialog
                open={isOpenConfirmDialog}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Confirm Delete"
                message="Are you sure you want to delete this subject?"
                loading={selector?.isFetching}
            />
        </div>
    );
};

export default Subjects;