import React, { useState } from 'react';
import ViewListBar from '../ViewListBar/ViewListBar'
import SideBar from '../SideBar/SideBar'


function Dropdown({ label, icon, value, onChange, options }) {
    const [open, setOpen] = useState(false);
    const selected = options.find(([v]) => v === value) || options[0];

    return (
        <div
            className="relative w-full sm:w-56"
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        >
            <span className="mb-1 block text-xs font-medium text-[#3D5161]">
                {label}
            </span>

            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className={`flex w-full items-center gap-3 rounded-xl border bg-[#FFF8F5] px-4 py-3 text-sm font-medium text-[#3D5161] shadow-sm transition hover:border-[#FF7F5C] focus-visible:ring-4 focus-visible:ring-[#FF7F5C]/40 ${
                    open ? 'border-[#FF7F5C]' : 'border-[#F4DBD4]'
                }`}
            >
                <i className={`fa-solid ${icon} text-[#FF7F5C]`}></i>

                <span className="flex-1 text-left">{selected[1]}</span>

                <i className={`fa-solid fa-chevron-down text-xs transition-transform ${
                    open ? 'rotate-180' : ''
                }`}></i>
            </button>

            {open && (
                <>
                    <div
                        className="fixed inset-0 z-20"
                        onClick={() => setOpen(false)}
                    ></div>

                    <ul className="absolute left-0 z-30 mt-2 w-full rounded-xl border border-[#F4DBD4] bg-white p-1 shadow-xl">
                        {options.map(([v, text]) => (
                            <li key={v}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange(v);
                                        setOpen(false);
                                    }}
                                    aria-pressed={v === value}
                                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                                        v === value
                                            ? 'bg-[#FF7F5C] font-semibold text-white'
                                            : 'text-[#3D5161] hover:bg-[#F4DBD4]'
                                    }`}
                                >
                                    {text}

                                    {v === value && (
                                        <i className="fa-solid fa-check"></i>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}

const stationsData = [
    { name: "Station 1", compression: "Active", compressionState: "Normal", alarmCount: 120, warningCount: 1926, activeDispenser: "2/3" },
    { name: "Station 2", compression: "Inactive", compressionState: "Warning", alarmCount: 85, warningCount: 1500, activeDispenser: "1/3" },
    { name: "Station 3", compression: "Inactive", compressionState: "Warning", alarmCount: 13, warningCount: 1900, activeDispenser: "3/3" },
];

const selectClass = 'w-full cursor-pointer rounded-xl border border-[#F4DBD4] bg-[#FFF8F5] py-2.5 pl-3 pr-8 text-base sm:text-sm font-medium text-[#3D5161] hover:border-[#FF7F5C] focus:border-[#FF7F5C] focus:outline-none focus:ring-4 focus:ring-[#FF7F5C]/40';

const Metric = ({ badge, value, label }) => (
    <div className='flex items-center gap-3 rounded-xl bg-[#FFF8F5] p-3'>
        {badge}
        <div className='min-w-0 leading-tight'>
            <p className='text-lg font-bold text-[#2C3E50]'>{value}</p>
            <p className='text-xs text-[#3D5161]'>{label}</p>
        </div>
    </div>
);

const Dot = ({ outer, inner }) => (
    <span className={`flex shrink-0 rounded-full p-2 ${outer}`}>
        <span className={`rounded-full p-1.5 ${inner}`}></span>
    </span>
);

export default function ListView() {
    const [selectedClass, setSelectedClass] = useState('Classes');
    const [selectedLocation, setSelectedLocation] = useState('Location');
    const [sortBy, setSortBy] = useState(null);

    const filteredStations = stationsData
        .filter(s => selectedClass === 'Classes' || s.compression === selectedClass)
        .filter(s => selectedLocation === 'Location' || s.compressionState === selectedLocation)
        .sort((a, b) => {
            if (sortBy === 'alarm') return b.alarmCount - a.alarmCount;
            if (sortBy === 'warning') return b.warningCount - a.warningCount;
            if (sortBy === 'dispenser') return parseInt(b.activeDispenser, 10) - parseInt(a.activeDispenser, 10);
            return 0;
        });

    return (
        <>
            <SideBar />
            <div className='absolute inset-y-0 right-0 left-0 bg-gradient-to-br from-[#FFF8F5] via-[#F9F5F3] to-[#F4DBD4] md:left-16 lg:left-20'>
                <ViewListBar />
                <div className='absolute inset-x-0 bottom-0 top-20 overflow-y-auto p-3 sm:p-5'>
                    <div className='mx-auto flex w-full max-w-6xl flex-col gap-4'>

                        {/* Filter and sort */}
                        <div className='flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-md xl:flex-row xl:items-center xl:justify-between'>
                            {/* <div className='grid grid-cols-2 gap-2 sm:flex sm:items-center'>
                                <p className='col-span-2 text-sm font-semibold text-[#2C3E50]'>
                                    <i className='fa-solid fa-filter mr-2 text-[#FF7F5C]'></i>Filter:
                                </p>
                                <select aria-label='Class' value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className={`${selectClass} sm:w-44`}>
                                    <option>Classes</option>
                                    <option value='Active'>Active</option>
                                    <option value='Inactive'>Inactive</option>
                                </select>
                                <select aria-label='Location' value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className={`${selectClass} sm:w-44`}>
                                    <option>Location</option>
                                    <option value='Normal'>Normal</option>
                                    <option value='Warning'>Warning</option>
                                </select>
                            </div> */}
                             <Dropdown
        label="Class"
        icon="fa-car-tunnel"
        value={selectedClass}
        onChange={setSelectedClass}
        options={[
            ['Classes', 'All Classes'],
            ['Active', 'Active'],
            ['Inactive', 'Inactive'],
        ]}
    />

    {/* Location Filter */}
    <Dropdown
        label="Location"
        icon="fa-location-dot"
        value={selectedLocation}
        onChange={setSelectedLocation}
        options={[
            ['Location', 'All Locations'],
            ['Normal', 'Normal'],
            ['Warning', 'Warning'],
        ]}
    />
                    <div className='flex flex-wrap items-center gap-2'>
                                <p className='w-full text-sm font-semibold text-[#2C3E50] sm:w-auto'>
                                    <i className='fa-solid fa-arrow-down-wide-short mr-2 text-[#FF7F5C]'></i>Sort by:
                                </p>
                                {['alarm', 'warning', 'dispenser'].map((key) => (
                                    <button
                                        key={key}
                                        type='button'
                                        aria-pressed={sortBy === key}
                                        onClick={() => setSortBy(sortBy === key ? null : key)}
                                        className={`flex-1 rounded-full px-3 py-2 text-sm font-medium capitalize transition sm:flex-none sm:px-4 ${sortBy === key ? 'bg-[#FF7F5C] text-white shadow' : 'bg-[#F4DBD4] text-[#3D5161]'}`}
                                    >
                                        {key}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredStations.length === 0 && (
                            <p className='rounded-2xl bg-white p-6 text-center text-sm text-[#3D5161] shadow-md'>No stations match these filters.</p>
                        )}

                        {/* Station cards */}
                        {filteredStations.map((station) => (
                            <div key={station.name} className='grid grid-cols-2 items-center gap-3 rounded-2xl border-l-4 border-[#FF7F5C] bg-white p-4 shadow-md transition hover:shadow-xl lg:grid-cols-5'>
                                <div className='flex items-center gap-3'>
                                    <i className='fa-solid fa-car-tunnel text-3xl text-[#FF7F5C] sm:text-4xl'></i>
                                    <p className='font-semibold text-[#2C3E50]'>{station.name}</p>
                                </div>
                                <div className='justify-self-end text-right lg:justify-self-center lg:text-center'>
                                    <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${station.compression === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                                        {station.compression}
                                    </span>
                                    <p className='mt-1 text-xs font-medium text-[#3D5161]'>{station.compressionState}</p>
                                </div>
                                <Metric badge={<Dot outer='bg-[#f4988d]' inner='bg-[#C44536]' />} value={station.alarmCount} label='Alarm Count' />
                                <Metric badge={<Dot outer='bg-[#f7df99]' inner='bg-[#F7B801]' />} value={station.warningCount} label='Warning Count' />
                                <div className='col-span-2 lg:col-span-1'>
                                    <Metric badge={<i className='fa-solid fa-gas-pump text-2xl text-[#3D5161]'></i>} value={station.activeDispenser} label='Active Dispenser' />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}