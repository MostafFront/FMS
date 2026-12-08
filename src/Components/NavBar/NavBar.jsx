import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/Station', label: 'Stations', icon: 'fa-car-tunnel' },
  { to: '/Dispenser', label: 'Dispenser', icon: 'fa-gas-pump' },
  { to: '/Compressor', label: 'Compressor', icon: 'fa-compress' },
  { to: '/Nozzle', label: 'Nozzle', icon: 'fa-oil-can' },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    // Left padding matches the SideBar width (64px, then 80px)
    <header className="absolute top-0 left-0 w-full z-20 pl-16 lg:pl-20">
      {/* Tablets and up: tabs */}
      <nav className="hidden md:flex mx-auto w-full max-w-7xl justify-around items-start gap-2 px-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex flex-col xl:flex-row flex-1 max-w-[16rem] justify-center items-center gap-1 xl:gap-3 px-2 py-2 xl:py-4 rounded-b-xl transition-all ${isActive ? 'bg-[#FF7F5C]' : 'bg-[#F4DBD4]'}`
            }
          >
            <i className={`fa-solid ${link.icon} text-2xl lg:text-3xl xl:text-4xl`}></i>
            <span className="font-medium text-sm lg:text-base xl:text-xl">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Phones: dropdown */}
      <div className="md:hidden flex justify-end p-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[#FF7F5C]"
          >
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-layer-group'} text-lg`}></i>
          </button>

          {open && (
            <nav className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-md bg-[#F4DBD4] shadow-lg text-gray-700">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 transition-all ${isActive ? 'bg-[#FF7F5C]' : ''}`
                  }
                >
                  <i className={`fa-solid ${link.icon} w-6 text-center text-lg`}></i>
                  <span className="font-medium">{link.label}</span>
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavBar;