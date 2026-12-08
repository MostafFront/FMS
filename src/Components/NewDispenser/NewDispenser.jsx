import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

export default function NewDispenser({ data, setData }) {

    const [formData, setFormData] = useState({ name: '', id: '', station: '', line: '',order:'',position:'' });
    const navigate = useNavigate();
    const station = useLocation();

    useEffect(() => {
        if (station.state && station.state.station) {
            setFormData(station.state.station);
        }
    }, [station.state]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (station.state && station.state.index !== undefined) {
            const updatedData = data.map((item, i) => (i === station.state.index ? formData : item));
            setData(updatedData);
        } else {
            setData([...data, formData]);
        }
        navigate('/Dispenser');
    };

    const handleCancel = () => {
        navigate('/Dispenser');
    };


  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-[#3D5161D9] p-4 overflow-auto">
  <form
    onSubmit={handleSubmit}
    className="w-full max-w-3xl bg-white rounded-md p-6 shadow-lg"
  >
    {/* Header */}
    <div className="flex items-center justify-between border-b-2 border-[#B2BEC3] pb-3 mb-5">
      <div className="flex gap-2 items-center">
        <i className="fa-solid fa-gas-pump text-base" />
        <p className="font-medium text-sm">
          {station.state && station.state.index !== undefined
            ? 'Edit Dispenser'
            : 'Add New Dispenser'}
        </p>
      </div>
      <button type="button" onClick={handleCancel}>
        <i className="fa-solid fa-xmark text-lg"></i>
      </button>
    </div>

    {/* Form Fields */}
    <div className="flex flex-wrap gap-4">

      <div className="w-full sm:w-[48%]">
        <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">
          Dispenser Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter name..."
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        />
      </div>

      <div className="w-full sm:w-[48%]">
        <label htmlFor="id" className="block mb-2 text-sm font-medium text-gray-900">
          Channel ID
        </label>
        <input
          type="text"
          id="id"
          name="id"
          value={formData.id}
          onChange={handleChange}
          required
          placeholder="Enter ID..."
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        />
      </div>

      <div className="w-full sm:w-[48%]">
        <label htmlFor="station" className="block mb-2 text-sm font-medium text-gray-900">
          Station
        </label>
        <select
          id="station"
          name="station"
          value={formData.station}
          onChange={handleChange}
          required
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        >
          <option value="" disabled>Select a station...</option>
          <option value="US">United States</option>
          <option value="CA">Canada</option>
          <option value="FR">France</option>
          <option value="DE">Germany</option>
        </select>
      </div>

      <div className="w-full sm:w-[48%]">
        <label htmlFor="line" className="block mb-2 text-sm font-medium text-gray-900">
          Line
        </label>
        <input
          type="text"
          id="line"
          name="line"
          value={formData.line}
          onChange={handleChange}
          required
          placeholder="Enter line..."
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        />
      </div>

      <div className="w-full sm:w-[48%]">
        <label htmlFor="order" className="block mb-2 text-sm font-medium text-gray-900">
          Order
        </label>
        <input
          type="text"
          id="order"
          name="order"
          value={formData.order}
          onChange={handleChange}
          required
          placeholder="Enter order..."
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        />
      </div>

      <div className="w-full sm:w-[48%]">
        <label htmlFor="position" className="block mb-2 text-sm font-medium text-gray-900">
          Position
        </label>
        <input
          type="text"
          id="position"
          name="position"
          value={formData.position}
          onChange={handleChange}
          required
          placeholder="Enter position..."
          className="bg-gray-50 border border-[#3D5161] text-gray-900 text-sm rounded-lg focus:ring-[#3D5161] focus:border-[#3D5161] block w-full p-2.5"
        />
      </div>
    </div>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">
      <button
        type="button"
        onClick={handleCancel}
        className="text-[#FF7F5C] border border-[#FF7F5C] font-medium rounded-lg text-sm px-5 py-2.5 w-full sm:w-auto transition-all"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="text-white bg-[#FF7F5C] hover:bg-[#ed6742] font-medium rounded-lg text-sm px-5 py-2.5 w-full sm:w-auto transition-all"
      >
        <i className="fa-regular fa-floppy-disk pr-2"></i>
        {station.state && station.state.index !== undefined ? 'Update' : 'Submit'}
      </button>
    </div>
  </form>
</div>

  )
}
