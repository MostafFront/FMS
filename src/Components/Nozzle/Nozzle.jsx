import React, { useState } from 'react';
import NavBar from '../NavBar/NavBar';
import SideBar from '../SideBar/SideBar';
import { Link, useNavigate } from 'react-router-dom';

// Custom dropdown, kept in this file
function Dropdown({ label, icon, value, onChange, options }) {
    const [open, setOpen] = useState(false);
    const selected = options.find(([v]) => v === value) || options[0];

    return (
        <div className="relative w-full sm:w-56" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
            <span className="mb-1 block text-xs font-medium text-[#3D5161]">{label}</span>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-label={`${label}: ${selected[1]}`}
                className={`flex w-full items-center gap-3 rounded-xl border bg-[#FFF8F5] px-4 py-3 text-sm font-medium text-[#3D5161] shadow-sm transition hover:border-[#FF7F5C] focus-visible:ring-4 focus-visible:ring-[#FF7F5C]/40 ${open ? 'border-[#FF7F5C]' : 'border-[#F4DBD4]'}`}
            >
                <i className={`fa-solid ${icon} text-[#FF7F5C]`}></i>
                <span className="flex-1 text-left">{selected[1]}</span>
                <i className={`fa-solid fa-chevron-down text-xs transition-transform ${open ? 'rotate-180' : ''}`}></i>
            </button>

            {open && (
                <>
                    {/* Click outside to close */}
                    <div className="fixed inset-0 z-20" onClick={() => setOpen(false)}></div>
                    <ul className="absolute left-0 z-30 mt-2 w-full rounded-xl border border-[#F4DBD4] bg-white p-1 shadow-xl">
                        {options.map(([v, text]) => (
                            <li key={v}>
                                <button
                                    type="button"
                                    onClick={() => { onChange(v); setOpen(false); }}
                                    aria-pressed={v === value}
                                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${v === value ? 'bg-[#FF7F5C] font-semibold text-white' : 'text-[#3D5161] hover:bg-[#F4DBD4]'}`}
                                >
                                    {text}
                                    {v === value && <i className="fa-solid fa-check"></i>}
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}

export default function Nozzle({ data, setData }) {
    const [filter, setFilter] = useState("all");
    const [dispenserFilter, setDispenserFilter] = useState("all");
    const navigate = useNavigate();

    const handleDelete = (index) => {
        setData(data.filter((_, i) => i !== index));
    };

    const handleEdit = (index) => {
        navigate('/NewNozzle', { state: { station: data[index], index } });
    };

    // Keep each item's index in the original array, so edit/delete stay correct when filtered
    const filteredData = data
        .map((item, index) => ({ item, index }))
        .filter(({ item }) =>
            (filter === "all" || item.station === filter) &&
            (dispenserFilter === "all" || item.dispenser === dispenserFilter)
        );

    const renderActions = (item, index) => (
        <div className="flex shrink-0 justify-end gap-2 md:gap-4">
            <button type="button" onClick={() => handleEdit(index)} aria-label={`Edit ${item.name}`}>
                <i className="fa-regular fa-pen-to-square text-sm p-3 md:p-2 text-[#2C3E50] bg-[#3D516133] rounded-md"></i>
            </button>
            <button type="button" onClick={() => handleDelete(index)} aria-label={`Delete ${item.name}`}>
                <i className="fa-regular fa-trash-can text-sm p-3 md:p-2 text-[#FF7F5C] bg-[#FF7F5C33] rounded-md"></i>
            </button>
        </div>
    );

    const dot = <span className="shrink-0 p-1 mr-2 rounded-full bg-[#FF7F5C]"></span>;

    return (
        <>
            <NavBar />
            <SideBar />
            <div className="absolute inset-0 overflow-auto bg-gradient-to-br from-[#FFF8F5] via-[#F9F5F3] to-[#F4DBD4] pl-3 pr-3 pt-20 pb-6 sm:pl-6 sm:pr-6 md:pl-[88px] sm:pt-24 lg:pl-28 lg:pr-8 lg:pt-28 2xl:pt-32">
                <div className="mx-auto flex w-full max-w-7xl flex-col 2xl:max-w-screen-2xl">

                    {/* Filter */}
                    <div className="mb-4 flex w-full flex-col gap-4 rounded-2xl border-t-4 border-[#FF7F5C] bg-white p-4 shadow-lg sm:mb-6 sm:flex-row sm:flex-wrap sm:items-end">
                        <h2 className="mr-auto self-start text-base font-semibold text-[#2C3E50] sm:self-center">
                            <i className="fa-solid fa-filter mr-2 text-[#FF7F5C]"></i>Filters
                        </h2>
                        <Dropdown
                            label="Station"
                            icon="fa-car-tunnel"
                            value={filter}
                            onChange={setFilter}
                            options={[
                                ['all', 'All stations'],
                                ['US', 'United States'],
                                ['CA', 'Canada'],
                                ['FR', 'France'],
                                ['DE', 'Germany'],
                            ]}
                        />
                        <Dropdown
                            label="Dispenser"
                            icon="fa-gas-pump"
                            value={dispenserFilter}
                            onChange={setDispenserFilter}
                            options={[
                                ['all', 'All dispensers'],
                                ['D1', 'Dispenser 1'],
                                ['D2', 'Dispenser 2'],
                                ['D3', 'Dispenser 3'],
                            ]}
                        />
                        <button
                            type="button"
                            onClick={() => { setFilter("all"); setDispenserFilter("all"); }}
                            disabled={!(filter !== "all" || dispenserFilter !== "all")}
                            className="rounded-xl px-4 py-3 text-sm font-medium text-[#2C3E50] bg-[#F4DBD4] transition hover:bg-[#FF7F5C] disabled:opacity-40 disabled:hover:bg-[#F4DBD4]"
                        >
                            <i className="fa-solid fa-rotate-left mr-2"></i>Reset
                        </button>
                    </div>

                    {filteredData.length === 0 ? (
                        <div className="rounded-lg bg-white px-6 py-4 text-center text-sm text-gray-500 shadow-md">
                            There is no info
                        </div>
                    ) : (
                        <>
                            {/* Phones: cards */}
                            <ul className="space-y-3 md:hidden">
                                {filteredData.map(({ item, index }) => (
                                    <li key={index} className="flex items-center justify-between gap-3 rounded-xl border-l-4 border-[#FF7F5C] bg-white p-4 text-sm text-[#3D5161] shadow-md">
                                        <div className="min-w-0">
                                            <div className="flex items-center">
                                                {dot}
                                                <span className="font-medium break-words min-w-0">{item.name}</span>
                                            </div>
                                            <p className="mt-1 break-words">Channel ID: {item.id}</p>
                                            <p className="break-words">Station: {item.station}</p>
                                            <p className="break-words">Dispenser: {item.dispenser}</p>
                                        </div>
                                        {renderActions(item, index)}
                                    </li>
                                ))}
                            </ul>

                            {/* Tablets and up: table */}
                            <div className="hidden md:block max-h-[60vh] overflow-auto rounded-xl shadow-lg scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200">
                                <table className="w-full bg-white text-left text-sm">
                                    <thead className="sticky top-0 bg-[#2C3E50] text-xs text-white">
                                        <tr>
                                            <th className="px-4 py-3 lg:px-6">Nozzle Name</th>
                                            <th className="px-4 py-3 lg:px-6">Channel ID</th>
                                            <th className="px-4 py-3 lg:px-6">Station</th>
                                            <th className="px-4 py-3 lg:px-6">Dispenser</th>
                                            <th className="px-4 py-3 lg:px-6"><span className="sr-only">Actions</span></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredData.map(({ item, index }) => (
                                            <tr key={index} className="border-b border-[#F4DBD4] text-[#3D5161] even:bg-[#FFF8F5] hover:bg-[#FDEBE5] transition-colors">
                                                <td className="px-4 py-4 lg:px-6">
                                                    <div className="flex items-center">
                                                        {dot}
                                                        <span className="font-medium">{item.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 lg:px-6">{item.id}</td>
                                                <td className="px-4 py-4 lg:px-6">{item.station}</td>
                                                <td className="px-4 py-4 lg:px-6">{item.dispenser}</td>
                                                <td className="px-4 py-4 lg:px-6">{renderActions(item, index)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {/* Add New */}
                    <div className="mt-4 flex w-full justify-end sm:mt-6">
                        <Link
                            to="/NewNozzle"
                            className="w-full sm:w-auto text-center drop-shadow-xl text-white bg-[#FF7F5C] hover:bg-[#f56b44] focus:ring-4 focus:ring-[#FF7F5C] font-medium rounded-lg text-sm px-5 py-3 sm:py-2.5 focus:outline-none"
                        >
                            <i className="fa-solid fa-plus mr-2"></i>
                            ADD NEW
                        </Link>
                    </div>

                </div>
            </div>
        </>
    );
}


