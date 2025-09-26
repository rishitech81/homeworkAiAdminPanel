import * as React from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import Logout from '@mui/icons-material/Logout';
import LockResetIcon from '@mui/icons-material/LockReset';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/auth/Auth';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import EditIcon from '@mui/icons-material/Edit';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { showToast } from '../../components/toast/Toast';
import { AuthApi } from '../../api/auth/AuthApi';
import { GetReplacedDocumentUrl } from '../../utils/urlReplace/ReplaceDocumentUrl';
import { useDispatch, useSelector } from 'react-redux';
import { authActions } from '../../redux/reducers/auth/authSlice';
import { authSelector } from '../../redux/selectors/auth/authSelector';

export default function AccountMenu({ isOpenConfirmation, isOpenChangePassword }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [contactNumber, setContactNumber] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [contactNumberError, setContactNumberError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [isAvatarLoading, setIsAvatarLoading] = React.useState(false);
  const open = Boolean(anchorEl);
  const { getAuthData } = useAuth();
  const fileInputRef = React.useRef(null);
  const dispatch = useDispatch();
  const authSelectorData = useSelector(authSelector);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleEditProfileClick = () => {
    const authData = getAuthData();
    setName(authData?.name || '');
    setContactNumber(authData?.contactNumber || '');
    setNameError('');
    setContactNumberError('');
    setIsEditProfileOpen(true);
    handleClose();
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (!value.trim()) {
      setNameError('Name is required');
    } else if (value.length > 50) {
      setNameError('Name must be less than 50 characters');
    } else {
      setNameError('');
    }
  };

  const handleContactNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
    setContactNumber(value);

    if (!value) {
      setContactNumberError('Contact number is required');
    } else if (value.length < 10) {
      setContactNumberError('Contact number must be at least 10 digits');
    } else if (value.length > 10) {
      setContactNumberError('Contact number must be 10 digits');
    } else {
      setContactNumberError('');
    }
  };

  const handleProfileSubmit = async () => {
    let hasError = false;

    if (!name.trim()) {
      setNameError('Name is required');
      hasError = true;
    }

    if (!contactNumber) {
      setContactNumberError('Contact number is required');
      hasError = true;
    } else if (contactNumber.length < 10) {
      setContactNumberError('Contact number must be 10 digits');
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      const response = await AuthApi.updateProfile({
        userName: name.trim(),
        contactNumber
      });
      console.log("response", response);
      if (response.status && response?.data?.status) {
        showToast('success', 'Profile updated successfully');
        setIsEditProfileOpen(false);
        dispatch(authActions.updateNameAndContact({
          contactNumber: response.data.data.contactNumber, // or whatever the response structure is
          name: response.data.data.name
        }));
        window.localStorage.setItem('contactNumber', response?.data?.data?.contactNumber);
        window.localStorage.setItem('name', response?.data?.data?.name);
      } else {

        showToast('error', response.message || 'Failed to update profile');
      }
    } catch (error) {
      console.log("error", error);
      showToast('error', error.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast('error', 'Please select a valid image (JPG, PNG, or WEBP)');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToast('error', 'Image size should be less than 5MB');
      return;
    }

    setIsAvatarLoading(true);
    try {
      const formData = new FormData();
      formData.append('profilePic', file);

      const response = await AuthApi.updateProfilePicture(formData);
      console.log("response", response);
      if (response.status && response?.data?.status) {
        showToast('success', response?.data?.message ?? 'Profile picture updated successfully');
        dispatch(authActions.updateProfilePic(response?.data?.data?.profilePic));
        console.log("authSelectorData2", authSelectorData);
        window.localStorage.setItem('profilePic', response?.data?.data?.profilePic);
      } else {
        showToast('error', response.messsage || 'Failed to update profile picture');
      }
    } catch (error) {
      console.log('error', error);
      showToast('error', error.response?.data?.message || 'Failed to update profile picture');
    } finally {
      setIsAvatarLoading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <React.Fragment>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleAvatarChange}
        accept=".jpg,.jpeg,.png,.webp"
        style={{ display: 'none' }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
          >
            <Avatar
            className='shadow-lg'
              sx={{
                width: 42,
                height: 42,
                textTransform: "uppercase",
                fontSize: '18px',
                backgroundColor: '#b0b0b0c6',
                objectFit:'cover'
              }}
              src={!isAvatarLoading&&getAuthData()?.profilePic && GetReplacedDocumentUrl(getAuthData()?.profilePic)}
            >
              {isAvatarLoading ?
                <CircularProgress
                  size={24}
                  sx={{ color: '#ffffff' }}
                /> : getAuthData()?.profilePic ? "" : getAuthData()?.name?.charAt(0)}
            </Avatar>
          </IconButton>
        </Tooltip>
      </Box>

      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              minWidth: 280,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem className='flex flex-col items-center justify-start cursor-default py-4'>
          <Box sx={{ position: 'relative', mb: 2 }}>
            <div className='h-18 w-18  border border-2 border-amber-500 bg-[#bdbdbd] flex justify-center items-center relative rounded-full' onClick={handleAvatarEditClick} title="Click to change profile picture">

              {isAvatarLoading ?
                <CircularProgress
                  size={24}
                  sx={{ color: '#ffffff' }}
                />
                : getAuthData()?.profilePic ? <img className='h-full w-full rounded-full' src={GetReplacedDocumentUrl(getAuthData()?.profilePic)} alt="img" /> : <span className='text-2xl font-sembold text-white'>{getAuthData()?.name?.charAt(0)}</span>}
              {!isAvatarLoading ? <button className='absolute -bottom-1 -right-1 h-7 w-7 bg-amber-500 p-1 rounded-full border border-2 border-amber-500 cursor-pointer hover:shadow-md flex items-center justify-center' title="Edit Profile Picture">
                <EditIcon sx={{ fontSize: 14, color: "#fff" }} />
              </button> : null}
            </div>

          </Box>

          <span className='font-semibold text-lg'>{getAuthData()?.name}</span>
          <span className='text-sm text-gray-500'>{getAuthData()?.contactNumber}</span>
          <div className='flex items-center gap-2 mt-1'>
            <span className='text-sm text-gray-600'>{getAuthData()?.email}</span>

          </div>
          <button className='mt-3 cursor-pointer text-sm text-amber-500 border border-2 rounded-md px-3 py-1 flex items-center gap-2 justify-center font-semibold flex items-center gap-1 hover:bg-amber-500/20' onClick={handleEditProfileClick}>
            <Tooltip title="Edit Profile">
              <EditNoteRoundedIcon fontSize="small" sx={{ color: '#fd9a00' }} />
            </Tooltip>
            <span className='text-amber-500'>Edit Profile</span>
          </button>
        </MenuItem>

        <Divider />

        <MenuItem onClick={() => { isOpenChangePassword(true); handleClose(); }}>
          <ListItemIcon>
            <LockResetIcon fontSize="small" />
          </ListItemIcon>
          Change Password
        </MenuItem>

        <MenuItem onClick={() => { isOpenConfirmation(true); handleClose(); }}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditProfileOpen} onClose={() => setIsEditProfileOpen(false)} maxWidth="xs">
        <DialogTitle>Update Profile</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label={<>Name <span className='text-red-500'> *</span></>}
            type="text"
            fullWidth
            variant="outlined"
            value={name}
            onChange={handleNameChange}
            error={!!nameError}
            helperText={nameError}
            disabled={isLoading}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label={<>Contact Number <span className='text-red-500'> *</span></>}
            type="tel"
            fullWidth
            variant="outlined"
            value={contactNumber}
            onChange={handleContactNumberChange}
            error={!!contactNumberError}
            helperText={contactNumberError}
            disabled={isLoading}
            inputProps={{
              maxLength: 10
            }}
          />
        </DialogContent>
        <DialogActions>
          <button className='flex items-center gap-2 rounded-md border border-2 border-gray-300 px-4 py-2 cursor-pointer' onClick={() => setIsEditProfileOpen(false)} disabled={isLoading}>
            Cancel
          </button>
          <button onClick={handleProfileSubmit} disabled={isLoading || !!nameError || !!contactNumberError} className='flex items-center gap-2 rounded-md border border-2 border-amber-500 px-4 py-2 cursor-pointer text-amber-500 hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-50'>
            {isLoading && <CircularProgress size={18} sx={{ color: "#fd9a00" }} />}
            Update Profile
          </button>

        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}