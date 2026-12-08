import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

export default function NewStation({ data, setData }) {
    const [formData, setFormData] = useState({ name: '', id: '', location: '', description: '' });
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.state && location.state.station) {
            setFormData(location.state.station);
        }
    }, [location.state]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (location.state && location.state.index !== undefined) {
            const updatedData = data.map((item, i) => (i === location.state.index ? formData : item));
            setData(updatedData);
        } else {
            setData([...data, formData]);
        }
        navigate('/Station');
    };

    const handleCancel = () => {
        navigate('/Station');
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-[#3D5161D9] p-4 overflow-auto">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-4xl bg-white rounded-md p-6 shadow-lg"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b-2 border-[#B2BEC3] pb-3 mb-6">
                    <div className="flex gap-2 items-center">
                        <i className="fa-solid fa-car-tunnel text-base" />
                        <p className="font-medium text-xs sm:text-sm">
                            {location.state && location.state.index !== undefined
                                ? 'Edit Station'
                                : 'Add New Station'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleCancel}
                        aria-label="Close form"
                        className="text-gray-600 hover:text-gray-900 transition"
                    >
                        <i className="fa-solid fa-xmark" />
                    </button>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6 gap-y-5">
                    <div className='flex w-full flex-col sm:flex-row sm:gap-x-2'>
                        <div className="w-full sm:w-1/2">
                            <label
                                htmlFor="name"
                                className="block mb-2 text-sm font-medium text-gray-900"
                            >
                                Station Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
                                placeholder="Enter station name"
                            />
                        </div>

                        <div className="w-full sm:w-1/2">
                            <label
                                htmlFor="id"
                                className="block mb-2 text-sm font-medium text-gray-900"
                            >
                                Channel ID
                            </label>
                            <input
                                type="text"
                                id="id"
                                name="id"
                                value={formData.id}
                                onChange={handleChange}
                                required
                                className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
                                placeholder="Enter channel ID"
                            />
                        </div>
                    </div>

                    <div className="w-full">
                        <label
                            htmlFor="location"
                            className="block mb-2 text-sm font-medium text-gray-900"
                        >
                            Location
                        </label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                            className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
                            placeholder="Enter location"
                        />
                    </div>

                    <div className="w-full">
                        <label
                            htmlFor="description"
                            className="block mb-2 text-sm font-medium text-gray-900"
                        >
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows={3}
                            className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
                            placeholder="Enter description"
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="text-[#FF7F5C] border border-[#FF7F5C] font-medium rounded-lg text-sm px-9 py-2.5 w-full sm:w-auto transition-all hover:bg-[#FF7F5C] hover:text-white"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="text-white bg-[#FF7F5C] hover:bg-[#ed6742] font-medium rounded-lg text-sm px-5 py-2.5 w-full sm:w-auto transition-all flex items-center justify-center gap-2"
                    >
                        <i className="fa-regular fa-floppy-disk font-medium text-sm" />
                        {location.state && location.state.index !== undefined ? 'Update' : 'Submit'}
                    </button>
                </div>
            </form>
        </div>

    );
}

