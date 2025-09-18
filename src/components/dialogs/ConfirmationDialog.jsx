import React from "react";
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import { CircularProgress } from "@mui/material";
const ConfirmationDialog = ({
    title,
    description,
    onNo,
    onYes,
    isOpen,
    type="delete",
    loading=false
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50  flex items-center justify-center z-[51] px-4">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs mx-4 flex flex-col items-center justify-center">
                <HelpOutlineRoundedIcon sx={{fontSize:60,color:"#FFA55D"}}/>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
                <p className="text-sm text-gray-600 mb-6">{description}</p>

                <div className="w-full grid grid-cols-2  gap-3">
                    <button
                        onClick={onNo}
                        className="px-4 py-1 cursor-pointer text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                    >
                        No
                    </button>
                    <button
                        onClick={onYes}
                        className={`px-4 py-1 flex items-center justify-center gap-2 cursor-pointer text-sm rounded-md ${type==="update"?"bg-amber-500 hover:bg-amber-700":"bg-red-600 hover:bg-red-700"} text-white  transition`}
                    >
                        {loading&&<CircularProgress size={20} color="white"/>}
                        Yes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationDialog;