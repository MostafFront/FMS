import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import ViewListBar from '../ViewListBar/ViewListBar';
import SideBar from '../SideBar/SideBar';

const ZoomToLocationButton = () => {
    const map = useMap();
    const buttonRef = useRef(null);
    const [error, setError] = useState(null);

    // Stop a tap on the button from also counting as a tap on the map
    useEffect(() => {
        L.DomEvent.disableClickPropagation(buttonRef.current);
    }, []);

    const handleFindMyLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by this browser.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setError(null);
                map.setView([coords.latitude, coords.longitude], 13);
            },
            (err) => setError(err.message)
        );
    };

    return (
        <div>
            <button
                ref={buttonRef}
                type="button"
                aria-label="Find my location"
                style={{ zIndex: 10000 }}
                onClick={handleFindMyLocation}
                className="absolute top-1/2 right-0 cursor-pointer rounded-s-xl bg-[#FF7F5C] px-4 py-3 shadow-lg hover:bg-[#f56b44] sm:px-5"
            >
                <i className="fa-solid fa-location-dot text-white text-xl sm:text-2xl"></i>
            </button>
            {error && (
                <p style={{ zIndex: 10000 }} className="absolute top-3 right-3 max-w-[70%] rounded-lg bg-white px-3 py-2 text-sm text-red-600 shadow">
                    {error}
                </p>
            )}
        </div>
    );
};

const ClickableMap = ({ addLocation }) => {
    useMapEvents({
        click(e) {
            addLocation(e.latlng);
        },
    });
    return null;
};

export { ZoomToLocationButton, ClickableMap };

export default function Mapview() {
    const [position, setPosition] = useState([51.505, -0.09]);
    const [error, setError] = useState(null);
    const [locations, setLocations] = useState([]);
    const [currentNote, setCurrentNote] = useState('');
    const [editingIndex, setEditingIndex] = useState(null);
    const [showInputSection, setShowInputSection] = useState(false);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by this browser.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => setPosition([coords.latitude, coords.longitude]),
            (err) => setError(err.message)
        );
    }, []);

    const resetForm = () => {
        setCurrentNote('');
        setShowInputSection(false);
        setEditingIndex(null);
    };

    const addLocation = (latlng) => {
        setCurrentNote('');
        setShowInputSection(true);
        setPosition([latlng.lat, latlng.lng]);
        setEditingIndex(null);
    };

    const handleSave = () => {
        if (currentNote.trim()) {
            if (editingIndex !== null) {
                setLocations(locations.map((loc, i) => (i === editingIndex ? { ...loc, note: currentNote } : loc)));
            } else {
                setLocations((prev) => [...prev, { position, note: currentNote }]);
            }
        }
        resetForm();
    };

    const handleEdit = (index) => {
        setEditingIndex(index);
        setCurrentNote(locations[index].note);
        setShowInputSection(true);
        setPosition(locations[index].position);
    };

    const handleDelete = (index) => {
        setLocations(locations.filter((_, i) => i !== index));
        resetForm();
    };

    return (
        <>
            <SideBar />
            <div className="absolute inset-y-0 right-0 left-0 flex flex-col bg-[#F9F5F3] md:left-16 lg:left-20">
                <ViewListBar />
                <div className="relative mt-20 min-h-0 flex-1">
                    {error && <p className="px-3 py-1 text-sm text-red-600">{error}</p>}
                    <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%', zIndex: 1 }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        {locations.map((loc, index) => (
                            <Marker key={index} position={loc.position}>
                                <Popup>
                                    <p className="break-words text-[#2C3E50]">{loc.note}</p>
                                    <div className="flex gap-2">
                                        <button className="rounded-md bg-[#FF7F5C] px-3 py-1.5 text-white" onClick={() => handleEdit(index)}>Edit</button>
                                        <button className="rounded-md bg-[#F4DBD4] px-3 py-1.5 text-[#2C3E50]" onClick={() => handleDelete(index)}>Delete</button>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                        <ZoomToLocationButton />
                        <ClickableMap addLocation={addLocation} />
                    </MapContainer>

                    {showInputSection && (
                        <div className="absolute left-1/2 top-1/2 z-[2] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border-t-4 border-[#FF7F5C] bg-white p-5 shadow-2xl">
                            <h2 className="mb-3 text-lg font-semibold text-[#2C3E50]">
                                {editingIndex !== null ? 'Edit Location' : 'Add New Location'}
                            </h2>
                            <input
                                type="text"
                                value={currentNote}
                                onChange={(e) => setCurrentNote(e.target.value)}
                                placeholder="Enter your note"
                                className="mb-4 w-full rounded-xl border border-[#F4DBD4] bg-[#FFF8F5] px-4 py-3 text-base focus:border-[#FF7F5C] focus:outline-none focus:ring-4 focus:ring-[#FF7F5C]/40"
                            />
                            <div className="flex justify-between gap-3">
                                <button onClick={resetForm} className="flex-1 rounded-xl bg-[#F4DBD4] py-2.5 text-sm font-medium text-[#2C3E50]">
                                    Cancel
                                </button>
                                <button onClick={handleSave} className="flex-1 rounded-xl bg-[#FF7F5C] py-2.5 text-sm font-medium text-white hover:bg-[#f56b44]">
                                    {editingIndex !== null ? 'Update' : 'Save'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}