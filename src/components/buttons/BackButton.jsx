import { useNavigate, useLocation } from "react-router-dom";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { Button } from "@mui/material";

export const CommonBackButton = ({ fallbackPath = "/" }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    // Check if we have navigation state from the detail page
    if (location.state?.from) {
      navigate(location.state.from);
    }
    // Fallback to browser history if available
    else if (window.history.length > 1) {
      navigate(-1);
    }
    // Final fallback to specified path
    else {
      navigate(fallbackPath);
    }
  };

  return (
    <Button
      variant="contained"
      color="warning"
      onClick={handleBack}
      sx={{marginBottom:2}}
      // className="cursor-pointer bg-blue-500 hover:bg-blue-700 flex items-center gap-0 text-sm text-white py-1 px-2 pr-4 rounded"
    >
      <ChevronLeftIcon fontSize="small" />
      <span className="text-sm text-white">Back</span>
    </Button>
  );
};