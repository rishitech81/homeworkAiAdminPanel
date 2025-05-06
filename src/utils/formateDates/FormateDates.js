
import { format, parseISO } from 'date-fns';
  // Format date with AM/PM
  export const formatDateWithMeridiem = (dateString) => {
    if (!dateString) return 'N/A';
    const date = parseISO(dateString);
    return format(date, 'MMM dd, yyyy hh:mm a');
  };

  // Format expiry date
  export const formatExpiryDate = (dateString, status) => {
    if (!dateString) return 'N/A';
    const date = parseISO(dateString);
    return status === 'expired' 
      ? `Expired on ${format(date, 'MMM dd, yyyy')}` 
      : format(date, 'MMM dd, yyyy hh:mm a');
  };




export const formatDateForAPI = (date) => {
  if (!date) return '';
  
  try {
    return format(date, 'dd-MM-yyyy');
  } catch (error) {
    console.error('Error formatting date for API:', error);
    return '';
  }
};

export const formatDateExcelExport=(date)=>{
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // Convert 0 to 12
  
  return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
}