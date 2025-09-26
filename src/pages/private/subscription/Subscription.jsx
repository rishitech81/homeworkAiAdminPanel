import React, { useEffect, useState, useCallback } from "react";
import Breadcrumb from "../../../components/breadcrumb/Breadcrumb";
import { SubscriptionsData } from "../../../fakeData/subscriptions/Subscriptions";
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import {
    CircularProgress,
    IconButton,
    Tooltip,
    TablePagination,
    Avatar,
    Chip,
    Switch,
    TextField,
    InputAdornment,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Box,
    TableBody,
    TableCell,
    TableRow
} from "@mui/material";
import SubscriptionDialog from "../../../components/dialogs/SubscriptionDialog";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { subscriptionSelector } from "../../../redux/selectors/subscription/Subscription";
import { SubscriptionAction } from "../../../redux/reducers/subscription/Subscription";
import { useDispatch } from "react-redux";
import { showToast } from "../../../components/toast/Toast";
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TokenImg from "../../../assets/common/token.png"
import StorageImg from "../../../assets/common/storage.png"
import StarImg from "../../../assets/common/star.png"
import ConfirmationDialog from "../../../components/dialogs/ConfirmationDialog";
import DataTable from "../../../components/tables/dataTable/Datatable";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { SubjectsApi } from "../../../api/subjects/SubjectsApi";
import { SubscriptionApi } from "../../../api/subscription/SubscriptionApi";
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import { Add } from "@mui/icons-material";

export const Subscription = () => {
    const [isOpenSubscriptionModal, setIsOpenSubscriptionModal] = useState(false)
    const [selectedVal, setSelectedVal] = useState()
    const selector = useAppSelector(subscriptionSelector)
    const [subscriptions, setSubscriptions] = useState([])
    const [isOpenConfirmDialog, setIsOpenConfirmDialog] = useState(false)
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [searchText, setSearchText] = useState('')
    const [debouncedSearchText, setDebouncedSearchText] = useState('')
    const [isFeaturesDialogOpen, setIsFeaturesDialogOpen] = useState(false)
    const [selectedFeatures, setSelectedFeatures] = useState([])
    const [selectedFeatureTitle, setSelectedFeatureTitle] = useState('')
    const [statusChangeSubscription, setStatusChangeSubscription] = useState(null)
    const dispatch = useDispatch()
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchText(searchText);
        }, 500); // 500ms debounce delay

        return () => {
            clearTimeout(handler);
        };
    }, [searchText]);

    const handleToggleSubscriptionModal = (toggleVal) => {
        setIsOpenSubscriptionModal(toggleVal)
        if (!toggleVal) setSelectedVal()
    }

    const onSubmitModalData = (data) => {
        if (selectedVal) {
            const updatedData = { ...data, id: selectedVal?.id }
            delete updatedData.createdAt
            delete updatedData.updatedAt
            // dispatch(SubscriptionAction?.update(updatedData))


            setIsSubmitting(true)
            SubscriptionApi?.update(updatedData).then((res) => {
                setIsSubmitting(false)
                if (res?.data?.status) {
                    showToast('success', res.data.message);
                    setSelectedVal()
                    setIsOpenSubscriptionModal(false);
                    // Refresh the list
                    const fetchParams = {
                        page: page + 1,
                        limit: rowsPerPage,
                        ...(searchText && { search: searchText })
                    };
                    dispatch(SubscriptionAction.getAll(fetchParams));
                }
                else {
                    showToast('error', res?.data?.message);
                }
            }).catch((err) => {
                setIsSubmitting(false)
                showToast('error', 'An error occurred while updating the subscription');
            });
        }
        else {
            // dispatch(SubscriptionAction?.create(data))
            setIsSubmitting(true)
            SubscriptionApi?.create(data).then((res) => {
                setIsSubmitting(false)
                if (res?.data?.status) {
                    showToast('success', res.data.message);
                    setSelectedVal(null);
                    setIsOpenSubscriptionModal(false);
                    // Refresh the list
                    const fetchParams = {
                        page: page + 1,
                        limit: rowsPerPage,
                        ...(searchText && { search: searchText })
                    };
                    dispatch(SubscriptionAction.getAll(fetchParams));
                }
                else {
                    showToast('error', res?.data?.message);
                }
            }).catch((err) => {
                setIsSubmitting(false)
                showToast('error', 'An error occurred while updating the subscription');
            });
        }
    }

    useEffect(() => {
        const fetchParams = {
            page: page + 1,
            limit: rowsPerPage,
            ...(debouncedSearchText && { search: debouncedSearchText }),
        };
        dispatch(SubscriptionAction?.getAll(fetchParams))
    }, [page, rowsPerPage, debouncedSearchText])



    const handleOnYesConfirm = () => {
        if (statusChangeSubscription) {
            const updatedData = {
                ...statusChangeSubscription,
                isActive: !statusChangeSubscription.isActive
            }
            setIsSubmitting(true)
            SubscriptionApi?.update(updatedData).then((res) => {
                setIsSubmitting(false)
                if (res?.data?.status) {
                    showToast('success', res.data.message);
                    setSelectedVal()
                    setIsOpenConfirmDialog(false)
                    // Refresh the list
                    const fetchParams = {
                        page: page + 1,
                        limit: rowsPerPage,
                        ...(searchText && { search: searchText })
                    };
                    dispatch(SubscriptionAction.getAll(fetchParams));
                }
                else {
                    showToast('error', res?.data?.message);
                }
            }).catch((err) => {
                setIsSubmitting(false)
                showToast('error', 'An error occurred while updating the subscription');
            });
            setStatusChangeSubscription(null)
        }

    }

    const handleNo = () => {
        setSelectedVal()
        setStatusChangeSubscription(null)
        setIsOpenConfirmDialog(false)
    }

    const handleView = (subscription) => {
        setSelectedVal(subscription)
        setIsOpenSubscriptionModal(true)
    }

    const handleStatusChange = (subscription) => {
        setStatusChangeSubscription(subscription)
        setIsOpenConfirmDialog(true)
    }

    const handleViewFeatures = (features, title) => {
        setSelectedFeatures(features)
        setSelectedFeatureTitle(title)
        setIsFeaturesDialogOpen(true)
    }

    const handleSearchChange = (e) => {
        setSearchText(e.target.value)
        setPage(0)
    }

    useEffect(() => {
        if (selector && selector?.data && selector?.data?.rows && Array.isArray(selector?.data?.rows)) {
            setSubscriptions(selector?.data?.rows)
        }
        if (selector?.data && selector?.data?.status && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('success', selector?.data?.message);
            setSelectedVal()
            setIsOpenSubscriptionModal(false)
            setIsOpenConfirmDialog(false)
            dispatch(SubscriptionAction.clearMessage())
        } else if (selector?.data?.status === false && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('error', selector?.data?.message);
            dispatch(SubscriptionAction.clearMessage())
        }
    }, [selector]);

    // Custom Table Body with loading state
    const CustomTableBody = ({ loading, rows, columns, emptyMessage }) => {
        if (loading) {
            return (
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={columns?.length} align="center" sx={{ py: 8 }}>
                            <CircularProgress size={30} sx={{ color: "#3661eb" }} />
                            {/* <div className="mt-2 text-gray-500 "><CircularProgress size={24}/></div> */}
                        </TableCell>
                    </TableRow>
                </TableBody>
            );
        }

        if (rows.length === 0) {
            return (
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                            <div className="text-gray-500">{emptyMessage}</div>
                        </TableCell>
                    </TableRow>
                </TableBody>
            );
        }

        return (
            <TableBody>
                {rows.map((row, index) => (
                    <TableRow key={index}>
                        {columns.map((column) => (
                            <TableCell key={column.field} width={column.width}>
                                {column.renderCell ? column.renderCell({ row }) : row[column.field]}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        );
    };

    // Define columns for DataTable
    const columns = [
        {
            field: 'title',
            headerName: 'Plan Name',
            width: 200,
            renderCell: ({ row }) => (
                <div className="font-medium text-gray-900 capitalize flex flex-col items-startg ap-1">
                    <span>{row.title}</span>
                    <span className="text-xs text-slate-400 line-clamp-2">{row?.description}</span>
                </div>
            )
        },
        {
            field: 'type',
            headerName: 'Type',
            width: 120,
            renderCell: ({ row }) => (
                <Chip
                    label={row?.type === "go" ? "Basic" : row?.type === "pro" ? "Pro" : row?.type}
                    size="small"
                    color={row.type === "pro" ? "primary" : "default"}
                />
            )
        },
        {
            field: 'tokens',
            headerName: 'Tokens',
            width: 120,
            renderCell: ({ row }) => (
                <div className="flex items-center gap-1">
                    {/* <img src={TokenImg} alt="token" className="w-4 h-4" /> */}
                    <span>{row?.tokensBalance}</span>
                </div>
            )
        },
        {
            field: 'storage',
            headerName: 'Storage (GB)',
            width: 120,
            renderCell: ({ row }) => (
                <div className="flex items-center gap-1">
                    {/* <img src={StorageImg} alt="storage" className="w-4 h-4" /> */}
                    <span>{row?.storage}</span>
                </div>
            )
        },
        {
            field: 'price',
            headerName: 'Price',
            width: 150,
            renderCell: ({ row }) => (
                <div className="flex items-baseline w-36">
                    <span className="text-sm">{row?.currency === "INR" ? "₹" : row?.currency}</span>
                    <span className="text-lg font-bold">{row?.price ?? 0}</span>
                    <span className="text-xs text-gray-500 ml-1">
                        / {row?.frequency?.split('_')
                            .map(word => word?.charAt(0)?.toUpperCase() + word.slice(1))
                            .join(' ')}
                    </span>
                </div>
            )
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 100,
            renderCell: ({ row }) => (
                <Switch
                    checked={row?.isActive}
                    onChange={() => handleStatusChange(row)}
                    color="success"
                />
            )
        },
        {
            field: 'features',
            headerName: 'Features',
            width: 100,
            renderCell: ({ row }) => (
                <Tooltip title="View Features">
                    <IconButton
                        size="small"
                        onClick={() => handleViewFeatures(row?.features, row?.title)}
                        color="warning"
                    >
                        <VisibilityIcon fontSize="small" />
                        <span className="text-sm ml-1">View</span>
                    </IconButton>
                </Tooltip>
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            renderCell: ({ row }) => (
                <div className="flex space-x-1">
                    <Tooltip title="Edit">
                        <IconButton size="small" onClick={() => { setSelectedVal(row); setIsOpenSubscriptionModal(true) }}>
                            <EditIcon fontSize="small" color="primary" />
                        </IconButton>
                    </Tooltip>
                    {/* <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => handleDelete(row)}>
                            <DeleteRoundedIcon fontSize="small" />
                        </IconButton>
                    </Tooltip> */}
                </div>
            )
        }
    ];

    // Handle pagination changes
    const handleChangePage = (_, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => {
        setRowsPerPage(parseInt(e.target.value, 10));
        setPage(0);
    };

    const getConfirmationMessage = () => {
        if (statusChangeSubscription) {
            return `Are you sure you want to ${statusChangeSubscription.isActive ? 'deactivate' : 'activate'} the "${statusChangeSubscription.title}" subscription?`
        }
        return `Do you really want to delete the "${selectedVal?.title}" subscription?`
    }

    return (
        <div className="">
            <div className="flex flex-col gap-2 xl:flex-row justify-between items-start xl:items-center mb-4">
                <div className="sm:flex-auto w-full xl:w-3/5">
                    <h1 className="text-lg font-semibold text-gray-900">Subscriptions</h1>
                    <p className="mt-2 text-sm text-gray-700">
                        A list of all active subscriptions including plan details, status, renewal dates, and member information.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row gap-2 justify-end items-end xl:items-center w-full xl:w-2/5 mt-4 md:mt-0">
                    <TextField
                        size="small"
                        variant="outlined"
                        placeholder="Search subscriptions..."
                        value={searchText}
                        onChange={handleSearchChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: selector?.data?.isFetching && (
                                <InputAdornment position="end">
                                    <CircularProgress size={16} />
                                </InputAdornment>
                            )
                        }}
                        className="w-full md:w-auto"
                    />
                    <Button
                        onClick={() => { handleToggleSubscriptionModal(true) }}
                        variant="contained"
                        color="primary"
                        sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, }}
                    >
                        <Add fontSize='12px' />
                        Create
                    </Button>
                    {/* <button className="cursor-pointer py-2.5 text-sm px-8 rounded bg-slate-700 text-white whitespace-nowrap">
                        Create</button> */}
                </div>
            </div>

            <div className="bg-white rounded-lg shadow mt-4">


                <DataTable
                    columns={columns}
                    rows={subscriptions}
                    isLoading={selector?.isFetching}
                    emptyMessage="No subscriptions found"
                    customTableBody={CustomTableBody}
                />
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
            </div>

            {isOpenConfirmDialog && <ConfirmationDialog
                isOpen={isOpenConfirmDialog}
                title="Are you sure?"
                description={getConfirmationMessage()}
                onYes={handleOnYesConfirm}
                onNo={handleNo}
                type="update"
                loading={isSubmitting}
            />}

            <SubscriptionDialog
                isLoading={isSubmitting}
                isOpen={isOpenSubscriptionModal}
                onClose={() => { handleToggleSubscriptionModal(false) }}
                initialData={selectedVal}
                onSubmit={onSubmitModalData}
                viewMode={true}
            />

            {/* Features Dialog */}
            <Dialog
                open={isFeaturesDialogOpen}
                onClose={() => setIsFeaturesDialogOpen(false)}
                maxWidth="md"
                fullWidth
            >
                <DialogTitle className="flex justify-between items-center">
                    <span>Features of {selectedFeatureTitle}</span>
                    <IconButton
                        aria-label="close"
                        onClick={() => setIsFeaturesDialogOpen(false)}
                        size="small"
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <Box className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {selectedFeatures?.map((feature, index) => (
                            <div key={index} className="flex items-center p-2 bg-amber-500/20 rounded-md">
                                <TaskAltRoundedIcon sx={{ color: "#fd9a00" }} className="mt-0.5 mr-2 flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                            </div>
                        ))}
                    </Box>
                </DialogContent>
            </Dialog>
        </div>
    )
}