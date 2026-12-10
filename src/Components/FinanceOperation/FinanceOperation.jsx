import React, { useState } from 'react';
import SideBar from '../SideBar/SideBar';
import StationFinance from '../StationFinance/StationFinance';
import StationOperation from '../StationOperation/StationOperation';
import DashboardGraphBar from '../DashboardGraphBar/DashboardGraphBar';
import { Link } from 'react-router-dom';

export default function FinanceOperation() {
    const [activeTab, setActiveTab] = useState('Finance');
    const [selectedPeriod, setSelectedPeriod] = useState('today');

    const handleTabToggle = (tab) => {
        setActiveTab(tab);
    };

    const handlePeriodChange = (period) => {
        setSelectedPeriod(period);
    };

    return (
        <>
            <SideBar />
            <div className='absolute inset-y-0 right-0 left-0 md:left-16 lg:left-20 overflow-y-auto bg-gradient-to-br from-[#FFF8F5] via-[#F9F5F3] to-[#F4DBD4] flex flex-col'>
                <div className='flex justify-between items-center gap-3 bg-[#FFFFFF] mb-2 h-auto border-b-2 border-[#FF7F5C] shadow-md'>
                    <div className='flex items-center gap-3 min-w-0 text-[#3D5161] py-3 pl-16 pr-2 md:pl-5 sm:pr-5'>
                        <i className="fa-solid fa-car-tunnel text-2xl sm:text-3xl text-[#FF7F5C] shrink-0"></i>
                        <p className='font-semibold text-base sm:text-xl text-[#2C3E50] truncate'>Station Name Compressor</p>
                    </div>
                    <Link to={'/DashboardGraph'} className='shrink-0 rounded-l-xl text-base sm:text-xl bg-[#FF7F5C] hover:bg-[#f56b44] transition text-[#FFFFFF] flex items-center justify-center gap-2 sm:gap-5 py-3 px-4 sm:px-8 lg:px-10'>
                        Back
                        <i className="fa-solid fa-chevron-right"></i>
                    </Link>
                </div>
                <DashboardGraphBar selectedPeriod={selectedPeriod} onPeriodChange={handlePeriodChange} />
                <div className='flex justify-between items-center bg-[#FFFFFF] my-2 h-auto shadow-md'>
                    <button 
                        onClick={() => handleTabToggle('Finance')}
                        className={`text-lg sm:text-2xl flex items-center justify-center flex-1 p-3 transition ${activeTab === 'Finance' ? 'border-b-4 border-[#FF7F5C] font-semibold text-[#2C3E50]' : 'text-[#3D5161] hover:bg-[#FFF8F5]'}`}
                    >
                        Finance
                    </button>
                    <button 
                        onClick={() => handleTabToggle('Operation')}
                        className={`text-lg sm:text-2xl flex items-center justify-center flex-1 p-3 transition ${activeTab === 'Operation' ? 'border-b-4 border-[#FF7F5C] font-semibold text-[#2C3E50]' : 'text-[#3D5161] hover:bg-[#FFF8F5]'}`}
                    >
                        Operation
                    </button>
                </div>
                {activeTab === 'Finance' ? (
                    <StationFinance selectedPeriod={selectedPeriod} />
                ) : (
                    <StationOperation />
                )}
            </div>
        </>
    );
}