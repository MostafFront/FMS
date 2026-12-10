import React, { useEffect, useRef, useState } from "react";
import ApexCharts from "apexcharts";
import { useNavigate } from 'react-router-dom';
import DashBoardGraphSectionGraph from '../DashBoardGraphSectionGraph/DashBoardGraphSectionGraph';
import DashBoardGraphSectionList from '../DashBoardGraphSectionList/DashBoardGraphSectionList';
import DashboardGraphBar from '../DashboardGraphBar/DashboardGraphBar';
import SideBar from '../SideBar/SideBar';

const radarSeries = {
    today: [
        { name: 'Series 1', data: [80, 50, 30, 40, 100, 20] },
        { name: 'Series 2', data: [20, 30, 40, 80, 20, 80] },
        { name: 'Series 3', data: [44, 76, 78, 13, 43, 10] },
    ],
    yesterday: [
        { name: 'Series 1', data: [60, 70, 20, 30, 90, 10] },
        { name: 'Series 2', data: [30, 20, 50, 60, 40, 30] },
        { name: 'Series 3', data: [40, 60, 80, 20, 30, 20] },
    ],
    'last week': [
        { name: 'Series 1', data: [70, 50, 60, 80, 90, 20] },
        { name: 'Series 2', data: [20, 40, 30, 70, 10, 90] },
        { name: 'Series 3', data: [50, 40, 60, 50, 70, 30] },
    ],
};

const RadarChart = ({ selectedPeriod }) => {
    const ref = useRef(null);

    useEffect(() => {
        const chart = new ApexCharts(ref.current, {
            series: radarSeries[selectedPeriod],
            chart: {
                height: 280,
                width: '100%',
                type: 'radar',
                dropShadow: { enabled: true, blur: 1, left: 1, top: 1 },
                toolbar: { show: false },
            },
            colors: ['#FF7F5C', '#2C3E50', '#00CBC0'],
            stroke: { width: 2 },
            fill: { opacity: 0.1 },
            markers: { size: 0 },
            yaxis: { stepSize: 20 },
            xaxis: { categories: ['Category 1', 'Category 2', 'Category 3', 'Category 4', 'Category 5', 'Category 6'] },
            legend: { show: false },
            tooltip: { enabled: false },
        });
        chart.render();
        return () => chart.destroy();
    }, [selectedPeriod]);

    return <div ref={ref} className="w-full max-w-md"></div>;
};

const Kpi = ({ value, unit, label, trend, up, light }) => (
    <div className={`flex flex-col rounded-2xl p-3 shadow-md sm:p-4 ${light ? 'bg-[#F4DBD4]' : 'bg-white'}`}>
        <div className='flex flex-wrap items-baseline gap-x-2 text-[#2C3E50]'>
            <p className='text-lg font-bold sm:text-xl'>{value}</p>
            {unit && <p className='text-sm'>{unit}</p>}
        </div>
        <p className='text-xs font-medium text-[#3D5161] sm:text-sm'>{label}</p>
        <div className={`mt-1 flex items-center gap-1 text-sm ${up ? 'text-[#00CBC0]' : 'text-[#FF7F5C]'}`}>
            <i className={`fa-solid ${up ? 'fa-circle-arrow-up' : 'fa-circle-arrow-down'} text-sm`}></i>
            <p>{trend}</p>
        </div>
    </div>
);

const m3 = <>m<sup>3</sup></>;

export default function DashboardGraph() {
    const [activeSection, setActiveSection] = useState('graph');
    const [selectedPeriod, setSelectedPeriod] = useState('today');
    const navigate = useNavigate();

    const handleStationClick = (station) => {
        navigate('/FinanceOperation', { state: { station } });
    };

    const stations = [
        { name: "Station A", volume: 62721, progress: 45 },
        { name: "Station B", volume: 50000, progress: 60 },
        { name: "Station C", volume: 80000, progress: 75 },
    ];

    const dataByPeriod = {
        today: { totalValue: 71235, totalSales: 20000, avgSales: 20000, transactionCount: 1234 },
        yesterday: { totalValue: 65000, totalSales: 18000, avgSales: 19000, transactionCount: 1100 },
        'last week': { totalValue: 80000, totalSales: 25000, avgSales: 21000, transactionCount: 1300 },
    };

    const graphDataByPeriod = {
        today: [10, 20, 30, 40],
        yesterday: [20, 10, 30, 50],
        'last week': [30, 40, 20, 10],
    };

    const { totalValue, totalSales, avgSales, transactionCount } = dataByPeriod[selectedPeriod];
    const graphData = graphDataByPeriod[selectedPeriod];

    return (
        <>
            <SideBar />
            <div className='absolute inset-y-0 right-0 left-0 overflow-y-auto bg-gradient-to-br from-[#FFF8F5] via-[#F9F5F3] to-[#F4DBD4] md:left-16 lg:left-20'>
                <DashboardGraphBar selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />

                <div className='mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-3 sm:p-6 lg:p-8 xl:flex-row'>

                    {/* Main column */}
                    <div className='flex min-w-0 flex-1 flex-col gap-5 xl:w-[70%]'>
                        <div className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
                            <Kpi light value={totalValue} unit='EGP' label='Total Value' trend='2%' />
                            <Kpi value={totalSales} unit={m3} label='Total Sales' trend={<>50{m3}</>} up />
                            <Kpi value={avgSales} unit={m3} label='Avg Sales' trend='2%' />
                            <Kpi value={transactionCount} label='Total Transaction Count' trend={<>50{m3}</>} up />
                        </div>

                        <div className='flex self-center rounded-full bg-white p-1 shadow-md sm:self-end'>
                            {[['graph', 'fa-chart-simple', 'Graph'], ['list', 'fa-bars', 'List']].map(([key, icon, label]) => (
                                <button
                                    key={key}
                                    type='button'
                                    aria-pressed={activeSection === key}
                                    onClick={() => setActiveSection(key)}
                                    className={`rounded-full px-5 py-2 text-sm font-medium uppercase transition ${activeSection === key ? 'bg-[#FF7F5C] text-white shadow' : 'text-[#3D5161]'}`}
                                >
                                    <i className={`fa-solid ${icon} mr-1`}></i> {label}
                                </button>
                            ))}
                        </div>

                        <div className='min-w-0 overflow-x-auto rounded-2xl'>
                            {activeSection === 'graph' && <DashBoardGraphSectionGraph data={graphData} />}
                            {activeSection === 'list' && <DashBoardGraphSectionList />}
                        </div>
                    </div>

                    {/* Side column */}
                    <aside className='flex w-full flex-col items-center gap-4 rounded-2xl bg-white p-4 text-[#3D5161] shadow-md sm:p-6 xl:w-[30%] xl:self-start'>
                        <p className='text-xl font-semibold text-[#2C3E50] sm:text-2xl'>Hourly Sales</p>
                        <RadarChart selectedPeriod={selectedPeriod} />

                        <p className='text-lg font-semibold text-[#2C3E50] sm:text-xl'>Sales by Station</p>
                        <div className='flex max-h-64 w-full flex-col gap-3 overflow-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200'>
                            {stations.map((station) => (
                                <button
                                    key={station.name}
                                    type='button'
                                    onClick={() => handleStationClick(station)}
                                    className='w-full rounded-xl bg-[#FFF8F5] p-3 text-left transition hover:bg-[#FDEBE5]'
                                >
                                    <div className='flex items-center gap-3'>
                                        <i className='fa-solid fa-car-tunnel text-2xl text-[#FF7F5C]'></i>
                                        <p className='flex-1 text-sm font-medium'>{station.name}</p>
                                        <p className='text-base font-semibold'>{station.volume}{m3}</p>
                                    </div>
                                    <div className='mt-2 h-1.5 w-full rounded-full bg-[#F4DBD4]'>
                                        <div className='h-1.5 rounded-full bg-[#FF7F5C]' style={{ width: `${station.progress}%` }} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}