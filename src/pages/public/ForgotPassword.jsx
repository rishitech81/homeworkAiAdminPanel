import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { showToast } from "../../components/toast/Toast";
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import Logo from "../../assets/brand/logo.png";
import { AuthApi } from "../../api/auth/AuthApi";
import { CircularProgress } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [timer, setTimer] = useState(30);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingResend, setIsLoadingResend] = useState(false);
    const [confirmPasswordDisabled, setConfirmPasswordDisabled] = useState(true);
    const [hasConfirmedPassword, setHasConfirmedPassword] = useState(false);
    const navigate = useNavigate();

    // Validation schemas
    const emailSchema = Yup.object().shape({
        email: Yup.string()
            .email("Invalid email address")
            .required("Please enter your email"),
    });

    const otpSchema = Yup.object().shape({
        otp: Yup.string()
            .length(6, "OTP must be 6 characters")
            .required("Please enter OTP"),
    });

    const passwordSchema = Yup.object().shape({
        newPassword: Yup.string()
            .min(8, "Password must be at least 8 characters")
            .required("Please enter new password"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("newPassword"), null], "Confirm password not matched")
            .required("Please enter confirm password"),
    });

    // Forms setup
    const {
        control: emailControl,
        handleSubmit: handleEmailSubmit,
        formState: { errors: emailErrors, isValid: isEmailValid },
        trigger: emailTrigger,
        getValues: getEmailControllerValues,
        reset: resetEmailController
    } = useForm({
        resolver: yupResolver(emailSchema),
        mode: "onChange",
    });

    const {
        control: otpControl,
        handleSubmit: handleOtpSubmit,
        formState: { errors: otpErrors, isValid: isOtpValid },
        reset: resetOTPController
    } = useForm({
        resolver: yupResolver(otpSchema),
        mode: "onChange",
    });

    const {
        control: passwordControl,
        handleSubmit: handlePasswordSubmit,
        formState: { errors: passwordErrors, isValid: isPasswordValid },
        watch,
        setValue,
        clearErrors,
        reset: resetPasswordController
    } = useForm({
        resolver: yupResolver(passwordSchema),
        mode: "onChange",
    });

    const newPasswordValue = watch("newPassword");
    const confirmPasswordValue = watch("confirmPassword");

    // Timer effect
    useEffect(() => {
        let interval;
        if (step === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    // Password confirmation logic
    useEffect(() => {
        // Track if user has entered something in confirm password
        if (confirmPasswordValue && confirmPasswordValue.length > 0 && !hasConfirmedPassword) {
            setHasConfirmedPassword(true);
        }
    }, [confirmPasswordValue]);

    useEffect(() => {
        // Check if new password is valid
        const isNewPasswordValid = newPasswordValue && newPasswordValue.length >= 8;

        setConfirmPasswordDisabled(!isNewPasswordValid);

        // Clear confirm password and errors when new password changes after confirmation
        if (hasConfirmedPassword && isNewPasswordValid) {
            // setValue("confirmPassword", "");
            // clearErrors("confirmPassword");
            setHasConfirmedPassword(false);
        }

        if (!isNewPasswordValid && confirmPasswordValue) {
            setValue("confirmPassword", "");
            clearErrors("confirmPassword");
        }
    }, [newPasswordValue, confirmPasswordValue, hasConfirmedPassword]);

    const handleEmailSubmission = async (data) => {
        console.log("data:", data)
        setIsLoading(true)
        try {
            // Call the API with the data
            const response = await AuthApi.sendForgetOtp(data);

            // Handle successful response
            setIsLoading(false)
            if (response?.data?.status) {
                showToast("success", response?.data?.message ?? "OTP sent to your email");
                setStep(2);
                setTimer(30);
            }
            else {
                showToast("error", response?.data?.message ?? "User not found");
            }
        } catch (error) {
            setIsLoading(false)
            // Handle error
            console.error("API error:", error);
            showToast("error", error.response?.data?.message || "Failed to send OTP");
        } finally {
            setIsLoading(false);
        }
    };
    const handleResendOTP = async () => {

        const data = { email: getEmailControllerValues("email") }
        console.log("data:", data)
        setIsLoadingResend(true)
        try {
            // Call the API with the data
            const response = await AuthApi.resendForgetOtp(data);

            // Handle successful response
            setIsLoadingResend(false)
            if (response?.data?.status) {
                showToast("success", response?.data?.message ?? "OTP sent to your email");
                setStep(2);
                setTimer(30);
            }
            else {
                showToast("error", response?.data?.message ?? "User not found");
            }
        } catch (error) {
            setIsLoadingResend(false)
            // Handle error
            console.error("API error:", error);
            showToast("error", error.response?.data?.message || "Failed to send OTP");
        } finally {
            setIsLoadingResend(false);
        }
    };

    const handleOtpSubmission = async (data) => {
        console.log("OTP submitted:", data);
        console.log("email controller:", getEmailControllerValues("email"));
        const updatedData = { email: getEmailControllerValues("email"), otp: data?.otp }
        setIsLoading(true)
        try {
            // Call the API with the data
            const response = await AuthApi.verifyForgetOtp(updatedData);

            // Handle successful response
            setIsLoading(false)
            console.log("API response:", response);
            if (response?.data?.status) {
                showToast("success", response?.data?.message ?? "OTP verified successfully");
                setStep(3);
            }
            else {
                showToast("error", response?.data?.message ?? "OTP does not match");
            }

        } catch (error) {
            setIsLoading(false)
            // Handle error
            console.error("API error:", error);
            showToast("error", error.response?.data?.message || "Failed to verify OTP");
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordSubmission = async (data) => {
        console.log("Password submitted:", data);
        const updatedData = { ...getEmailControllerValues(), ...data }
        setIsLoading(true)
        try {
            // Call the API with the data
            const response = await AuthApi.putNewPassword(updatedData);

            // Handle successful response
            setIsLoading(false)
            console.log("API response:", response);
            if (response?.data?.status) {
                showToast("success", response?.data?.message ?? "New password set successfully");
                resetEmailController();
                resetOTPController();
                resetPasswordController();
                setStep(1);
                navigate('/')
            }
            else {
                showToast("error", response?.data?.message ?? "Failed to set new password");
                setStep(3);
            }
        } catch (error) {
            setIsLoading(false)
            // Handle error
            console.error("API error:", error);
            showToast("error", error.response?.data?.message || "Failed to set new password");
        } finally {
            setIsLoading(false);
        }
    };



    return (
        <div>
            <div className="flex h-screen">

                <div className="relative hidden w-0 flex-1 lg:block">
                    <img
                        className="absolute inset-0 size-full object-cover cursor-pointer"
                        src="https://img.freepik.com/free-photo/top-view-desk-concept-with-laptop_23-2148482603.jpg?t=st=1744685626~exp=1744689226~hmac=2e7d55cf44119f571e13ce25325f1a78c0a03f4b73f06e1a98ef17fe5d061e13&w=1480"
                        alt=""
                    />
                </div>
                <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                    <div className="mx-auto w-full max-w-sm lg:w-96">
                        <div>
                            <img className="h-10 w-auto cursor-pointer" src={Logo} alt="Your Company" />
                            <h2 className="mt-8 text-2xl/9 font-bold tracking-tight text-gray-900">
                                {step === 1 ? "Reset Your Password" : step === 2 ? "Verify Your OTP" : "Create New Password"}
                            </h2>
                            <p className="mt-2 text-sm/6 text-gray-500">
                                {step === 1
                                    ? "We'll send you an OTP to reset your password"
                                    : step === 2
                                        ? "Enter the 6-digit OTP sent to your email"
                                        : "Create a new password for your account"}
                            </p>
                        </div>

                        <div className="mt-10">
                            {/* Step 1: Email Input */}
                            {step === 1 && (
                                <form onSubmit={handleEmailSubmit(handleEmailSubmission)} className="space-y-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                                            Email address
                                        </label>
                                        <div className="mt-2">
                                            <Controller
                                                name="email"
                                                control={emailControl}
                                                render={({ field }) => (
                                                    <>
                                                        <input
                                                            {...field}
                                                            type="email"
                                                            placeholder="Enter your email"
                                                            id="email"
                                                            autoComplete="email"
                                                            className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${emailErrors.email ? "outline-red-500 focus:outline-red-500" : ""
                                                                }`}
                                                        />
                                                        {emailErrors.email && (
                                                            <p className="mt-1 text-sm text-red-600">
                                                                {emailErrors.email.message}
                                                            </p>
                                                        )}
                                                    </>
                                                )}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <button
                                            type="submit"
                                            className={`flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs ${isEmailValid && "hover:bg-indigo-700"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 ${!isEmailValid ? 'cursor-default' : 'cursor-pointer'}`}
                                            disabled={!isEmailValid}
                                        >
                                            {isLoading && <CircularProgress color="white" size={16} sx={{ marginRight: "12px" }} />}
                                            Send
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Step 2: OTP Input */}
                            {step === 2 && (
                                <form onSubmit={handleOtpSubmit(handleOtpSubmission)} className="space-y-6">
                                    <div>
                                        <label htmlFor="otp" className="block text-sm/6 font-medium text-gray-900">
                                            One Time Password (OTP)
                                        </label>
                                        <div className="mt-2">
                                            <Controller
                                                name="otp"
                                                control={otpControl}
                                                render={({ field }) => (
                                                    <>
                                                        <input
                                                            {...field}
                                                            type="text"
                                                            inputMode="numeric"
                                                            pattern="[0-9]*"
                                                            maxLength={6}
                                                            onInput={(e) => {
                                                                e.target.value = e.target.value.replace(/[^0-9]/g, '');
                                                            }}
                                                            placeholder="Enter 6-digit OTP"
                                                            id="otp"
                                                            className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${otpErrors.otp ? "outline-red-500 focus:outline-red-500" : ""
                                                                }`}
                                                        />
                                                        {otpErrors.otp && (
                                                            <p className="mt-1 text-sm text-red-600">
                                                                {otpErrors.otp.message}
                                                            </p>
                                                        )}
                                                    </>
                                                )}
                                            />
                                        </div>
                                        <div className="mt-2 flex items-center justify-between">
                                            <span className="text-sm text-gray-500">
                                                {timer > 0 ? `Resend OTP in ${timer}s` : "Didn't receive OTP?"}
                                            </span>
                                            {timer === 0 && <button
                                                type="button"
                                                onClick={handleResendOTP}
                                                disabled={timer > 0}
                                                className={`text-sm font-medium cursor-pointer flex items-center ${timer > 0 ? "text-gray-400 cursor-not-allowed" : "text-indigo-600 hover:text-indigo-500"
                                                    }`}
                                            >
                                                {isLoadingResend && <CircularProgress color="white" size={12} sx={{ marginRight: "12px" }} />}
                                                Resend OTP
                                            </button>}
                                        </div>
                                    </div>
                                    <div>
                                        <button
                                            type="submit"
                                            className={`flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs ${isOtpValid && "hover:bg-indigo-700"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 ${!isOtpValid ? 'cursor-default' : 'cursor-pointer'}`}
                                            disabled={!isOtpValid}
                                        >
                                            {isLoading && <CircularProgress color="white" size={16} sx={{ marginRight: "12px" }} />}
                                            Verify OTP
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Step 3: New Password */}
                            {step === 3 && (
                                <form onSubmit={handlePasswordSubmit(handlePasswordSubmission)} className="space-y-6">
                                    <div>
                                        <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">
                                            New Password
                                        </label>
                                        <div className="mt-2 relative">
                                            <Controller
                                                name="newPassword"
                                                control={passwordControl}
                                                render={({ field }) => (
                                                    <input
                                                        {...field}
                                                        type={showPassword ? "text" : "password"}
                                                        placeholder="Enter your new password"
                                                        id="password"
                                                        className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${passwordErrors.newPassword ? "outline-red-500 focus:outline-red-500" : ""
                                                            }`}
                                                    />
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
                                    <div>
                                        <label htmlFor="confirmPassword" className="block text-sm/6 font-medium text-gray-900">
                                            Confirm Password
                                        </label>
                                        <div className="mt-2 relative">
                                            <Controller
                                                name="confirmPassword"
                                                control={passwordControl}
                                                render={({ field }) => (
                                                    <input
                                                        {...field}
                                                        type={showConfirmPassword ? "text" : "password"}
                                                        placeholder={confirmPasswordDisabled ? "Enter valid password first" : "Confirm your new password"}
                                                        id="confirmPassword"
                                                        disabled={confirmPasswordDisabled}
                                                        className={`block w-full rounded-md px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${(passwordErrors.confirmPassword && !confirmPasswordDisabled) ? "outline-red-500 focus:outline-red-500" : ""
                                                            } ${confirmPasswordDisabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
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
                                            className={`flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs ${isPasswordValid && "hover:bg-indigo-700"
                                                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 ${!isPasswordValid ? 'cursor-default' : 'cursor-pointer'
                                                }`}
                                            disabled={!isPasswordValid || isLoading}
                                        >
                                            {isLoading && <CircularProgress color="inherit" size={16} sx={{ marginRight: "12px" }} />}
                                            Update Password
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                    <div className="w-full flex py-4  justify-center items-center text-indigo-700"><Link to="/">Back to Login</Link></div>
                </div>

            </div>
        </div>
    );
};