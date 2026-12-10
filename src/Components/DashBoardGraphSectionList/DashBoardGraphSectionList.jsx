import React from 'react'

export default function DashBoardGraphSectionList() {

    const data = [
        {
          stationName: "Station Name Dummy",
          totalSales: 62721,
          totalValues: 550,
          compressionState: "Compression",
          totalTransactionCount: 5161,
          maxTransactionPerHour: 20,
          maxTransactionDateTime: "8-1-2021 | 10:16 PM",
        },{
            stationName: "Station Name Dummy",
            totalSales: 62721,
            totalValues: 550,
            compressionState: "Compression",
            totalTransactionCount: 5161,
            maxTransactionPerHour: 20,
            maxTransactionDateTime: "8-1-2021 | 10:16 PM",
          },{
            stationName: "Station Name Dummy",
            totalSales: 62721,
            totalValues: 550,
            compressionState: "Compression",
            totalTransactionCount: 5161,
            maxTransactionPerHour: 20,
            maxTransactionDateTime: "8-1-2021 | 10:16 PM",
          },
    ];


  return (
    <>
      <div className='flex flex-col p-2 sm:p-3 w-full gap-y-4 sm:gap-y-5 overflow-auto max-h-[32rem] lg:max-h-96 scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200'>
        {data.map((station, index) => (
            <div key={index} className='flex justify-center items-center bg-[#FFFFFF] p-3 sm:p-4 rounded-2xl border-l-4 border-[#FF7F5C] shadow-md flex-col gap-y-4 sm:gap-y-5'>
            <div className='flex justify-between items-center gap-3 w-full border-b-2 border-[#F4DBD4] pb-3'>
                <div className='flex justify-start items-center gap-2 min-w-0'>
                <span className='p-1 mr-1 rounded-full bg-[#FF7F5C]'></span>
                <i className="fa-solid fa-car-tunnel text-3xl sm:text-4xl text-[#FF7F5C]"></i>
                <p className='font-bold text-base sm:text-lg text-[#2C3E50] truncate'>{station.stationName}</p>
                </div>
                <i className="fa-solid fa-ellipsis text-[#3D5161] shrink-0 p-2"></i>
            </div>
            <div className='flex flex-col md:flex-row md:justify-between items-stretch w-full gap-y-3 md:gap-x-6'>
                <div className='flex flex-col items-start gap-y-3 w-full md:flex-1 rounded-xl bg-[#FFF8F5] p-3'>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>total sales</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.totalSales} <span className='ml-2'>m <sup>3</sup></span></p>
                </div>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>total values</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.totalValues} <span className='ml-2 uppercase'>egp</span></p>
                </div>
                </div>
                <div className='flex flex-col items-start gap-y-3 w-full md:flex-1 rounded-xl bg-[#FFF8F5] p-3'>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>Compression State</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.compressionState}</p>
                </div>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>Total Transaction Count</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.totalTransactionCount}</p>
                </div>
                </div>
                <div className='flex flex-col items-start gap-y-3 w-full md:flex-1 rounded-xl bg-[#FFF8F5] p-3'>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>Max Transaction / hour</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.maxTransactionPerHour}</p>
                </div>
                <div className='flex justify-between items-center gap-3 w-full'>
                    <p className='font-medium text-xs capitalize text-[#3D5161]'>Max Transaction Date-Time</p>
                    <p className='font-semibold text-xs text-[#2C3E50] text-right'>{station.maxTransactionDateTime}</p>
                </div>
                </div>
            </div>
            </div>
        ))}         
      </div>
    </>
  )
}