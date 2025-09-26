import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import CloseIcon from '@mui/icons-material/Close';
import { Button, CircularProgress, IconButton, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const subscriptionSchema = yup.object().shape({
    title: yup.string().required('Please enter title').max(100, 'Title must be less than 100 characters'),
    description: yup.string().required('Please enter description').max(500, 'Description must be less than 500 characters'),
    price: yup.number()
        .required('Please enter price')
        .min(0.01, 'Price must be greater than 0')
        .positive('Price must be greater than 0'),
    tokensBalance: yup.number().required('Please enter tokens').min(0, 'Tokens cannot be negative'),
    storage: yup.number().required('Please enter storage').min(0, 'Storage cannot be negative'),
    frequency: yup.string().required('Please enter frequency').oneOf(['monthly', 'yearly', 'quarterly', 'half_yearly'], 'Invalid frequency'),
    currency: yup.string().required('Please choose currency').oneOf(['USD', 'INR'], 'Invalid currency'),
    type: yup.string().required('Please select plan type').oneOf(['pro', 'go'], 'Please select plan type'),
    features: yup.array().of(
        yup.string().required('Feature cannot be empty')
    ).min(1, 'At least one feature is required'),
});

const types = [
    {
        value: "pro",
        label: "Pro"
    },
    {
        value: "go",
        label: "Basic"
    }
];

const SubscriptionDialog = ({ isOpen, onClose, onSubmit, initialData, isLoading }) => {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitted, isDirty },
        watch,
        setValue,
        trigger,
    } = useForm({
        resolver: yupResolver(subscriptionSchema),
        defaultValues: {
            title: '',
            description: '',
            price: 0,
            frequency: 'monthly',
            currency: 'INR',
            type: '',
            features: [''],
        }
    });

    const features = watch('features') || [''];
    const [isVisible, setIsVisible] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsMounted(true);
            setTimeout(() => setIsVisible(true), 10);
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsMounted(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    useEffect(() => {
        if (initialData) {
            reset(initialData);
        } else {
            reset({
                title: '',
                description: '',
                price: 0,
                frequency: 'monthly',
                currency: 'INR',
                type: '',
                features: [''],
            });
        }
    }, [initialData, isOpen, reset]);

    const addFeature = () => {
        setValue('features', [...features, '']);
    };

    const removeFeature = (index) => {
        if (features?.length > 1) {
            const updatedFeatures = features?.filter((_, i) => i !== index);
            setValue('features', updatedFeatures);
            trigger('features');
        }
    };

    const handleFeatureChange = (index, value) => {
        const newFeatures = [...features];
        newFeatures[index] = value;
        setValue('features', newFeatures);
    };
    useEffect(() => { console.log("errors:", errors) }, [errors])
    if (!isMounted) return null;

    return (
        <div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-[51] px-4"
            style={{
                transition: 'opacity 0.3s ease',
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none'
            }}
        >
            <div
                className="bg-white rounded-lg  pb-0 w-full max-w-md max-h-screen overflow-y-auto scroll-smooth hide-scrollbar"
                style={{
                    transition: 'all 0.3s ease',
                    transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                    opacity: isVisible ? 1 : 0
                }}
            >
                <div className="flex justify-between items-center mb-4 px-6 pt-6">
                    <h2 className="text-xl font-bold">
                        {initialData ? 'Update Subscription' : 'Create Subscription'}
                    </h2>
                    <Tooltip title="Close">
                        <IconButton onClick={onClose}>
                            <CloseIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                    </Tooltip>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-2 px-6">
                        <label className="block text-sm text-gray-700 mb-2" htmlFor="title">
                            Title <span className='text-red-500'>*</span>
                        </label>
                        <Controller
                            name="title"
                            control={control}
                            render={({ field }) => (
                                <input
                                    {...field}
                                    id="title"
                                    type="text"
                                    className={`w-full px-3 py-2 text-sm border rounded-md ${errors?.title ? 'border-red-500' : 'border-gray-300'}`}
                                />
                            )}
                        />
                        {errors?.title && (
                            <p className="text-red-500 text-xs mt-1">{errors?.title?.message}</p>
                        )}
                    </div>

                    <div className="mb-2 px-6">
                        <label className="block text-sm text-gray-700 mb-2" htmlFor="description">
                            Description <span className='text-red-500'>*</span>
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            render={({ field }) => (
                                <textarea
                                    {...field}
                                    id="description"
                                    rows={3}
                                    className={`w-full text-sm px-3 py-2 border rounded-md ${errors?.description ? 'border-red-500' : 'border-gray-300'}`}
                                />
                            )}
                        />
                        {errors?.description && (
                            <p className="text-red-500 text-xs mt-1">{errors?.description?.message}</p>
                        )}
                    </div>
                    <div className="grid grid-cols-1 gap-4 mb-2 px-6">
                        <div>
                            <label className="block text-sm text-gray-700 mb-2" htmlFor="price">
                                Price <span className='text-red-500'>*</span>
                            </label>
                            <Controller
                                name="price"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        className={`w-full text-sm px-3 py-2 border rounded-md ${errors?.price ? 'border-red-500' : 'border-gray-300'}`}
                                        onKeyDown={(e) => {
                                            // Prevent 'e', 'E', and more than 2 decimal places
                                            if (e.key === 'e' || e.key === 'E' || e.key === '-' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                                                e.preventDefault();
                                            }

                                            // Get current value and cursor position
                                            const currentValue = e.target.value;
                                            const decimalIndex = currentValue.indexOf('.');

                                            // If there's a decimal point and user is typing after it
                                            if (decimalIndex !== -1 && e.target.selectionStart > decimalIndex) {
                                                // Count existing decimal digits
                                                const decimalDigits = currentValue.length - decimalIndex - 1;

                                                // If already 2 decimal digits, prevent any further input after decimal
                                                if (decimalDigits >= 2 &&
                                                    e.key !== 'Backspace' &&
                                                    e.key !== 'Delete' &&
                                                    e.key !== 'ArrowLeft' &&
                                                    e.key !== 'ArrowRight' &&
                                                    e.key !== 'Tab') {
                                                    e.preventDefault();
                                                }
                                            }
                                        }}
                                        onWheel={(e) => {
                                            // Prevent input value change on scroll
                                            e.target.blur();
                                        }}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            // If there's a decimal point
                                            if (value.includes('.')) {
                                                const parts = value.split('.');

                                                // If more than 2 digits after decimal, truncate to 2
                                                if (parts[1] && parts[1].length > 2) {
                                                    e.target.value = `${parts[0]}.${parts[1].substring(0, 2)}`;
                                                }
                                            }

                                            // Update the form field
                                            field.onChange(e);
                                        }}
                                        onBlur={(e) => {
                                            // Ensure exactly 2 decimal places on blur
                                            if (e.target.value) {
                                                const numValue = parseFloat(e.target.value);
                                                if (!isNaN(numValue)) {
                                                    e.target.value = numValue.toFixed(2);
                                                    field.onChange(e.target.value);
                                                }
                                            }
                                        }}
                                        style={{
                                            MozAppearance: 'textfield',
                                            WebkitAppearance: 'none',
                                            margin: 0
                                        }}
                                    />
                                )}
                            />
                            {errors?.price && (
                                <p className="text-red-500 text-xs mt-1">{errors?.price?.message}</p>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-2 px-6">
                        <div className="">
                            <label className="block text-sm text-gray-700 mb-2" htmlFor="type">
                                Plan Type <span className='text-red-500'>*</span>
                            </label>
                            <Controller
                                name="type"
                                control={control}
                                render={({ field }) => (
                                    <select
                                        {...field}
                                        id="type"
                                        className={`w-full px-3 py-2 text-sm border rounded-md ${errors?.type ? 'border-red-500' : 'border-gray-300'}`}
                                    >
                                        <option value="">Select Plan Type</option>
                                        {types?.map((typeOption) => (
                                            <option key={typeOption?.value} value={typeOption?.value}>
                                                {typeOption?.label}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            />
                            {errors?.type && (
                                <p className="text-red-500 text-xs mt-1">{errors?.type?.message}</p>
                            )}
                        </div>

                        <div className="mb-2">
                            <label className="block text-sm text-gray-700 mb-2" htmlFor="frequency">
                                Frequency <span className='text-red-500'>*</span>
                            </label>
                            <Controller
                                name="frequency"
                                control={control}
                                render={({ field }) => (
                                    <select
                                        {...field}
                                        id="frequency"
                                        className={`w-full px-3 py-2 text-sm border rounded-md ${errors?.frequency ? 'border-red-500' : 'border-gray-300'}`}
                                    >
                                        <option value="monthly">Monthly</option>
                                        <option value="yearly">Yearly</option>
                                        <option value="quarterly">Quarterly</option>
                                        <option value="half_yearly">Half Yearly</option>
                                    </select>
                                )}
                            />
                            {errors?.frequency && (
                                <p className="text-red-500 text-xs mt-1">{errors?.frequency?.message}</p>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-2 px-6">
                        <div>
                            <label className="block text-sm text-gray-700 mb-2" htmlFor="price">
                                Tokens <span className='text-red-500'>*</span>
                            </label>
                            <Controller
                                name="tokensBalance"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="tokensBalance"
                                        type="number"
                                        step="0.01"
                                        className={`w-full text-sm px-3 py-2 border rounded-md ${errors?.tokensBalance ? 'border-red-500' : 'border-gray-300'}`}
                                        onKeyDown={(e) => {
                                            // Prevent 'e', 'E', and more than 2 decimal places
                                            if (e.key === 'e' || e.key === 'E' || e.key === '-' || e.key === '.' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                                                e.preventDefault();
                                            }

                                            // Get current value and cursor position
                                            const currentValue = e.target.value;
                                            const decimalIndex = currentValue.indexOf('.');

                                            // If there's a decimal point and user is typing after it
                                            if (decimalIndex !== -1 && e.target.selectionStart > decimalIndex) {
                                                // Count existing decimal digits
                                                const decimalDigits = currentValue.length - decimalIndex - 1;

                                                // If already 2 decimal digits, prevent any further input after decimal
                                                if (decimalDigits >= 2 &&
                                                    e.key !== 'Backspace' &&
                                                    e.key !== 'Delete' &&
                                                    e.key !== 'ArrowLeft' &&
                                                    e.key !== 'ArrowRight' &&
                                                    e.key !== 'Tab') {
                                                    e.preventDefault();
                                                }
                                            }
                                        }}
                                        onWheel={(e) => {
                                            // Prevent input value change on scroll
                                            e.target.blur();
                                        }}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            // If there's a decimal point
                                            if (value.includes('.')) {
                                                const parts = value.split('.');
                                                // If more than 2 digits after decimal, truncate to 2
                                                if (parts[1] && parts[1].length > 2) {
                                                    e.target.value = `${parts[0]}.${parts[1].substring(0, 2)}`;
                                                }
                                            }

                                            // Update the form field
                                            field.onChange(e);
                                        }}
                                        onBlur={(e) => {
                                            // Ensure exactly 2 decimal places on blur
                                            if (e.target.value) {
                                                const numValue = parseFloat(e.target.value);
                                                if (!isNaN(numValue)) {
                                                    e.target.value = numValue.toFixed(2);
                                                    field.onChange(e.target.value);
                                                }
                                            }
                                        }}
                                        style={{
                                            MozAppearance: 'textfield',
                                            WebkitAppearance: 'none',
                                            margin: 0
                                        }}
                                    />
                                )}
                            />
                            {errors?.tokensBalance && (
                                <p className="text-red-500 text-xs mt-1">{errors?.tokensBalance?.message}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm text-gray-700 mb-2" htmlFor="price">
                                Storage (GB) <span className='text-red-500'>*</span>
                            </label>
                            <Controller
                                name="storage"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="storage"
                                        type="number"
                                        step="0.01"
                                        className={`w-full text-sm px-3 py-2 border rounded-md ${errors?.storage ? 'border-red-500' : 'border-gray-300'}`}
                                        onKeyDown={(e) => {
                                            // Prevent 'e', 'E', and more than 2 decimal places
                                            if (e.key === 'e' || e.key === 'E' || e.key === '-' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                                                e.preventDefault();
                                            }

                                            // Get current value and cursor position
                                            const currentValue = e.target.value;
                                            const decimalIndex = currentValue.indexOf('.');

                                            // If there's a decimal point and user is typing after it
                                            if (decimalIndex !== -1 && e.target.selectionStart > decimalIndex) {
                                                // Count existing decimal digits
                                                const decimalDigits = currentValue.length - decimalIndex - 1;

                                                // If already 2 decimal digits, prevent any further input after decimal
                                                if (decimalDigits >= 2 &&
                                                    e.key !== 'Backspace' &&
                                                    e.key !== 'Delete' &&
                                                    e.key !== 'ArrowLeft' &&
                                                    e.key !== 'ArrowRight' &&
                                                    e.key !== 'Tab') {
                                                    e.preventDefault();
                                                }
                                            }
                                        }}
                                        onWheel={(e) => {
                                            // Prevent input value change on scroll
                                            e.target.blur();
                                        }}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            // If there's a decimal point
                                            if (value.includes('.')) {
                                                const parts = value.split('.');

                                                // If more than 2 digits after decimal, truncate to 2
                                                if (parts[1] && parts[1].length > 2) {
                                                    e.target.value = `${parts[0]}.${parts[1].substring(0, 2)}`;
                                                }
                                            }

                                            // Update the form field
                                            field.onChange(e);
                                        }}
                                        onBlur={(e) => {
                                            // Ensure exactly 2 decimal places on blur
                                            if (e.target.value) {
                                                const numValue = parseFloat(e.target.value);
                                                if (!isNaN(numValue)) {
                                                    e.target.value = numValue.toFixed(2);
                                                    field.onChange(e.target.value);
                                                }
                                            }
                                        }}
                                        style={{
                                            MozAppearance: 'textfield',
                                            WebkitAppearance: 'none',
                                            margin: 0
                                        }}
                                    />
                                )}
                            />
                            {errors?.storage && (
                                <p className="text-red-500 text-xs mt-1">{errors?.storage?.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="mb-2 px-6">
                        <label className="block text-sm text-gray-700 mb-2">Features <span className='text-red-500'>*</span></label>

                        {features?.map((feature, index) => (
                            <div key={index} className="mb-2">
                                <div className="flex items-center gap-2">
                                    <Controller
                                        name={`features.${index}`}
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                value={feature}
                                                onChange={(e) => {
                                                    field.onChange(e);
                                                    handleFeatureChange(index, e.target.value);
                                                }}
                                                type="text"
                                                className={`flex-1 px-3 py-2 text-sm border rounded-md ${errors?.features?.[index] ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                                placeholder="Enter feature"
                                            />
                                        )}
                                    />

                                    {/* Show both Add and Delete buttons for the last index if there are features */}
                                    {index === features?.length - 1 && features?.length > 0 && (
                                        <>
                                            <Tooltip title="Add feature">
                                                <IconButton
                                                    onClick={addFeature}
                                                    className="border border-gray-300 rounded-md hover:bg-gray-100"
                                                    size="small"
                                                    style={{ transition: 'all 0.2s ease' }}
                                                >
                                                    <AddIcon sx={{ fontSize: 20 }} />
                                                </IconButton>
                                            </Tooltip>

                                            {features?.length > 1 && (
                                                <Tooltip title="Remove feature">
                                                    <IconButton
                                                        onClick={() => removeFeature(index)}
                                                        size="small"
                                                        style={{ transition: 'all 0.2s ease' }}
                                                    >
                                                        <DeleteIcon sx={{ fontSize: 20, color: "red" }} />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                        </>
                                    )}

                                    {/* Show only Delete button for non-last indices */}
                                    {index !== features?.length - 1 && (
                                        <Tooltip title="Remove feature">
                                            <IconButton
                                                onClick={() => removeFeature(index)}
                                                size="small"
                                                style={{ transition: 'all 0.2s ease' }}
                                            >
                                                <DeleteIcon sx={{ fontSize: 20, color: "red" }} />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                </div>

                                {/* Show error message for individual feature */}
                                {index > 0 && errors?.features?.[index] && (
                                    <p className="text-red-500 text-xs mt-1 ml-1">
                                        {errors?.features?.[index]?.message}
                                    </p>
                                )}
                            </div>
                        ))}

                        {/* Show general features error */}
                        {(errors?.features && typeof errors?.features?.message === 'string') && (
                            <p className="text-red-500 text-xs mt-1">{errors?.features?.message}</p>
                        )}
                        {(isSubmitted && features?.length === 1 && features[0]?.trim() === '') && (
                            <p className="text-red-500 text-xs mt-1">At least one feature is required</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-4 space-x-3 p-6 py-4 bg-gray-100">
                        <Button variant='outlined' color='error' onClick={onClose}>Cancel</Button>
                        {/* <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer py-2.5 text-sm px-8 border border-gray-300 rounded hover:bg-gray-100 transition-colors duration-200"
                        >
                            Cancel
                        </button> */}
                        <Button
                            onClick={handleSubmit(onSubmit)}
                            variant="contained"
                            color="primary"
                            sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, }}
                        >
                            {isLoading && <CircularProgress color="white" size={20} sx={{ marginRight: "12px" }} />}
                            {initialData ? 'Update' : 'Create'}
                        </Button>
                        {/* <button
                            type="submit"
                            className="cursor-pointer py-2.5 text-sm px-8 rounded bg-slate-700 text-white"
                        >
                            {isLoading && <CircularProgress color="white" size={20} sx={{ marginRight: "12px" }} />}
                            {initialData ? 'Update' : 'Create'}
                        </button> */}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SubscriptionDialog;