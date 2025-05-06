// pages/Dashboard.jsx
import React from "react";
import Breadcrumb from "../../../components/breadcrumb/Breadcrumb";
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { ApexChart } from "../../../components/charts/ProfitCharts";
const Dashboard = () => {
  return (

    <div className="">
      <div className="flex ">
        <div className="sm:flex-auto">
          <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
          {/* <p className="mt-2 text-sm text-gray-700">A list of all the users in your account including their name, subscription, prompts and joining date.</p> */}
        </div>
      </div>
      <div className="w-full">
        <dl className="my-4 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col bg-white p-8">
              <dt className="text-sm/6 font-semibold text-gray-600">{stat.name}</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="w-full grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-sm py-4">
          <h2 className="text-lg text-black font-semibold px-4">Statistics</h2>
          <ApexChart />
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