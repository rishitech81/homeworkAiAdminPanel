import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/Breadcrumb";
import { SubscriptionsData } from "../../../fakeData/subscriptions/Subscriptions";
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import { CircularProgress, IconButton, Tooltip } from "@mui/material";
import SubscriptionDialog from "../../../components/dialogs/SubscriptionDialog";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { subscriptionSelector } from "../../../redux/selectors/subscription/Subscription";
import { SubscriptionAction } from "../../../redux/reducers/subscription/Subscription";
import { useDispatch } from "react-redux";
import { showToast } from "../../../components/toast/Toast";
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import TokenImg from "../../../assets/common/token.png"
import StorageImg from "../../../assets/common/storage.png"
import StarImg from "../../../assets/common/star.png"
import ConfirmationDialog from "../../../components/dialogs/ConfirmationDialog";
export const Subscription = () => {
    const [isOpenSubscriptionModal, setIsOpenSubscriptionModal] = useState(false)
    const [selectedVal, setSelectedVal] = useState()
    const selector = useAppSelector(subscriptionSelector)
    const [subscriptions, setSubscriptions] = useState([])
    const [isOpenConfirmDialog, setIsOpenConfirmDialog] = useState(false)
    const dispatch = useDispatch()
    const handleToggleSubscriptionModal = (toggleVal) => {
        setIsOpenSubscriptionModal(toggleVal)
        setSelectedVal()
    }
    const onSubmitModalData = (data) => {
        console.log("data")
        if (selectedVal) {
            const updatedData = { ...data, id: selectedVal?.id }
            delete updatedData.createdAt
            delete updatedData.updatedAt
            console.log(updatedData)
            dispatch(SubscriptionAction?.update(updatedData))
        }
        else {
            dispatch(SubscriptionAction?.create(data))
        }
    }
    useEffect(() => {
        dispatch(SubscriptionAction?.getAll())
    }, [])
    const handleDelete = (subscription) => {

        setSelectedVal(subscription)
        setIsOpenConfirmDialog(true)
    }
    const handleOnYesConfirm = () => {
        const data = { id: selectedVal?.id }
        dispatch(SubscriptionAction?.delete(data))

    }
    const handleNo = () => {
        setSelectedVal()
        setIsOpenConfirmDialog(false)
    }
    useEffect(() => {
        if (selector && selector?.data && selector?.data?.rows && Array.isArray(selector?.data?.rows) && selector?.data?.rows?.length > 0) {
            setSubscriptions(selector?.data?.rows)
        }
        if (selector?.data && selector?.data?.status && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('success', selector?.data?.message);
            setSelectedVal()
            dispatch(SubscriptionAction?.getAll())
            setIsOpenSubscriptionModal(false)
            setIsOpenConfirmDialog(false)
            dispatch(SubscriptionAction.clearMessage())
        } else if (selector?.data?.status === false && selector?.data?.message && selector?.data?.page === undefined) {
            showToast('error', selector?.data?.message);
            dispatch(SubscriptionAction.clearMessage())
        }
    }, [selector]);





    return (
        <div className="">
            {/* <div className="flex space-x-2 mb-6">
            <Breadcrumb routeSegments={[{ name: "Subscriptions" }]} />
        </div> */}
            <div className="flex justify-end items-center mb-2">
                <div className="sm:flex-auto">
                    <h1 className="text-lg font-semibold text-gray-900">Subscriptions</h1>
                    <p className="mt-2 text-sm text-gray-700">
                        A list of all active subscriptions including plan details, status, renewal dates, and member information.
                    </p>
                </div>
                <button onClick={() => { handleToggleSubscriptionModal(true) }} className="cursor-pointer py-2.5 text-sm px-8 rounded bg-slate-700 text-white">Create</button>
            </div>
            <div className="w-full flex flex-col gap-4 mt-4">
                {selector?.data?.isFetching ?
                    <div className="w-full py-12 flex justify-center items-center">
                        <CircularProgress size={40} sx={{ color: "#3661eb" }} />
                    </div> :
                    subscriptions ? <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {
                            subscriptions?.map((data, index) => {
                                if (data?.isActive) return (
                                    <div key={index} className="relative w-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8">
                                        <h5 className="mb-2 text-xl font-medium text-gray-500 capitalize">{data?.title ?? ""}</h5>
                                        <div className="capitalize px-4 py-1 text-sm rounded-2xl text-[#FF7F23] border border-[#FF7F23] flex justify-between items-center w-fit mb-4 gap-2 font-semibold">
                                         <span >{data?.type==="go"?"Basic":data?.type?? ""}</span>
                                         <img src={StarImg} alt="icon" className="h-4 w-4"/>
                                        </div>
                                       
                                        <div className="flex items-center mb-2 justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-1">
                                                    <img src={TokenImg} alt="token" className="w-5 h-5" />
                                                    <span className="text-sm font-medium text-gray-500">{data?.tokensBalance ?? "0"} Tokens</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <img src={StorageImg} alt="storage" className="w-5 h-5" />
                                                    <span className="text-sm font-medium text-gray-500">{data?.storage ?? "0"} GB Storage</span>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-400 text-sm mb-2 ">{data?.description ?? ""}</p>
                                        <div className="flex items-baseline text-gray-900">
                                            <span className="text-3xl font-semibold">{data?.currency === "INR" ? "₹" : data?.currency}</span>
                                            <span className="text-5xl font-bold tracking-tight">{data?.price ?? "0.00"}</span>
                                            <span className="ms-1 text-xl font-normal text-gray-500">/ {data?.frequency.split('_')
                                                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                                .join(' ')}</span>
                                        </div>
                                        <div className="min-h-[380px] max-h-[380px] overflow-auto">
                                            <ul role="list" className="space-y-3 my-6">
                                                {
                                                    data?.features?.map((feature, featureIndex) => (
                                                        <li key={featureIndex} className="flex items-center">
                                                            <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                                                            </svg>
                                                            <span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">{feature ?? ""}</span>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                        <div className="absolute right-0 top-0">
                                            <button onClick={() => { handleDelete(data) }} type="button" className="text-white bg-red-500 hover:bg-red-600 cursor-pointer rounded-tr-md rounded-bl-md text-sm px-4 py-2 text-center inline-flex items-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                                                    <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </div>
                                        <button onClick={() => { setSelectedVal(data); setIsOpenSubscriptionModal(true) }} type="button" className="text-white bg-slate-700 hover:bg-slate-800 focus:ring-4 focus:outline-none focus:ring-blue-200 font-medium rounded text-sm px-5 py-3 inline-flex justify-center w-full text-center cursor-pointer">Edit plan</button>
                                    </div>
                                )
                            })
                        }
                    </div>
                        :
                        <div className="w-full py-12 flex justify-center items-center">
                            ! No Subscription Found
                        </div>
                }
            </div>
            {isOpenConfirmDialog && <ConfirmationDialog
                isOpen={isOpenConfirmDialog}
                title="Are you sure?"
                description="Do you really want to delete this subscription?"
                onYes={handleOnYesConfirm}
                onNo={handleNo}
            />}
            <SubscriptionDialog isLoading={selector?.data?.isFetching} isOpen={isOpenSubscriptionModal} onClose={() => { handleToggleSubscriptionModal(false) }} initialData={selectedVal} onSubmit={onSubmitModalData} />
        </div >
    )
}