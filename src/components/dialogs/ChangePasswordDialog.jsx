import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import CloseIcon from '@mui/icons-material/Close';
import { CircularProgress, IconButton, Tooltip } from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

const passwordSchema = yup.object().shape({
    oldPassword: yup.string()
        .required("Please enter current password"),
    newPassword: yup.string()
        .min(8, "Password must be at least 8 characters")
        .notOneOf([yup.ref('oldPassword')], "You have already used this password")
        .required("Please enter new password"),
    confirmPassword: yup.string()
        .oneOf([yup.ref("newPassword"), null], "Confirm password didn't match")
        .required("Please confirm your password"),
});

const ChangePasswordDialog = ({ isOpen, onClose, onSubmit, isUpdating }) => {
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [confirmPasswordDisabled, setConfirmPasswordDisabled] = useState(true);
    const [hasConfirmedPassword, setHasConfirmedPassword] = useState(false);
    const [prevNewPassword, setPrevNewPassword] = useState('');

    const {
        control: passwordControl,
        handleSubmit: handlePasswordSubmit,
        formState: { errors: passwordErrors, isValid: isPasswordValid },
        watch,
        setValue,
        clearErrors,
        trigger
    } = useForm({
        resolver: yupResolver(passwordSchema),
        mode: "onChange",
    });

    const newPasswordValue = watch("newPassword");
    const oldPasswordValue = watch("oldPassword");
    const confirmPasswordValue = watch("confirmPassword");

    useEffect(() => {
        // Track if user has entered something in confirm password
        if (confirmPasswordValue && confirmPasswordValue.length > 0 && !hasConfirmedPassword) {
            setHasConfirmedPassword(true);
        }
    }, [confirmPasswordValue]);

    useEffect(() => {
        // Check if new password is valid
        const isNewPasswordValid = 
            newPasswordValue && 
            newPasswordValue.length >= 8 && 
            newPasswordValue !== oldPasswordValue;
        
        setConfirmPasswordDisabled(!isNewPasswordValid);
        
        // Only clear confirm password if new password changes (not old password)
        if (newPasswordValue !== prevNewPassword && isNewPasswordValid && hasConfirmedPassword) {
            setValue("confirmPassword", "");
            clearErrors("confirmPassword");
            setHasConfirmedPassword(false);
        }
        
        // Update previous new password value
        setPrevNewPassword(newPasswordValue);
        
        if (!isNewPasswordValid && confirmPasswordValue) {
            setValue("confirmPassword", "");
            clearErrors("confirmPassword");
        }
    }, [newPasswordValue, oldPasswordValue, confirmPasswordValue]);

    const handlePasswordSubmission = (data) => {
        console.log("Password submitted:", data);
        onSubmit(data);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-[51] px-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-screen overflow-y-auto scroll-smooth hide-scrollbar">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">
                        Change Your Password
                    </h2>
                    <Tooltip title="Close">
                        <IconButton onClick={onClose}>
                            <CloseIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                    </Tooltip>
                </div>
                <div className='w-full flex items-center gap-2 pb-4'>
                    <WarningAmberRoundedIcon sx={{fontSize:20,color:"#fd9a00"}}/>
                    <span className='text-xs text-amber-500'>After successfully update you will be redirect to sign in page</span>
                </div>

                <form onSubmit={handlePasswordSubmit(handlePasswordSubmission)} className="space-y-4">
                    {/* Old Password Field */}
                    <div>
                        <label htmlFor="oldPassword" className="block text-sm/6 font-medium text-gray-900">
                            Current Password
                            <span className='text-red-500'> *</span>
                        </label>
                        <div className="mt-2 relative">
                            <Controller
                                name="oldPassword"
                                control={passwordControl}
                                render={({ field }) => (
                                    <>
                                        <input
                                            {...field}
                                            type={showOldPassword ? "text" : "password"}
                                            placeholder="Enter your current password"
                                            id="oldPassword"
                                            className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${passwordErrors.oldPassword ? "outline-red-500 focus:outline-red-500" : ""
                                                }`}
                                        />
                                    </>
                                )}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                                onClick={() => setShowOldPassword(!showOldPassword)}
                            >
                                {showOldPassword ? (
                                    <VisibilityOffOutlinedIcon className="text-lg text-gray-400" />
                                ) : (
                                    <VisibilityOutlinedIcon className="text-lg text-gray-400" />
                                )}
                            </button>
                        </div>
                        {passwordErrors.oldPassword && (
                            <p className="mt-1 text-sm text-red-600">
                                {passwordErrors.oldPassword.message}
                            </p>
                        )}
                    </div>

                    {/* New Password Field */}
                    <div>
                        <label htmlFor="newPassword" className="block text-sm/6 font-medium text-gray-900">
                            New Password
                            <span className='text-red-500'> *</span>
                        </label>
                        <div className="mt-2 relative">
                            <Controller
                                name="newPassword"
                                control={passwordControl}
                                render={({ field }) => (
                                    <>
                                        <input
                                            {...field}
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your new password"
                                            id="newPassword"
                                            className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${passwordErrors.newPassword ? "outline-red-500 focus:outline-red-500" : ""
                                                }`}
                                        />
                                    </>
                                )}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <VisibilityOffOutlinedIcon className="text-lg text-gray-400" />
                                ) : (
                                    <VisibilityOutlinedIcon className="text-lg text-gray-400" />
                                )}
                            </button>
                        </div>
                        {passwordErrors.newPassword && (
                            <p className="mt-1 text-sm text-red-600">
                                {passwordErrors.newPassword.message}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm/6 font-medium text-gray-900">
                            Confirm Password
                            <span className='text-red-500'> *</span>
                        </label>
                        <div className="mt-2 relative">
                            <Controller
                                name="confirmPassword"
                                control={passwordControl}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder={confirmPasswordDisabled ? "Enter a valid new password first" : "Confirm your snew password"}
                                        id="confirmPassword"
                                        disabled={confirmPasswordDisabled}
                                        className={`block w-full rounded-md px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                                           ( passwordErrors.confirmPassword&&!confirmPasswordDisabled) ? "outline-red-500 focus:outline-red-500" : ""
                                        } ${
                                            confirmPasswordDisabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
                                        }`}
                                    />
                                )}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                disabled={confirmPasswordDisabled}
                            >
                                {showConfirmPassword ? (
                                    <VisibilityOffOutlinedIcon className={`text-lg ${confirmPasswordDisabled ? "text-gray-300" : "text-gray-400"}`} />
                                ) : (
                                    <VisibilityOutlinedIcon className={`text-lg ${confirmPasswordDisabled ? "text-gray-300" : "text-gray-400"}`} />
                                )}
                            </button>
                        </div>
                        {passwordErrors.confirmPassword && !confirmPasswordDisabled && (
                            <p className="mt-1 text-sm text-red-600">
                                {passwordErrors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="flex w-full justify-center items-center rounded-md bg-slate-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 cursor-pointer disabled:cursor-default"
                            disabled={!isPasswordValid || isUpdating}
                        >
                            {isUpdating && <CircularProgress color="white" size={16} sx={{ marginRight: "12px" }} />}
                            Update Password
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ChangePasswordDialog;