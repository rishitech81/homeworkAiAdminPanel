import React, { useEffect, useRef } from "react";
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

export const SignIn = () => {
  const { login } = useAuth();
  const dispatch = useAppDispatch();
  const selector = useAppSelector(authSelector);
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

  // // React Hook Form initialization
  // const formRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    trigger, // Add this to manually trigger validation
    setValue, // To manually set autofilled values
    reset
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onTouched", // Changed from 'onChange' to 'onTouched'
  });
useEffect(()=>{reset()},[])
  // Detect Chrome autofill and update form state
  useEffect(() => {
    const checkAutofill = () => {
      const emailInput = document.getElementById("email");
      const passwordInput = document.getElementById("password");
  
      if (emailInput?.value && passwordInput?.value) {
        setValue("email", emailInput.value, { shouldValidate: true });
        setValue("password", passwordInput.value, { shouldValidate: true });
        trigger(); // Force validation check
      }
    };
  
    checkAutofill(); // Run once on mount
    const timeout = setTimeout(checkAutofill, 1000);
    return () => clearTimeout(timeout);
  }, [setValue, trigger]);

  const onSubmit = (data) => {
    console.log("Submitted values:", data);
    dispatch(authActions.login(data));
  };
  // useEffect(() => {
  //   // console.log("selector?.data:::",selector)
  //   if (selector?.data && selector?.data?.status && selector?.data?.accessToken) {
  //     showToast('success', 'Login Successful!');
  //     axiosClient.defaults.headers.common = {
  //       'Authorization': 'Bearer ' + selector?.data?.accessToken
  //     };
  //     login()
  //   } else if (selector?.data?.status === false && selector?.data?.message) {
  //     console
  //     showToast('error', selector?.data?.message);
  //     dispatch(authActions.clearMessage())
  //   }
  // }, [selector]);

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
                    <div className="mt-2">
                      <input
                        type="password"
                        placeholder="Password"
                        id="password"
                        autoComplete="current-password"
                        {...register("password")}
                        className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${errors.password
                            ? "outline-red-500 focus:outline-red-500"
                            : ""
                          }`}
                      />
                      {errors.password && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    {/* <div className="flex gap-3">
                      <div className="flex h-6 shrink-0 items-center">
                        <div className="group grid size-4 grid-cols-1">
                          <input
                            id="rememberMe"
                            type="checkbox"
                            {...register("rememberMe")}
                            className="col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 indeterminate:border-indigo-600 indeterminate:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                          />
                          <svg
                            className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <path
                              d="M3 8L6 11L11 3.5"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              className="opacity-0 group-has-indeterminate:opacity-100"
                              d="M3 7H11"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                      <label
                        htmlFor="rememberMe"
                        className="block text-sm/6 text-gray-900"
                      >
                        Remember me
                      </label>
                    </div> */}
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
                      className={`${(isSubmitting || !isValid)?'cursor-default':'cursor-pointer'} flex w-full justify-center items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs ${(isSubmitting || !isValid)?"hover:none":"hover:bg-indigo-700"} focus-visible:outline-0 focus:outline-none   disabled:opacity-50`}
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
            src="https://images.unsplash.com/photo-1496917756835-20cb06e75b4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1908&q=80"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};