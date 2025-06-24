import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { showToast } from "../../components/toast/Toast";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/auth/Auth";
import Logo from "../../assets/brand/logo.png";
import { authActions } from "../../redux/reducers/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { authSelector } from "../../redux/selectors/auth/authSelector";
import { CircularProgress } from "@mui/material";
import axiosClient from "../../api/axiosClient";
import BackgroundImg from '../../assets/backgrounds/sign_in.png';
import { Visibility, VisibilityOff } from "@mui/icons-material"; // Import the icons

export const SignIn = () => {
  const { login } = useAuth();
  const dispatch = useAppDispatch();
  const selector = useAppSelector(authSelector);
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  // Toggle password visibility
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => event.preventDefault();

  // Validation schema using Yup
  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email address")
      .required("Please enter your email"),
    password: Yup.string()
      // .min(8, "Password must be at least 8 characters")
      .required("Please enter your password"),
    rememberMe: Yup.boolean(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    trigger,
    setValue,
    reset
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onTouched",
  });

  useEffect(() => { reset() }, [])

  useEffect(() => {
    const checkAutofill = () => {
      const emailInput = document.getElementById("email");
      const passwordInput = document.getElementById("password");

      if (emailInput?.value && passwordInput?.value) {
        setValue("email", emailInput.value, { shouldValidate: true });
        setValue("password", passwordInput.value, { shouldValidate: true });
        trigger();
      }
    };

    checkAutofill();
    const timeout = setTimeout(checkAutofill, 1000);
    return () => clearTimeout(timeout);
  }, [setValue, trigger]);

  const onSubmit = (data) => {
    console.log("Submitted values:", data);
    dispatch(authActions.login(data));
  };

  return (
    <div>
      <div className="flex h-screen">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-sm lg:w-96">
            <div>
              <img
                className="h-10 w-auto"
                src={Logo}
                alt="Your Company"
              />
              <h2 className="mt-8 text-2xl/9 font-bold tracking-tight text-gray-900">
                Sign in to your account
              </h2>
            </div>
            <div className="mt-10">
              <div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Email address
                    </label>
                    <div className="mt-2">
                      <input
                        type="email"
                        placeholder="Email address"
                        id="email"
                        autoComplete="email"
                        {...register("email")}
                        className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${errors.email
                          ? "outline-red-500 focus:outline-red-500"
                          : ""
                          }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="password"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Password
                    </label>
                    <div className="mt-2 relative">
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Password"
                          id="password"
                          autoComplete="current-password"
                          {...register("password")}
                          className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 pr-10 ${errors.password
                              ? "outline-red-500 focus:outline-red-500"
                              : ""
                            }`}
                        />
                        <button
                          type="button"
                          className="cursor-pointer absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="text-sm/6">
                      <Link
                        to="/forgot-password"
                        className="font-semibold text-indigo-600 hover:text-indigo-500"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  </div>
                  <div>
                    <button
                      type="submit"
                      className={`${(isSubmitting || !isValid) ? 'cursor-default' : 'cursor-pointer'} flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs ${(isSubmitting || !isValid) ? "hover:none" : "hover:bg-indigo-700"} focus-visible:outline-0 focus:outline-none   disabled:opacity-50`}
                      disabled={isSubmitting || !isValid}
                    >
                      {selector?.isFetching && <CircularProgress color="white" size={16} sx={{ marginRight: "12px" }} />}
                      Sign in
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="relative hidden w-0 flex-1 lg:block">
          <img
            className="absolute inset-0 size-full object-cover"
            src={BackgroundImg}
            alt="bg"
          />
        </div>
      </div>
    </div>
  );
};