import React from 'react'

const periods = ['today', 'yesterday', 'last week']

const Stat = ({ icon, value, shortLabel, label }) => (
  <div className='flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[#F4DBD4] bg-[#FFF8F5] px-2 py-1.5 sm:flex-none sm:px-3'>
    <span className='relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2C3E50] text-white min-[400px]:flex'>
      <i className={`fa-solid ${icon}`}></i>
      <span className='absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#FF7F5C]'></span>
    </span>
    <div className='min-w-0 leading-tight'>
      <p className='text-base font-bold text-[#2C3E50] sm:text-lg'>{value}</p>
      <p className='truncate text-xs text-[#3D5161]'>
        <span className='sm:hidden'>{shortLabel}</span>
        <span className='hidden sm:inline'>{label}</span>
      </p>
    </div>
  </div>
)

const DateField = ({ label }) => (
  <button
    type='button'
    className='flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[#F4DBD4] bg-[#FFF8F5] px-3 py-2 text-left hover:border-[#FF7F5C] focus-visible:ring-4 focus-visible:ring-[#FF7F5C]/40'
  >
    <span className='truncate text-sm text-[#3D5161]'>
      <span className='pr-2 font-semibold text-[#2C3E50]'>{label}</span>
      Date-Time
    </span>
    <i className='fa-regular fa-calendar-days shrink-0 text-[#FF7F5C]'></i>
  </button>
)

export default function DashboardGraphBar({ selectedPeriod, onPeriodChange }) {
  return (
    <div className='w-full border-b-2 border-[#FF7F5C] bg-white shadow-md'>
      {/* phones: stacked rows; md: wraps; xl: one row */}
      <div className='mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-3 p-3 sm:px-6 md:flex md:flex-wrap md:justify-between lg:px-8 xl:flex-nowrap'>

        {/* pl-14 on phones leaves room for the sidebar menu button */}
        <div className='flex min-h-[44px] items-center gap-2 pl-14 sm:gap-3 md:min-h-0 md:pl-0'>
          <Stat icon='fa-car-tunnel' value='2/3' shortLabel='Stations' label='Monitored stations' />
          <Stat icon='fa-rotate-right' value='20s' shortLabel='Updated' label='Last Update' />
        </div>

        <div className='grid grid-cols-3 gap-1 rounded-full bg-[#F4DBD4] p-1 shadow-inner md:flex'>
          {periods.map((period) => (
            <button
              key={period}
              type='button'
              aria-pressed={selectedPeriod === period}
              onClick={() => onPeriodChange(period)}
              className={`whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-semibold uppercase transition min-[400px]:text-xs sm:px-5 sm:text-sm ${selectedPeriod === period ? 'bg-[#FF7F5C] text-white shadow-md' : 'text-[#3D5161] hover:bg-white'}`}
            >
              {period}
            </button>
          ))}
        </div>

        <div className='grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:flex md:gap-3'>
          <DateField label='Start' />
          <DateField label='End' />
        </div>
      </div>
    </div>
  )
}