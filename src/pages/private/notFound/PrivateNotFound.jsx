import React from 'react';
import { Link } from 'react-router-dom';
import { SentimentVeryDissatisfied, Home, ArrowBack } from '@mui/icons-material';

const PrivateNotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="flex justify-center">
          <SentimentVeryDissatisfied 
            className="text-gray-400" 
            style={{ fontSize: '5rem' }} 
          />
        </div>
        
        <div>
          <h1 className="mt-6 text-5xl font-extrabold text-gray-900">
            404
          </h1>
          <h2 className="mt-2 text-2xl font-medium text-gray-700">
            Page Not Found
          </h2>
          <p className="mt-4 text-gray-500">
            Sorry, we couldn't find the page you're looking for.
          </p>
        </div>

        <div className="mt-8 flex justify-center space-x-4">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Home className="mr-2" fontSize="small" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <ArrowBack className="mr-2" fontSize="small" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivateNotFound;