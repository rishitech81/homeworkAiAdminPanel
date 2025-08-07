// pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/Breadcrumb";
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { ApexChart } from "../../../components/charts/ProfitCharts";
import { DashboardApi } from "../../../api/dashboard/DashboardApi";
import { showToast } from "../../../components/toast/Toast";
import { CircularProgress } from "@mui/material";
import FilterDropdown from "../../../components/dropdowns/FilterDropdown";
import { UsersChart } from "../../../components/charts/UsersChart";
const Dashboard = () => {
  const [isLoadingCards, setIsLoadingCards] = useState(false)
  const [isLoadingUserChart, setIsLoadingUserChart] = useState(false)
  const [cardData, setCardData] = useState({})
  const [userChartData, setUserChartData] = useState([])
  const [usersFilterType, setUsersFilterType] = useState('daily')
  const getCardData = async () => {
    setIsLoadingCards(true)
    try {
      const response = await DashboardApi.getUsersCount()
      if (response?.status === 200 && response?.data?.status) {
        setIsLoadingCards(false)
        setCardData(response?.data?.count)
      }
      else {
        setIsLoadingCards(false)
        showToast('error', response?.data?.message)
      }
    }
    catch (error) {
      setIsLoadingCards(false)
      showToast('error', error?.data?.message)
    }
  }
  const getUserChartData = async () => {
    setIsLoadingUserChart(true)
    try {
      const response = await DashboardApi.getFilteredUsers({type:usersFilterType})
      if (response?.status === 200 && response?.data?.status) {
        setIsLoadingUserChart(false)
        setUserChartData(response?.data?.count)
      }
      else {
        setIsLoadingUserChart(false)
        setUserChartData([])
        showToast('error', response?.data?.message)
      }
    }
    catch (error) {
      setIsLoadingUserChart(false)
      showToast('error', error?.data?.message)
    }
  }
  useEffect(() => { getCardData() }, [])
   useEffect(() => { getUserChartData()}, [usersFilterType])

  const handleUpdateUserFilter = (type) => {
    setUsersFilterType(type)
  }
  return (

    <div className="">
      <div className="flex ">
        <div className="sm:flex-auto">
          <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
          {/* <p className="mt-2 text-sm text-gray-700">A list of all the users in your account including their name, subscription, prompts and joining date.</p> */}
        </div>
      </div>
      {isLoadingCards ? <div className="w-full py-12 mb-6 bg-white rounded-md flex justify-center items-center"><CircularProgress size={24} color="primary" /></div>
        : <div className="w-full">
          <dl className="my-4 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col bg-white p-8">
              <dt className="text-sm/6 font-semibold text-gray-600">Total Users</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">{cardData?.countUsers ?? 0}</dd>
            </div>
            <div className="flex flex-col bg-white p-8">
              <dt className="text-sm/6 font-semibold text-gray-600">Subscribed Users</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">{cardData?.countSubscribedUsers ?? 0}</dd>
            </div>
            <div className="flex flex-col bg-white p-8">
              <dt className="text-sm/6 font-semibold text-gray-600">Total Prompts</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">{cardData?.countPrompts ?? 0}</dd>
            </div>
          </dl>
        </div>}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-sm py-4">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-lg text-black font-semibold ">Statistics</h2>
            <FilterDropdown onChange={handleUpdateUserFilter} value={usersFilterType}/>
          </div>
          {/* <ApexChart /> */}
          <UsersChart filterType={usersFilterType} data={userChartData??[]}/>
        </div>
        <div className="bg-white rounded-lg h-auto flex flex-col gap-2 w-full shadow-sm">
          <h2 className="text-lg font-semibold text-black px-4 pt-4">Profit this day</h2>
          <ApexChart />
        </div>
      </div>
    </div>

  );
};

const stats = [
  { id: 1, name: 'Views', value: '8,000+' },
  { id: 2, name: 'Subscribed users', value: '3%' },
  { id: 3, name: 'Retention rate', value: '99.9%' },
  { id: 4, name: 'Profits', value: '$70K' },
]

export default Dashboard;