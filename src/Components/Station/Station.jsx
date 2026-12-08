import React from 'react';
import NavBar from '../NavBar/NavBar';
import SideBar from '../SideBar/SideBar';
import { Link, useNavigate } from 'react-router-dom';

export default function Station({ data, setData }) {
    const navigate = useNavigate();

    const handleDelete = (index) => {
        setData(data.filter((_, i) => i !== index));
    };

    const handleEdit = (index) => {
        navigate('/NewStation', { state: { station: data[index], index } });
    };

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
            <div className="absolute inset-0 overflow-auto bg-[#F9F5F3] pl-3 pr-3 pt-20 pb-6 sm:pl-6 sm:pr-6 md:pl-[88px] sm:pt-24 lg:pl-28 lg:pr-8 lg:pt-28 2xl:pt-32">
                <div className="mx-auto flex w-full max-w-7xl flex-col 2xl:max-w-screen-2xl">

                    {data.length === 0 ? (
                        <div className="rounded-lg bg-white px-6 py-4 text-center text-sm text-gray-500 shadow-md">
                            There is no info
                        </div>
                    ) : (
                        <>
                            {/* Phones: cards */}
                            <ul className="space-y-3 md:hidden">
                                {data.map((item, index) => (
                                    <li key={index} className="flex items-center justify-between gap-3 rounded-lg bg-white p-4 text-sm text-[#707070] shadow-md">
                                        <div className="min-w-0">
                                            <div className="flex items-center">
                                                {dot}
                                                <span className="font-medium break-words min-w-0">{item.name}</span>
                                            </div>
                                            <p className="mt-1 break-words">Channel ID: {item.id}</p>
                                            <p className="break-words">Location: {item.location}</p>
                                            <p className="break-words">Description: {item.description}</p>
                                        </div>
                                        {renderActions(item, index)}
                                    </li>
                                ))}
                            </ul>

                            {/* Tablets and up: table */}
                            <div className="hidden md:block max-h-[60vh] overflow-auto rounded-lg shadow-md scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200">
                                <table className="w-full bg-white text-left text-sm">
                                    <thead className="sticky top-0 bg-white text-xs text-[#707070] border-b border-[#B2BEC3]">
                                        <tr>
                                            <th className="px-4 py-3 lg:px-6">Station Name</th>
                                            <th className="px-4 py-3 lg:px-6">Channel ID</th>
                                            <th className="px-4 py-3 lg:px-6">Location</th>
                                            <th className="px-4 py-3 lg:px-6">Description</th>
                                            <th className="px-4 py-3 lg:px-6"><span className="sr-only">Actions</span></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((item, index) => (
                                            <tr key={index} className="border-b text-[#707070]">
                                                <td className="px-4 py-4 lg:px-6">
                                                    <div className="flex items-center">
                                                        {dot}
                                                        <span className="font-medium">{item.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 lg:px-6">{item.id}</td>
                                                <td className="px-4 py-4 lg:px-6">{item.location}</td>
                                                <td className="px-4 py-4 lg:px-6 max-w-[200px] truncate" title={item.description}>{item.description}</td>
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
                            to="/NewStation"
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