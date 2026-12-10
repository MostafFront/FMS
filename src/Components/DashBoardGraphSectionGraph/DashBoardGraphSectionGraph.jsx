import React, { useState } from "react";
import Chart from "react-apexcharts";

export default function DashBoardGraphSectionGraph() {
  const [chartData, setChartData] = useState({
    sales: [30, 40, 45, 50, 49, 60, 70, 91],
    transaction: [20, 30, 40, 45, 60, 70, 80, 100],
    value: [10, 15, 20, 25, 30, 40, 50, 60],
    compression: [5, 10, 15, 20, 25, 30, 35, 40],
  });

  const [selectedCategory, setSelectedCategory] = useState("sales");

  const options = {
    chart: {
      id: "basic-bar",
      toolbar: {
        show: false, // Disable the toolbar
      },
    },
    xaxis: {
      categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998],
    },
  };

  const series = [
    {
      name: selectedCategory,
      data: chartData[selectedCategory],
    },
  ];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className='flex flex-col p-2 min-[400px]:p-3 sm:p-5 lg:p-6 w-full bg-[#FFFFFF] rounded-2xl shadow-md gap-3'>
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 w-full border-b-2 border-[#F4DBD4] pb-3'>
        <p className='text-[#2C3E50] font-semibold text-xs sm:text-sm tracking-wide uppercase'>stations activates overview</p>
        <div className='grid grid-cols-2 gap-1 w-full rounded-2xl bg-[#F4DBD4] p-1 sm:flex sm:w-auto sm:max-w-full sm:overflow-x-auto sm:rounded-full sm:self-start'>
          <button
            className={`whitespace-nowrap rounded-full px-3 sm:px-4 py-1.5 font-semibold text-xs sm:text-sm uppercase transition ${selectedCategory === 'sales' ? 'bg-[#FF7F5C] text-[#FFFFFF] shadow' : 'text-[#3D5161] hover:bg-[#FFFFFF]'}`}
            onClick={() => handleCategoryChange('sales')}
          >
            sales
          </button>
          <button
            className={`whitespace-nowrap rounded-full px-3 sm:px-4 py-1.5 font-semibold text-xs sm:text-sm uppercase transition ${selectedCategory === 'transaction' ? 'bg-[#FF7F5C] text-[#FFFFFF] shadow' : 'text-[#3D5161] hover:bg-[#FFFFFF]'}`}
            onClick={() => handleCategoryChange('transaction')}
          >
            transaction
          </button>
          <button
            className={`whitespace-nowrap rounded-full px-3 sm:px-4 py-1.5 font-semibold text-xs sm:text-sm uppercase transition ${selectedCategory === 'value' ? 'bg-[#FF7F5C] text-[#FFFFFF] shadow' : 'text-[#3D5161] hover:bg-[#FFFFFF]'}`}
            onClick={() => handleCategoryChange('value')}
          >
            value
          </button>
          <button
            className={`whitespace-nowrap rounded-full px-3 sm:px-4 py-1.5 font-semibold text-xs sm:text-sm uppercase transition ${selectedCategory === 'compression' ? 'bg-[#FF7F5C] text-[#FFFFFF] shadow' : 'text-[#3D5161] hover:bg-[#FFFFFF]'}`}
            onClick={() => handleCategoryChange('compression')}
          >
            compression
          </button>
        </div>
      </div>
      <div className="row w-full min-w-0 overflow-hidden">
        <div className="mixed-chart w-full min-w-0 [&_.apexcharts-canvas]:!max-w-full">
          <Chart options={options} series={series} type="bar" width="100%" height='200%' />
        </div>
      </div>
    </div>
  );
}