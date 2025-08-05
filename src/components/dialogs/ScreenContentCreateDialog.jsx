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
  styled
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

// Styled hidden input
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
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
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

// ReactQuill wrapper with consistent MUI border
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
  onSubmit,
  initialData = null,
  isLoading = false
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');

  const validationSchema = yup.object().shape({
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
    dynamicimage: yup.mixed().test(
    'fileType',
    'Only JPEG, PNG, or GIF images are accepted',
    (value) => {
      // If no file is selected, it's valid (since it's optional)
      if (!value || value.length === 0) return true;
      
      // If a file is selected, validate its type
      const file = value[0];
      return file && ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'].includes(file.type);
    }
  )
  });

  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset, 
    watch,
    setValue,
    trigger
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      title: '',
      description: '',
      dynamicimage: null
    }
  });

  const imageInput = watch('dynamicimage');

  useEffect(() => {
    if (imageInput?.[0]) {
      setFileName(imageInput[0].name);
    } else {
      setFileName('');
    }
  }, [imageInput]);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setValue('title', initialData.title || '');
      setValue('description', initialData.description || '');
    } else {
      setTitle('');
      setDescription('');
      setValue('title', '');
      setValue('description', '');
      setValue('dynamicimage', null);
    }
  }, [initialData, setValue]);

  useEffect(() => {
    setValue('title', title);
    trigger('title');
  }, [title, setValue, trigger]);

  useEffect(() => {
    setValue('description', description);
    trigger('description');
  }, [description, setValue, trigger]);

  const handleFormSubmit = (data) => {
    onSubmit({
      title: data.title,
      description: data.description,
      dynamicimage: data.dynamicimage?.[0] || null
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
        <IconButton onClick={onClose} disabled={isLoading}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ py: 3, px: 3 }}>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Stack spacing={3}>
            <QuillWrapper
              label="Title"
              value={title}
              onChange={setTitle}
              placeholder="Enter title with formatting..."
              error={!!errors.title}
              helperText={errors.title?.message}
            />
            <QuillWrapper
              label="Description"
              value={description}
              onChange={setDescription}
              placeholder="Enter description with formatting..."
              error={!!errors.description}
              helperText={errors.description?.message}
            />

            {/* Image Upload */}
            <Box>
              <InputLabel sx={{ fontWeight: '500', mb: 1 }}>Dynamic Image</InputLabel>
              <FileInputButton
                component="label"
                variant="outlined"
                fullWidth
                startIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor" />
                  </svg>
                }
              >
                {fileName || 'Select an image'}
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  {...register('dynamicimage')}
                  disabled={isLoading}
                />
              </FileInputButton>
              {errors.dynamicimage && (
                <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                  {errors.dynamicimage.message}
                </Typography>
              )}
              <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                Accepted formats: JPEG, PNG, GIF
              </Typography>
            </Box>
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
          onClick={onClose}
          variant="outlined"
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