import DashboardGraphBar from '../DashboardGraphBar/DashboardGraphBar';
import SideBar from '../SideBar/SideBar';
import ReactApexChart from 'react-apexcharts';
import React, { useState } from 'react';

const ApexChartBar = ({ chartData }) => {
  const colors = ['#FF4560', '#008FFB', '#00E396', '#775DD0', '#FEB019'];
  
  const options = {
    chart: {
      height: 300,
      type: 'bar',
      toolbar: {
        show: false, // Disable the toolbar
      },
    },
    
    colors: colors,
    plotOptions: {
      bar: {
        columnWidth: '20%',
        distributed: true,
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: {
      show: false
    },
    xaxis: {
      categories: chartData.categories,
      labels: {
        style: {
          colors: colors,
          fontSize: '12px'
        }
      }
    }
  };

  return (
    <div className='w-full min-w-0 overflow-hidden'>
      <ReactApexChart options={options} series={[{ data: chartData.values }]} type="bar" height={300} />
    </div>
  );
};


const ApexChartRadialBar = ({ value }) => {

    const getColor = (value) => {
        if (value < 40) {
          return '#FF4560'; // Red
        } else if (value < 55) {
          return '#FEB019'; // Orange
        } else {
          return '#00E396'; // Green
        }
      };

    const options = {
      chart: {
        height: 350,
        type: 'radialBar',
      },
      plotOptions: {
        radialBar: {
          hollow: {
            size: '70%',
          },
          track: {
            background: '#e7e7e7', // Optional: background for the radial bar
          },
          dataLabels: {
            show: false, // Disable data labels
          },
        },
      },
      colors: [getColor(value)],
      labels: [], // No labels in the center
    };
  
    return (
      <div className="flex relative justify-center items-center w-full">
        <div className=' absolute font-bold text-lg text-[#2C3E50]'>{value}%</div>
        <ReactApexChart options={options} series={[value]} type="radialBar" height={170} />
      </div>
    );
  };

export default function StationAlarm() {
  const [currentData, setCurrentData] = useState('pressure');
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);

  };
  const dataMap = {
    pressure: {
      bar: {
        categories: ['Station 1', 'Station 2', 'Station 3' , 'Station 4' , 'Station 5' , 'Station 6' , 'Station 7' ],
        values: [21, 22, 10 ,15 ,33 ,9 ,26]
      },
      radial: 52
    },
    kpi: {
      bar: {
        categories: ['Station 1', 'Station 2', 'Station 3', 'Station 4' , 'Station 5'],
        values: [30, 40, 20 ,36 , 9]
      },
      radial: 85
    },
    temperature: {
      bar: {
        categories: ['Station 1', 'Station 2', 'Station 3', 'Station 4' , 'Station 5' , 'Station 6' , 'Station 7' ,'Station 8' , 'Station 9' , 'Station 10'],
        values: [15, 25, 35,10,5,27,18,30,21,13]
      },
      radial: 20
    }
  };

  const handleButtonClick = (type) => {
    setCurrentData(type);
  };

  const alertsData = [
    {
      id: 1,
      name: "Pressure Alert - code",
      timestamp: "8/8/2024, 5:12:21 AM",
      intensity: "Pressure Alarm",
      alertLevel: "High"
    },
    {
      id: 2,
      name: "Temperature Alert - code",
      timestamp: "8/8/2024, 6:12:21 AM",
      intensity: "Temperature Alarm",
      alertLevel: "Medium"
    },
    {
      id: 3,
      name: "Humidity Alert - code",
      timestamp: "8/8/2024, 7:12:21 AM",
      intensity: "Humidity Alarm",
      alertLevel: "Low"
    },
  ];

  const tabClass = (active) => `rounded-full px-3 sm:px-4 py-1.5 font-semibold text-xs sm:text-sm uppercase transition ${active ? 'bg-[#FF7F5C] text-[#FFFFFF] shadow' : 'text-[#3D5161] hover:bg-[#FFFFFF]'}`;

  return (
    <>
      <SideBar />
      <div className='absolute inset-y-0 right-0 left-0 md:left-16 lg:left-20 overflow-y-auto bg-gradient-to-br from-[#FFF8F5] via-[#F9F5F3] to-[#F4DBD4] flex flex-col'>
        <DashboardGraphBar selectedPeriod={selectedPeriod} onPeriodChange={handlePeriodChange}  />
        <div className='flex flex-col sm:flex-row sm:justify-around items-stretch bg-[#FFFFFF] my-1 ap-1 w-full shadow-md'>
          <button className='text-base lg:text-2xl text-[#3D5161] flex items-center justify-between sm:justify-center gap-3 px-4 lg:pl-10 sm:flex-1 border-b-2 sm:border-b-0 sm:border-r-2 border-[#3D51614C] py-3 capitalize font-medium hover:bg-[#FFF8F5]'>
            <span className='flex items-center'>
              <i className="fa-solid fa-location-dot pr-3 text-[#FF7F5C]"></i>
              All Cities
            </span>
            <i className="fa-solid fa-angle-down lg:pl-10"></i>
          </button>
          <button className='text-base lg:text-2xl text-[#3D5161] flex items-center justify-between sm:justify-center gap-3 px-4 lg:pl-10 sm:flex-1 border-b-2 sm:border-b-0 sm:border-r-2 border-[#3D51614C] py-3 capitalize font-medium hover:bg-[#FFF8F5]'>
            <span className='flex items-center'>
              <i className="fa-solid fa-gas-pump pr-3 text-[#FF7F5C]"></i>
              All Stations
            </span>
            <i className="fa-solid fa-angle-down lg:pl-10"></i>
          </button>
          <button className='text-base lg:text-2xl text-[#3D5161] flex items-center justify-between sm:justify-center gap-3 px-4 lg:pl-10 sm:flex-1 py-3 capitalize font-medium hover:bg-[#FFF8F5]'>
            <span className='flex items-center'>
              <i className="fa-brands fa-atlassian pr-3 text-[#FF7F5C]"></i>
              All Classes
            </span>
            <i className="fa-solid fa-angle-down lg:pl-10"></i>
          </button>
        </div>
        <div className='flex justify-between items-center bg-[#FFFFFF] my-1 shadow-md'>
          <button className='text-lg sm:text-2xl text-[#3D5161] font-semibold flex items-center justify-center flex-1 border-b-4 border-[#FF7F5C] p-3 uppercase'>
            Alarms
          </button>
          <button className='text-lg sm:text-2xl text-[#3D5161] font-medium flex items-center justify-center flex-1 p-3 uppercase hover:bg-[#FFF8F5]'>
            Warnings
          </button>
        </div>
        <div className='p-3 sm:p-4 mx-auto w-full max-w-[1600px] flex justify-center items-start flex-nowrap rounded-md'>
          <div className='flex flex-col xl:flex-row items-stretch xl:items-start justify-between w-full gap-5 xl:gap-7'>
            <div className='flex flex-col justify-center items-stretch gap-y-6 w-full xl:w-[70%] min-w-0'>
              <div className='flex flex-col p-3 sm:p-5 w-full bg-[#FFFFFF] rounded-2xl shadow-md gap-y-3 min-w-0'>
                <div className='flex flex-wrap items-center justify-between gap-3 w-full border-b-2 border-[#F4DBD4] pb-3'>
                  <p className='text-[#2C3E50] font-semibold text-xs sm:text-sm tracking-wide uppercase w-full sm:w-auto'>Station Details</p>
                  <div className='flex gap-1 rounded-full bg-[#F4DBD4] p-1'>
                    <button 
                      className={tabClass(currentData === 'pressure')}
                      onClick={() => handleButtonClick('pressure')}
                    >
                      Pressure
                    </button>
                    <button 
                      className={tabClass(currentData === 'kpi')}
                      onClick={() => handleButtonClick('kpi')}
                    >
                      KPI
                    </button>
                    <button 
                      className={tabClass(currentData === 'temperature')}
                      onClick={() => handleButtonClick('temperature')}
                    >
                      Temperature
                    </button>
                  </div>
                  <i className="fa-solid fa-ellipsis text-[#B2BEC3] p-2"></i>
                </div>
                <div className='flex flex-wrap sm:flex-nowrap justify-around items-center bg-[#FFFFFF] my-1 h-auto p-1 w-full gap-4'>
                  <div className='flex flex-col justify-center items-center text-[#3D5161] font-bold w-full sm:w-1/3 text-center'>
                    <ApexChartRadialBar value={dataMap[currentData].radial} />
                    <p className='font-medium text-lg'>CT / RT</p>
                  </div>
                  <div className='flex flex-col justify-center items-center text-[#3D5161] font-bold gap-y-1 w-[45%] sm:w-1/3 text-center rounded-xl bg-[#FFF8F5] p-3'>
                    <p className='text-xl text-[#2C3E50]'>4322</p>
                    <p className='text-xs sm:text-sm'>Total Working Time</p>
                  </div>
                  <div className='flex flex-col justify-center items-center text-[#3D5161] font-bold gap-y-2 w-[45%] sm:w-1/3 text-center rounded-xl bg-[#FFF8F5] p-3'>
                    <p className='text-xl text-[#2C3E50]'>4322</p>
                    <p className='text-xs sm:text-sm'>Total Working Time</p>
                  </div>
                </div>
              </div>
              <div className='flex flex-col p-3 sm:p-5 w-full bg-[#FFFFFF] rounded-2xl shadow-md gap-y-3 min-w-0'>
                <div className='flex items-center justify-between w-full border-b-2 border-[#F4DBD4] pb-3'>
                  <p className='text-[#2C3E50] font-bold text-xs tracking-wide uppercase'>Alarm Classification</p>
                </div>
                <ApexChartBar chartData={dataMap[currentData].bar} />
              </div>
            </div>
            <div className='flex flex-col justify-start items-center text-[#3D5161] w-full xl:w-[30%] bg-[#FFFFFF] rounded-2xl shadow-md p-3 sm:p-4'>
              <div className='flex justify-start items-center gap-x-2 border-[#F4DBD4] border-b-2 w-full '>
                <div className='flex justify-start items-center px-2 py-4'>
                  <span className='p-1 mr-2 rounded-full bg-[#C44536]'></span>
                  <td scope="row" className="font-semibold text-[#2C3E50]">
                    Alerts
                  </td>
                </div>
                <p className='text-xs text-[#3D516199]'>Total {alertsData.length}</p>
              </div>
              <div className='flex flex-col justify-start items-center gap-1.5 w-full text-[#3D5161] overflow-auto max-h-72 xl:max-h-60 scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200'>
                {alertsData.map(alert => (
                  <div key={alert.id} className='flex justify-between items-center gap-3 w-full border-[#F4DBD4] border-b-2 px-2 py-2 hover:bg-[#FFF8F5]'>
                    <div className='flex flex-col items-start min-w-0'>
                      <p className='text-sm font-medium'>{alert.name}</p>
                      <p className='text-xs'>{alert.timestamp}</p>
                    </div>
                    <div className='flex flex-col items-end text-right'>
                      <p className='text-sm'>{alert.intensity}</p>
                      <p className='text-xs'>Alert Intensity</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}