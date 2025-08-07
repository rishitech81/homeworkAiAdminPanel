import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  InputLabel,
  MenuItem,
  FormControl,
  Select
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CommonBackButton } from '../../../../components/buttons/BackButton';

const items = [
  { label: "Intro", value: "intro" },
  { label: "FAQ", value: "faq" },
  { label: "Terms Of Use", value: "terms_of_use" },
  { label: "Help And Support", value: "help_and_support" },
  { label: "Privacy Policy", value: "privacy_policy" }
];

// Validation schema
const schema = yup.object().shape({
  type: yup.string().required('Please choose type'),
  title: yup.string().required('Please enter title'),
  description: yup.string().required('Please enter description'),
  dynamicimage: yup.mixed().test(
    'fileType',
    'Only image files are accepted',
    (value) => {
      if (!value || value.length === 0) return true; // Allow empty
      const file = value[0];
      return file && ['image/jpeg', 'image/png', 'image/gif'].includes(file.type);
    }
  )
});

const ScreenContentCreate = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    watch
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Prepare form data for file upload
      const formData = new FormData();
      formData.append('type', data.type);
      formData.append('title', data.title);
      formData.append('description', data.description);
      if (data.dynamicimage[0]) {
        formData.append('dynamicimage', data.dynamicimage[0]);
      }

      // Here you would call your API
      // await dispatch(createScreenContent(formData));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // On success, navigate back or to listing
      navigate('/screens');
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header with back button and title */}
      <CommonBackButton  />
      <div className="flex flex-col gap-2 w-full">
        
        <div className="sm:flex-auto w-full md:w-3/5">
          <h1 className="text-lg font-semibold text-gray-900">Create Screen Content</h1>
          <p className="mt-2 text-sm text-gray-700">Add new content for your screens</p>
        </div>
      </div>

      {/* Form container */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '60vh',
          minWidth:'300px',
          mt: 4
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 500 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Type Dropdown */}
              <FormControl fullWidth error={!!errors.type}>
                <InputLabel id="type-label">Type</InputLabel>
                <Select
                  labelId="type-label"
                  id="type"
                  label="Type"
                  value={watch('type') || ''}
                  onChange={(e) => setValue('type', e.target.value)}
                  disabled={isSubmitting}
                >
                  {items.map((item) => (
                    <MenuItem key={item.value} value={item.value}>
                      {item.label}
                    </MenuItem>
                  ))}
                </Select>
                {errors.type && (
                  <Typography color="error" variant="caption">
                    {errors.type.message}
                  </Typography>
                )}
              </FormControl>

              <TextField
                fullWidth
                label="Title"
                {...register('title')}
                error={!!errors.title}
                helperText={errors.title?.message}
                disabled={isSubmitting}
              />

              <TextField
                fullWidth
                label="Description"
                multiline
                rows={4}
                {...register('description')}
                error={!!errors.description}
                helperText={errors.description?.message}
                disabled={isSubmitting}
              />

              <Box>
                <InputLabel htmlFor="dynamicimage">Dynamic Image</InputLabel>
                <input
                  id="dynamicimage"
                  type="file"
                  accept="image/*"
                  {...register('dynamicimage')}
                  style={{ 
                    marginTop: '8px',
                    width: '100%',
                    padding: '8px 0'
                  }}
                  disabled={isSubmitting}
                />
                {errors.dynamicimage && (
                  <Typography color="error" variant="caption">
                    {errors.dynamicimage.message}
                  </Typography>
                )}
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
                <Button
                  variant="outlined"
                  onClick={handleBack}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={isSubmitting}
                  sx={{ minWidth: 120 }}
                >
                  {isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Create'
                  )}
                </Button>
              </Box>
            </Box>
          </form>
        </Paper>
      </Box>
    </div>
  );
};

export default ScreenContentCreate;