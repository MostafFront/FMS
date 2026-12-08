import React from 'react'
import { NavLink } from 'react-router-dom'

const Stat = ({ icon, value, label }) => (
  <div
    title={label}
    className='flex shrink-0 items-center gap-2 rounded-2xl border border-[#F4DBD4] bg-[#FFF8F5] px-2 py-1.5 sm:px-3 lg:gap-3 lg:px-4'
  >
    <span className='relative hidden h-9 w-9 items-center justify-center rounded-xl bg-[#2C3E50] text-white sm:flex lg:h-11 lg:w-11'>
      <i className={`fa-solid ${icon} text-base lg:text-xl`}></i>
      <span className='absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#FF7F5C]'></span>
    </span>
    <div className='leading-tight'>
      <p className='text-sm font-bold text-[#2C3E50] sm:text-lg lg:text-xl'>{value}</p>
      <p className='sr-only md:not-sr-only md:text-xs md:text-[#3D5161]'>{label}</p>
    </div>
  </div>
)

const views = [
  { to: '/Mapview', label: 'Map', icon: 'fa-map-location-dot' },
  { to: '/ListView', label: 'List', icon: 'fa-list-ul' },
]

export default function ViewListBar() {
  return (
    // h-20 matches the mt-20 above the map; pl-16 on phones leaves room for the menu button
    <div className='absolute top-0 left-0 z-10 h-20 w-full border-b-2 border-[#FF7F5C] bg-gradient-to-r from-white via-white to-[#FFF1EC] shadow-md'>
      <div className='mx-auto flex h-full max-w-7xl items-center justify-between gap-1 pl-16 pr-2 sm:gap-3 sm:pr-4 md:px-4 lg:px-6'>
        <Stat icon='fa-car-tunnel' value='2/3' label='Stations' />

        <nav className='flex items-center gap-1 rounded-full bg-[#F4DBD4] p-1 shadow-inner'>
          {views.map((view) => (
            <NavLink
              key={view.to}
              to={view.to}
              className={({ isActive }) =>
                `flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-all focus-visible:ring-4 focus-visible:ring-[#FF7F5C]/40 sm:px-4 sm:text-sm lg:px-6 ${
                  isActive ? 'bg-[#FF7F5C] text-white shadow-md' : 'text-[#3D5161] hover:bg-white'
                }`
              }
            >
              <i className={`fa-solid ${view.icon} hidden min-[420px]:inline`}></i>
              <span>{view.label}<span className='hidden lg:inline'> View</span></span>
            </NavLink>
          ))}
        </nav>

        <Stat icon='fa-rotate-right' value='20s' label='Updated' />
      </div>
    </div>
  )
}