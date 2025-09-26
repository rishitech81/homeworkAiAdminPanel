import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  InputLabel,
  CircularProgress,
  IconButton,
  Box,
  Typography,
  Stack,
  styled,
  TextField
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { DynamicContentApi } from '../../api/dynamicContents/DynamicContentApi';
import { showToast } from '../toast/Toast';
import { GetReplacedDocumentUrl } from '../../utils/urlReplace/ReplaceDocumentUrl';

const items = [
  { label: "Intro", value: "intro" },
  { label: "FAQ", value: "faq" },
  { label: "Terms Of Use", value: "terms_of_use" },
  { label: "Help And Support", value: "help_and_support" },
  { label: "Privacy Policy", value: "privacy_policy" }
];

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const FileInputButton = styled(Button)(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  width: 200,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

const PreviewImageBox = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: 150,
  height: 150,
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  border: `1px solid ${theme.palette.divider}`,
  '& img': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
}));

const ClosePreviewButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  top: 4,
  right: 4,
  backgroundColor: theme.palette.error.main,
  color: theme.palette.common.white,
  padding: 4,
  '&:hover': {
    backgroundColor: theme.palette.error.dark,
  },
}));

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    [{ 'color': [] }, { 'background': [] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
};

const formats = [
  'header',
  'bold',
  'italic',
  'underline',
  'strike',
  'blockquote',
  'list',
  'bullet',
  'link',
  'image',
];

const QuillWrapper = ({ label, value, onChange, placeholder, error, helperText }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <Box>
      <InputLabel sx={{ mb: 1, fontWeight: '500' }}>{label}</InputLabel>
      <Box
        sx={{
          border: '1px solid',
          borderColor: error ? 'error.main' : 'divider',
          borderRadius: 1,
          minHeight: 150,
          backgroundColor: 'background.paper',
        }}
      />
      {error && (
        <Typography color="error" variant="caption" sx={{ mt: 1 }}>
          {helperText}
        </Typography>
      )}
    </Box>
  );

  return (
    <Box>
      <InputLabel sx={{ mb: 1, fontWeight: '500' }}>{label}</InputLabel>
      <Box
        sx={{
          border: '1px solid',
          borderColor: error ? 'error.main' : 'divider',
          borderRadius: 1,
          overflow: 'hidden',
          backgroundColor: 'background.paper',
          '& .ql-container': {
            minHeight: 150,
          },
        }}
      >
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
        />
      </Box>
      {error && (
        <Typography color="error" variant="caption" sx={{ mt: 1 }}>
          {helperText}
        </Typography>
      )}
    </Box>
  );
};

const ScreenContentDialog = ({
  open,
  onClose,
  type,
  initialData = null,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [darkFileName, setDarkFileName] = useState('');
  const [lightFileName, setLightFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [darkImagePreview, setDarkImagePreview] = useState('');
  const [lightImagePreview, setLightImagePreview] = useState('');
  const [validationSchema, setValidationSchema] = useState(yup.object().shape({
    title: yup.string().required('Title is required').test(
      'is-not-empty',
      'Title is required',
      value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
    ),
    description: yup.string().required('Description is required').test(
      'is-not-empty',
      'Description is required',
      value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
    )
  }));

  useEffect(() => {
    if (type === 'intro') {
      setValidationSchema(
        yup.object().shape({
          title: yup.string().required('Title is required').test(
            'is-not-empty',
            'Title is required',
            value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
          ),
          description: yup.string().required('Description is required').test(
            'is-not-empty',
            'Description is required',
            value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
          ),
          darkImage: yup
            .mixed()
            .required('Please select a dark mode image')
            .test('is-valid-image', 'Please select a valid image (JPG, JPEG, PNG, or WEBP)', (value) => {
              // Case 1: Value is a File object (new upload)
              if (value instanceof File) {
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
                const fileExtension = value.name.split('.').pop()?.toLowerCase();
                const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];

                // Check both MIME type and file extension
                return allowedTypes.includes(value.type) &&
                  fileExtension &&
                  allowedExtensions.includes(fileExtension);
              }

              // Case 2: Value is a string (existing URL)
              if (typeof value === 'string') {
                return true; // Assume it's a valid image URL
              }

              // Case 3: Initial data has an image (editing scenario)
              if (initialData?.darkImage) {
                return true;
              }

              // Case 4: No valid image provided
              return false;
            }),
          lightImage: yup
            .mixed()
            .required('Please select a light mode image')
            .test('is-valid-image', 'Please select a valid image (JPG, JPEG, PNG, or WEBP)', (value) => {
              // Case 1: Value is a File object (new upload)
              if (value instanceof File) {
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
                const fileExtension = value.name.split('.').pop()?.toLowerCase();
                const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];

                // Check both MIME type and file extension
                return allowedTypes.includes(value.type) &&
                  fileExtension &&
                  allowedExtensions.includes(fileExtension);
              }

              // Case 2: Value is a string (existing URL)
              if (typeof value === 'string') {
                return true; // Assume it's a valid image URL
              }

              // Case 3: Initial data has an image (editing scenario)
              if (initialData?.lightImage) {
                return true;
              }

              // Case 4: No valid image provided
              return false;
            })
        })
      );
    } else {
      setValidationSchema(
        yup.object().shape({
          title: yup.string().required('Title is required').test(
            'is-not-empty',
            'Title is required',
            value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
          ),
          description: yup.string().required('Description is required').test(
            'is-not-empty',
            'Description is required',
            value => value && value.replace(/<[^>]*>/g, '').trim() !== ''
          )
        })
      );
    }
  }, [type, initialData]);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    setValue,
    trigger
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      title: '',
      description: '',
      darkImage: null,
      lightImage: null
    },
    context: { initialData }, // Pass initialData to validation context
    mode: 'onChange',
    reValidateMode: 'onChange'
  });

  const darkImageInput = watch('darkImage');
  const lightImageInput = watch('lightImage');

  useEffect(() => {
    if (darkImageInput instanceof File) {
      const file = darkImageInput;
      setDarkFileName(file.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setDarkImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else if (typeof darkImageInput === 'string') {
      setDarkFileName('Current dark image');
      setDarkImagePreview(GetReplacedDocumentUrl(darkImageInput));
    }
  }, [darkImageInput]);

  useEffect(() => {
    if (lightImageInput instanceof File) {
      const file = lightImageInput;
      setLightFileName(file.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setLightImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else if (typeof lightImageInput === 'string') {
      setLightFileName('Current light image');
      setLightImagePreview(GetReplacedDocumentUrl(lightImageInput));
    }
  }, [lightImageInput]);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setValue('title', initialData.title || '');
      setValue('description', initialData.description || '');

      if (initialData.darkImage) {
        if (typeof initialData.darkImage === 'string') {
          setDarkFileName('Current dark image');
          setValue('darkImage', initialData.darkImage);
          setDarkImagePreview(GetReplacedDocumentUrl(initialData.darkImage));
        } else if (initialData.darkImage instanceof File) {
          setDarkFileName(initialData.darkImage.name);
          setValue('darkImage', initialData.darkImage);
          setDarkImagePreview(URL.createObjectURL(initialData.darkImage));
        }
      }

      if (initialData.lightImage) {
        if (typeof initialData.lightImage === 'string') {
          setLightFileName('Current light image');
          setValue('lightImage', initialData.lightImage);
          setLightImagePreview(GetReplacedDocumentUrl(initialData.lightImage));
        } else if (initialData.lightImage instanceof File) {
          setLightFileName(initialData.lightImage.name);
          setValue('lightImage', initialData.lightImage);
          setLightImagePreview(URL.createObjectURL(initialData.lightImage));
        }
      }
    } else {
      resetForm();
    }
    setSubmitted(false);
  }, [initialData, setValue, reset, open]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDarkFileName('');
    setLightFileName('');
    setDarkImagePreview('');
    setLightImagePreview('');
    setValue('title', '');
    setValue('description', '');
    setValue('darkImage', null);
    setValue('lightImage', null);
    reset();
  };

  useEffect(() => {
    if (type === "help_and_support") {
      setTitle('Help And Support');
      setValue('title', 'Help And Support');
    }
    if (type === "privacy_policy") {
      setTitle('Privacy Policy');
      setValue('title', 'Privacy Policy');
    }
    if (type === "terms_of_use") {
      setTitle('Terms Of Use');
      setValue('title', 'Terms Of Use');
    }
  }, [type])

  const handleClearDarkImage = () => {
    setDarkFileName('');
    setDarkImagePreview('');
    setValue('darkImage', null);
    if (submitted) trigger('darkImage');
  };

  const handleClearLightImage = () => {
    setLightFileName('');
    setLightImagePreview('');
    setValue('lightImage', null);
    if (submitted) trigger('lightImage');
  };

  const handleFormSubmit = async (data) => {
    setSubmitted(true);
    const isValid = await trigger();
    if (!isValid) return;

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append('type', type);
      formData.append('title', data.title);
      formData.append('description', data.description);

      if (type === 'intro') {
        if (data.darkImage instanceof File) {
          formData.append('darkImage', data.darkImage);
        } else if (typeof data.darkImage === 'string') {
          // Keep existing image URL
          formData.append('darkImage', data.darkImage);
        } else if (!initialData) {
          showToast('error', 'Please select a dark mode image');
          setIsLoading(false);
          return;
        }

        if (data.lightImage instanceof File) {
          formData.append('lightImage', data.lightImage);
        } else if (typeof data.lightImage === 'string') {
          // Keep existing image URL
          formData.append('lightImage', data.lightImage);
        } else if (!initialData) {
          showToast('error', 'Please select a light mode image');
          setIsLoading(false);
          return;
        }
      }

      let response;
      if (initialData) {
        if (type !== 'intro') {
          const payload = {
            type,
            title: data.title,
            description: data.description
          };
          response = await DynamicContentApi.update(initialData.id, payload);
        } else {
          response = await DynamicContentApi.update(initialData.id, formData);
        }
      } else {
        if (type === 'intro') {
          response = await DynamicContentApi.create(formData);
        } else {
          const payload = {
            type,
            title: data.title,
            description: data.description
          };
          response = await DynamicContentApi.create(payload);
        }
      }

      if (response?.data?.status) {
        onClose(true);
        showToast('success', response?.data?.message);
        resetForm();
      } else {
        showToast('error', response?.data?.message || 'Operation failed');
      }
    } catch (error) {
      console.error('API Error:', error);
      showToast('error', error.response?.data?.message ||
        `Failed to ${initialData ? 'update' : 'create'} content. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => { onClose(false); resetForm(); }}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          minHeight: '60vh'
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: 2,
          px: 3
        }}
        component="div"
      >
        <Typography variant="h6" fontWeight="600">
          {initialData ? 'Update Content' : 'Create New Content'}
        </Typography>
        <IconButton onClick={() => { onClose(false); resetForm(); }} disabled={isLoading}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ py: 3, px: 3 }}>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="pt-6">
          <Stack spacing={3}>
            {(type === 'intro' || type === 'faq') ? (
              <Box>
                <InputLabel sx={{ mb: 1, fontWeight: '500' }}>Title <span className='text-red-500'>*</span></InputLabel>
                <TextField
                  fullWidth
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setValue('title', e.target.value);
                    if (isDirty || submitted) {
                      trigger('title');
                    }
                  }}
                  error={!!errors.title}
                  helperText={errors.title?.message ?? ''}
                />
              </Box>
            ) : (
              // <QuillWrapper
              //   label="Title"
              //   value={title}
              //   onChange={(value) => {
              //     setTitle(value);
              //     setValue('title', value);
              //     if (isDirty || submitted) {
              //       trigger('title');
              //     }
              //   }}
              //   placeholder="Enter title with formatting..."
              //   error={!!errors.title}
              //   helperText={errors.title?.message ?? ''}
              // />
              <div className='flex items-center gap-2'>
                <span className='font-semibold text-md'>Title:</span>
                <span className='text-md'>{title ?? ""}</span>
              </div>
            )}

            {(type === 'intro' || type === 'faq') ? (
              <Box>
                <InputLabel sx={{ mb: 1, fontWeight: '500' }}>Description <span className='text-red-500'>*</span></InputLabel>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setValue('description', e.target.value);
                    if (isDirty || submitted) {
                      trigger('description');
                    }
                  }}
                  error={!!errors.description}
                  helperText={errors.description?.message ?? ''}
                />
              </Box>
            ) : (
              <QuillWrapper
                label={<>
                  Description
                  <span className='text-red-500'> *</span>
                </>}
                value={description}
                onChange={(value) => {
                  setDescription(value);
                  setValue('description', value);
                  if (isDirty || submitted) {
                    trigger('description');
                  }
                }}
                placeholder="Enter description with formatting..."
                error={!!errors.description}
                helperText={errors.description?.message ?? ''}
              />
            )}

            {type === 'intro' && (
              <>
                <Box>
                  <InputLabel sx={{ fontWeight: '500', mb: 1 }}>Dark Mode Image <span className='text-red-500'>*</span></InputLabel>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FileInputButton
                      component="label"
                      variant="outlined"
                      startIcon={
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor" />
                        </svg>
                      }
                    >
                      {darkFileName || 'Select dark image'}
                      <VisuallyHiddenInput
                        type="file"
                        accept="image/jpeg, image/png, image/webp"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setValue('darkImage', file);
                          }
                        }}
                        disabled={isLoading}
                      />
                    </FileInputButton>

                    {darkImagePreview && (
                      <PreviewImageBox>
                        <img src={darkImagePreview} alt="Dark Mode Preview" />
                        <ClosePreviewButton size="small" onClick={handleClearDarkImage}>
                          <CloseIcon fontSize="small" />
                        </ClosePreviewButton>
                      </PreviewImageBox>
                    )}
                  </Box>
                  {errors?.darkImage && (
                    <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                      {errors.darkImage?.message}
                    </Typography>
                  )}
                </Box>

                <Box>
                  <InputLabel sx={{ fontWeight: '500', mb: 1 }}>Light Mode Image <span className='text-red-500'>*</span></InputLabel>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FileInputButton
                      component="label"
                      variant="outlined"
                      startIcon={
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor" />
                        </svg>
                      }
                    >
                      {lightFileName || 'Select light image'}
                      <VisuallyHiddenInput
                        type="file"
                        accept="image/jpeg, image/png, image/webp"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setValue('lightImage', file);
                          }
                        }}
                        disabled={isLoading}
                      />
                    </FileInputButton>

                    {lightImagePreview && (
                      <PreviewImageBox>
                        <img src={lightImagePreview} alt="Light Mode Preview" />
                        <ClosePreviewButton size="small" onClick={handleClearLightImage}>
                          <CloseIcon fontSize="small" />
                        </ClosePreviewButton>
                      </PreviewImageBox>
                    )}
                  </Box>
                  {errors?.lightImage && (
                    <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                      {errors.lightImage?.message}
                    </Typography>
                  )}
                </Box>

                <Typography variant="caption" sx={{ display: 'block', mt: -2 }}>
                  Accepted formats: JPG, JPEG, PNG, WEBP
                </Typography>
              </>
            )}
          </Stack>
        </form>
      </DialogContent>

      <DialogActions
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          py: 2,
          px: 3,
          justifyContent: 'flex-end'
        }}
      >
        <Button
          onClick={() => { onClose(false); resetForm(); }}
          variant="outlined"
          color='error'
          disabled={isLoading}
          sx={{ px: 3 }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit(handleFormSubmit)}
          variant="contained"
          color="primary"
          disabled={isLoading}
          sx={{ px: 3 }}
        >
          {isLoading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            initialData ? 'Update' : 'Create'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ScreenContentDialog;