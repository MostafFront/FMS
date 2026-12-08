import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const icons = [
    { icon: 'fa-solid fa-gauge-simple-high', page: '/Mapview', label: 'Map view' },
    { icon: 'fa-brands fa-figma', page: '/DashboardGraph', label: 'Dashboard' },
    { icon: 'fa-solid fa-layer-group', page: '/Station', label: 'Stations' },
    { icon: 'fa-solid fa-gear', page: '*', label: 'Settings' },
    { icon: 'fa-solid fa-bell', page: '/StationAlarm', label: 'Alarms' },
];

export default function SideBar() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const [open, setOpen] = useState(false);

    const found = icons.findIndex((item) => item.page === pathname);
    const activeButton = found >= 0 ? found : 2;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <>
        {/* Phones: button and dropdown, same style as the NavBar */}
        <div className="fixed left-3 top-3 z-50 md:hidden">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label="Main menu"
                aria-expanded={open}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-[#FF7F5C]"
            >
                <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>

            {open && (
                <nav className="absolute left-0 top-full mt-2 max-h-[75vh] w-48 overflow-y-auto rounded-md bg-[#F4DBD4] text-gray-700 shadow-lg">
                    {icons.map((item, index) => (
                        <Link
                            to={item.page}
                            key={item.page}
                            onClick={() => setOpen(false)}
                            className={`flex items-center gap-3 p-3 ${activeButton === index ? 'bg-[#FF7F5C]' : ''}`}
                        >
                            <i className={`${item.icon} w-6 text-center text-lg`}></i>
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                    <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 p-3">
                        <i className="fa-solid fa-arrow-right-from-bracket w-6 text-center text-lg"></i>
                        <span className="font-medium">Log out</span>
                    </button>
                </nav>
            )}
        </div>

        {/* Tablets and up: vertical sidebar */}
        <div className="hidden md:block fixed inset-y-0 left-0 z-50 w-16 lg:w-20">
            <div className="flex h-full flex-col items-center justify-between gap-4 overflow-y-auto bg-[#FF7F5C] py-4 sm:py-6">

                {/* Logo */}
                <div className="logo">
                    <i className="fa-solid fa-droplet text-[#F9F5F3] hover:text-[#2C3E50] transition-all text-3xl lg:text-5xl"></i>
                </div>

                {/* Navigation Icons */}
                <nav className="barIcons flex flex-col items-center gap-2 sm:gap-4">
                    {icons.map((item, index) => (
                        <Link
                            to={item.page}
                            key={item.page}
                            aria-label={item.label}
                            title={item.label}
                            className={`p-2 text-2xl lg:text-3xl transition-all hover:text-[#2C3E50] ${activeButton === index ? 'text-[#2C3E50]' : 'text-[#F9F5F3]'}`}
                        >
                            <i className={item.icon}></i>
                        </Link>
                    ))}
                </nav>

                {/* Logout Button */}
                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Log out"
                    title="Log out"
                    className="logout p-2 text-2xl lg:text-3xl text-[#F9F5F3] hover:text-[#2C3E50] transition-all"
                >
                    <i className="fa-solid fa-arrow-right-from-bracket"></i>
                </button>
            </div>
        </div>
       
       
       
       
        </>
);
}



